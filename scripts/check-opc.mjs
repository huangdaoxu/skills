#!/usr/bin/env node
// Lints the opc-* skill suite against its shared conventions.
// Usage: npm run check-opc            (all opc-* skills plus suite-wide checks)
//        npm run check-opc -- opc-hq  (only the named skills)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsDir = path.join(repoRoot, 'skills');
const blocksDir = path.join(repoRoot, 'templates', 'opc', 'blocks');

const DEPARTMENTS = ['operations', 'product', 'engineering', 'growth', 'customers', 'finance-legal'];
const FRONTMATTER_KEYS = ['name', 'description', 'license', 'metadata'];
const SKILL_SECTIONS = ['Scope', 'Before you start', 'Workflows', 'Stop points', 'Handoff'];
const WORKFLOW_SECTIONS = ['Inputs', 'Steps', 'Output', 'Checks before you present it', 'Stop and hand off'];
const WORKFLOWS_TABLE_HEADER = '| When the founder wants to… | Read | You produce |';
// Reference files that are lookups rather than workflows.
const PLAIN_REFERENCES = new Set([
  'opc-hq/references/state-schema.md',
  'opc-hq/references/routing.md',
  'opc-hq/references/agents-md-block.md',
]);
const PROFESSIONAL_BOUNDARY_SKILLS = new Set(['opc-finance', 'opc-legal', 'opc-ops']);
const ASSET_SKILLS = new Set(['opc-hq']);

const LIMITS = {
  descriptionMax: 600,
  descriptionWarn: 500,
  suiteDescriptionWarn: 5000,
  skillMax: 200,
  skillWarnLow: 60,
  skillWarnHigh: 150,
  referenceMax: 160,
  referenceWarnLow: 40,
  referenceWarnHigh: 110,
  plainReferenceMax: 200,
  reviewWindowDays: 100,
};

const MARKET_DISCLAIMER = {
  cn: '> 这是检查清单，不是专业意见。规则和数字会变：引用前先到所列官方入口核实。',
  global:
    '> A checklist, not professional advice. Rules and numbers change: verify at the linked official pages before quoting anything here.',
};
const MARKET_DATED_PREFIX = { cn: /截至\s?20\d{2}-\d{2}-\d{2}/, global: /As of 20\d{2}-\d{2}-\d{2}/ };
const MARKET_INTRO_SECTION = { cn: /^(怎么用|使用方法)/, global: /^How to use/i };

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const countLines = (s) => s.replace(/\n+$/, '').split('\n').length;
const cjkCount = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;

function loadBlock(name) {
  const file = path.join(blocksDir, `${name}.md`);
  if (!fs.existsSync(file)) {
    console.error(`Missing shared block: templates/opc/blocks/${name}.md`);
    process.exit(1);
  }
  return norm(fs.readFileSync(file, 'utf8'));
}

function stripFences(md) {
  return md.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, '');
}

function stripCode(md) {
  return stripFences(md).replace(/`[^`\n]+`/g, '');
}

function headings(md, level) {
  const prefix = '#'.repeat(level) + ' ';
  return stripFences(md)
    .split('\n')
    .filter((l) => l.startsWith(prefix))
    .map((l) => l.slice(prefix.length).trim());
}

function splitFrontmatter(content) {
  const text = content.replace(/\r\n/g, '\n');
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return null;
  return { raw: text.slice(4, end), body: text.slice(end + 5) };
}

function parseFrontmatter(raw) {
  const keys = [];
  const fields = {};
  let current = null;
  for (const line of raw.split('\n')) {
    if (!line.trim()) continue;
    const top = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (top) {
      current = top[1];
      keys.push(current);
      const rest = top[2].trim();
      fields[current] = /^[>|][+-]?$/.test(rest) || rest === '' ? [] : rest.replace(/^["']|["']$/g, '');
    } else if (current && Array.isArray(fields[current])) {
      fields[current].push(line.trim());
    }
  }
  return { keys, fields };
}

function relativeLinks(md) {
  const out = [];
  const re = /!?\[[^\]]*\]\(([^)]+)\)/g;
  const cleaned = stripCode(md);
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const target = m[1].trim().replace(/^<|>$/g, '').split(/\s+/)[0];
    if (!target || /^(https?:|mailto:|#|file:)/.test(target)) continue;
    out.push(target.split('#')[0].split('?')[0]);
  }
  return out.filter(Boolean);
}

function checkLinks(md, fileAbs, skillDir, label) {
  const linked = new Set();
  for (const target of relativeLinks(md)) {
    if (path.isAbsolute(target)) {
      err(label, `link "${target}" must be relative`);
      continue;
    }
    const resolved = path.resolve(path.dirname(fileAbs), target);
    const rel = path.relative(skillDir, resolved);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      err(label, `link "${target}" leaves the skill folder; mention other skills by name only`);
      continue;
    }
    if (!fs.existsSync(resolved)) {
      err(label, `broken link "${target}"`);
      continue;
    }
    linked.add(rel.split(path.sep).join('/'));
  }
  return linked;
}

function checkCommon(md, label, knownSkills) {
  if (/TODO/.test(md)) err(label, 'contains a TODO marker');
  for (const line of md.split('\n')) {
    if (/^\s*(>\s*)?You are\b/.test(line)) {
      err(label, `persona line ("${line.trim().slice(0, 50)}…"); describe the procedure, not a character`);
    }
  }
  if (/\byou (will|can|should) remember\b|\bacross sessions you\b/i.test(md)) {
    err(label, 'claims memory the agent does not have');
  }
  for (const sentence of stripFences(md).split(/(?<=[.!?。！？])\s+|\n\s*\n|\n(?=\s*(?:[-*|]|\d+\.)\s)/)) {
    const actsAlone = /\bwithout (asking|confirmation|approval)\b|无需确认|不用确认/i.test(sentence);
    const prohibits = /\b(never|not|no|nothing|cannot|don't|doesn't|before)\b|不得|不要|不能|禁止/i.test(sentence);
    if (actsAlone && !prohibits) {
      warn(label, `tells the agent to act without approval: "${sentence.trim().slice(0, 70)}"`);
    }
  }
  const mentioned = new Set(md.match(/\bopc-[a-z0-9]+(?:-[a-z0-9]+)*\b/g) || []);
  for (const name of mentioned) {
    if (knownSkills.has(name) || /^opc-(v\d+|skills|index)$/.test(name)) continue;
    // A known skill name followed by more segments is an output file name, not a skill.
    if ([...knownSkills].some((known) => name.startsWith(`${known}-`))) continue;
    err(label, `mentions unknown skill "${name}"`);
  }
}

function checkSkillFile(skill, skillDir, blocks, knownSkills) {
  const label = `skills/${skill}/SKILL.md`;
  const file = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(file)) {
    err(`skills/${skill}`, 'missing SKILL.md');
    return { description: '', linked: new Set() };
  }
  const content = fs.readFileSync(file, 'utf8');
  const fm = splitFrontmatter(content);
  if (!fm) {
    err(label, 'missing or unterminated frontmatter');
    return { description: '', linked: new Set() };
  }
  const { keys, fields } = parseFrontmatter(fm.raw);
  if (keys.join(',') !== FRONTMATTER_KEYS.join(',')) {
    err(label, `frontmatter keys must be exactly [${FRONTMATTER_KEYS.join(', ')}] in that order; found [${keys.join(', ')}]`);
  }
  if (fields.name !== skill) err(label, `name "${fields.name}" must equal the folder name`);
  if (fields.license !== 'MIT') err(label, 'license must be MIT');
  const meta = Object.fromEntries(
    (Array.isArray(fields.metadata) ? fields.metadata : []).map((l) => {
      const [k, ...v] = l.split(':');
      return [k.trim(), v.join(':').trim().replace(/^["']|["']$/g, '')];
    })
  );
  if (!/^\d+\.\d+\.\d+$/.test(meta.version || '')) err(label, 'metadata.version must be a quoted semver string');
  if (!DEPARTMENTS.includes(meta.department)) {
    err(label, `metadata.department must be one of ${DEPARTMENTS.join(', ')}`);
  }
  const extraMeta = Object.keys(meta).filter((k) => !['version', 'department'].includes(k));
  if (extraMeta.length) err(label, `unexpected metadata keys: ${extraMeta.join(', ')}`);

  const description = Array.isArray(fields.description) ? fields.description.join(' ') : fields.description || '';
  if (description.length > LIMITS.descriptionMax) {
    err(label, `description is ${description.length} characters (max ${LIMITS.descriptionMax})`);
  } else if (description.length > LIMITS.descriptionWarn) {
    warn(label, `description is ${description.length} characters (aim for ${LIMITS.descriptionWarn} or fewer)`);
  }
  if (!/\bUse when\b/.test(description)) err(label, 'description needs a "Use when …" sentence');
  if (!description.includes('中文：')) err(label, 'description needs Chinese trigger words after "中文："');
  if (cjkCount(description) < 12) err(label, 'description has too few Chinese trigger words');
  // A folded YAML scalar turns a line break into a space. Inside the Chinese list that
  // leaves "、 " in what agents read, so the list must not be wrapped after a comma.
  if (/[、，；]\s/.test(description)) {
    err(label, 'description has a space after a Chinese comma: do not wrap the "中文：" list after 、 in YAML');
  }
  if (/\bI (can|will|help)\b|\bYou (are|can)\b/.test(description)) err(label, 'description must be in the third person');

  const body = fm.body;
  const h1 = headings(body, 1);
  if (h1.length !== 1) err(label, `expected exactly one H1, found ${h1.length}`);
  const h2 = headings(body, 2);
  if (h2.join('|') !== SKILL_SECTIONS.join('|')) {
    err(label, `sections must be exactly [${SKILL_SECTIONS.join(', ')}] in that order; found [${h2.join(', ')}]`);
  }
  const lines = countLines(content);
  if (lines > LIMITS.skillMax) err(label, `${lines} lines (max ${LIMITS.skillMax}); move detail into references/`);
  else if (lines > LIMITS.skillWarnHigh || lines < LIMITS.skillWarnLow) {
    warn(label, `${lines} lines (aim for ${LIMITS.skillWarnLow}–${LIMITS.skillWarnHigh})`);
  }

  const flat = norm(body);
  const required = ['stop-points', 'handoff'];
  if (skill !== 'opc-hq') required.push('before-you-start');
  if (PROFESSIONAL_BOUNDARY_SKILLS.has(skill)) required.push('professional-boundary');
  const refDir = path.join(skillDir, 'references');
  const hasMarketFiles =
    fs.existsSync(refDir) && fs.readdirSync(refDir).some((f) => /^(cn|global)-.+\.md$/.test(f));
  if (hasMarketFiles) required.push('market-files');
  for (const name of required) {
    if (!flat.includes(blocks[name])) {
      err(label, `shared block "${name}" is missing or altered (copy templates/opc/blocks/${name}.md verbatim)`);
    }
  }
  if (!body.includes(WORKFLOWS_TABLE_HEADER)) {
    err(label, `Workflows must be a table with the header "${WORKFLOWS_TABLE_HEADER}"`);
  }
  checkCommon(content, label, knownSkills);
  const linked = checkLinks(body, file, skillDir, label);
  return { description, linked };
}

function checkWorkflowFile(md, label) {
  const lines = md.split('\n');
  if (!lines[0].startsWith('# ')) err(label, 'must start with an H1 title');
  if (!/^Use when: .+ Not for: .+/m.test(md)) {
    err(label, 'needs a line "Use when: … Not for: …" under the title');
  }
  const h2 = headings(md, 2);
  if (h2.join('|') !== WORKFLOW_SECTIONS.join('|')) {
    err(label, `sections must be exactly [${WORKFLOW_SECTIONS.join(', ')}] in that order; found [${h2.join(', ')}]`);
  }
  if (!/^```/m.test(md)) err(label, 'Output needs a fenced skeleton of the deliverable');
  const last = lines.filter((l) => l.trim()).pop() || '';
  if (!/^Sources: /.test(last) || !/\]\(https?:\/\//.test(last)) {
    err(label, 'must end with a "Sources: [name](url) · …" line containing at least one link');
  }
  const n = countLines(md);
  if (n > LIMITS.referenceMax) err(label, `${n} lines (max ${LIMITS.referenceMax})`);
  else if (n > LIMITS.referenceWarnHigh || n < LIMITS.referenceWarnLow) {
    warn(label, `${n} lines (aim for ${LIMITS.referenceWarnLow}–${LIMITS.referenceWarnHigh})`);
  }
}

function checkMarketFile(md, label, market, today) {
  const lines = md.split('\n');
  if (!lines[0].startsWith('# ')) err(label, 'must start with an H1 title');
  const head = md.match(/^> last_verified: (\d{4}-\d{2}-\d{2}) · review_by: (\d{4}-\d{2}-\d{2}) · scope: (.+)$/m);
  if (!head) {
    err(label, 'needs the header line "> last_verified: YYYY-MM-DD · review_by: YYYY-MM-DD · scope: …"');
  } else {
    const verified = new Date(`${head[1]}T00:00:00Z`);
    const reviewBy = new Date(`${head[2]}T00:00:00Z`);
    const days = (reviewBy - verified) / 86400000;
    if (Number.isNaN(days) || days <= 0 || days > LIMITS.reviewWindowDays) {
      err(label, `review_by must be 1–${LIMITS.reviewWindowDays} days after last_verified`);
    }
    if (verified > today) err(label, 'last_verified is in the future');
    if (reviewBy < today) warn(label, `review overdue since ${head[2]}: re-verify every item and update the dates`);
  }
  if (!md.includes(MARKET_DISCLAIMER[market])) {
    err(label, `needs the disclaimer line: ${MARKET_DISCLAIMER[market]}`);
  }
  const withoutFences = stripFences(md);
  const sections = withoutFences.split(/^## /m).slice(1);
  if (sections.length === 0) err(label, 'needs one "## <item>" section per item');
  for (const section of sections) {
    const title = section.split('\n')[0].trim();
    if (MARKET_INTRO_SECTION[market].test(title)) continue;
    if (!/\]\(https:\/\//.test(section)) err(label, `item "${title}" has no official link to verify at`);
  }
  for (const line of withoutFences.split('\n')) {
    const hasFigure = /\d(\.\d+)?\s?%|[¥$€£]\s?\d|\d\s?(元|万元|美元|欧元|USD|EUR|RMB|CNY)\b/.test(line);
    if (hasFigure && !MARKET_DATED_PREFIX[market].test(line)) {
      warn(label, `figure without a date label: "${line.trim().slice(0, 70)}"`);
    }
  }
  if (market === 'cn') {
    const letters = md.replace(/https?:\/\/\S+/g, '').replace(/[\s\d\p{P}\p{S}]/gu, '');
    if (letters.length && cjkCount(letters) / letters.length < 0.5) warn(label, 'cn- files are written in Chinese');
  }
  const n = countLines(md);
  if (n > LIMITS.referenceMax) err(label, `${n} lines (max ${LIMITS.referenceMax})`);
}

function checkSkill(skill, blocks, knownSkills, today) {
  const skillDir = path.join(skillsDir, skill);
  const { description, linked } = checkSkillFile(skill, skillDir, blocks, knownSkills);
  const counts = { workflows: 0, market: 0, plain: 0, assets: 0 };

  for (const entry of fs.readdirSync(skillDir, { withFileTypes: true })) {
    if (entry.name === 'SKILL.md' || entry.name === 'references') continue;
    if (entry.name === 'assets' && ASSET_SKILLS.has(skill)) continue;
    err(`skills/${skill}`, `unexpected entry "${entry.name}" (allowed: SKILL.md, references/${ASSET_SKILLS.has(skill) ? ', assets/' : ''})`);
  }

  for (const sub of ['references', 'assets']) {
    const dir = path.join(skillDir, sub);
    if (!fs.existsSync(dir)) continue;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const real = entries.filter((e) => e.name !== '.gitkeep');
    if (real.length > 0 && real.length !== entries.length) {
      warn(`skills/${skill}/${sub}`, 'remove the leftover .gitkeep');
    }
    for (const entry of real) {
      const rel = `${sub}/${entry.name}`;
      const label = `skills/${skill}/${rel}`;
      if (!entry.isFile() || !entry.name.endsWith('.md')) {
        err(label, 'only Markdown files are allowed here');
        continue;
      }
      if (!/^[a-z0-9]+(-[a-z0-9]+)*\.md$/.test(entry.name)) err(label, 'file names are lowercase-kebab-case.md');
      if (!linked.has(rel)) err(label, 'not linked from SKILL.md');
      const abs = path.join(dir, entry.name);
      const md = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n');
      checkCommon(md, label, knownSkills);
      checkLinks(md, abs, skillDir, label);
      if (sub === 'assets') {
        counts.assets += 1;
        continue;
      }
      const market = entry.name.startsWith('cn-') ? 'cn' : entry.name.startsWith('global-') ? 'global' : null;
      if (market) {
        counts.market += 1;
        checkMarketFile(md, label, market, today);
      } else if (PLAIN_REFERENCES.has(`${skill}/${rel}`)) {
        counts.plain += 1;
        if (!md.startsWith('# ')) err(label, 'must start with an H1 title');
        const n = countLines(md);
        if (n > LIMITS.plainReferenceMax) err(label, `${n} lines (max ${LIMITS.plainReferenceMax})`);
      } else {
        counts.workflows += 1;
        checkWorkflowFile(md, label);
      }
    }
  }
  return { description, counts };
}

function main() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('-'));
  const all = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name.startsWith('opc-'))
    .map((e) => e.name)
    .sort();
  if (all.length === 0) {
    console.log('No opc-* skills found.');
    return;
  }
  const unknown = args.filter((a) => !all.includes(a));
  if (unknown.length) {
    console.error(`Unknown skill(s): ${unknown.join(', ')}. Found: ${all.join(', ')}`);
    process.exit(1);
  }
  const targets = args.length ? args : all;
  const knownSkills = new Set(all);
  const blocks = Object.fromEntries(
    ['before-you-start', 'market-files', 'stop-points', 'handoff', 'professional-boundary'].map((n) => [n, loadBlock(n)])
  );
  const today = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');

  let totalDescription = 0;
  for (const skill of targets) {
    const { description, counts } = checkSkill(skill, blocks, knownSkills, today);
    totalDescription += description.length;
    console.log(
      `${skill}: description ${description.length} chars · ${counts.workflows} workflow · ${counts.market} market · ${counts.plain} lookup · ${counts.assets} asset file(s)`
    );
  }

  if (args.length === 0) {
    if (totalDescription > LIMITS.suiteDescriptionWarn) {
      warn('suite', `descriptions total ${totalDescription} characters (aim for ${LIMITS.suiteDescriptionWarn} or fewer; agents share a small listing budget)`);
    }
    const routing = path.join(skillsDir, 'opc-hq', 'references', 'routing.md');
    if (fs.existsSync(routing)) {
      const text = fs.readFileSync(routing, 'utf8');
      for (const skill of all) {
        if (!text.includes(`\`${skill}\``)) err('skills/opc-hq/references/routing.md', `does not route to \`${skill}\``);
      }
    }
    const readme = fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8');
    for (const skill of all) {
      if (!readme.includes(`skills/${skill}/SKILL.md`)) warn('README.md', `Available Skills table is missing ${skill}`);
    }
  }

  for (const w of warnings) console.warn(`WARN  ${w}`);
  if (errors.length) {
    console.error(`\ncheck-opc failed with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`\ncheck-opc passed for ${targets.length} skill(s)${warnings.length ? ` with ${warnings.length} warning(s)` : ''}.`);
}

main();
