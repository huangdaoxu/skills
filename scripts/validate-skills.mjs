#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsDir = path.join(repoRoot, 'skills');

const NAME_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MAX_NAME_LENGTH = 64;
const MAX_DESCRIPTION_LENGTH = 1024;
const RECOMMENDED_MAX_LINES = 500;

function unquoteYamlString(raw) {
  if (
    (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) ||
    (raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2)
  ) {
    const quote = raw[0];
    const inner = raw.slice(1, -1);
    if (quote === '"') {
      return inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
    return inner.replace(/''/g, "'");
  }
  return raw;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { error: 'Missing opening YAML frontmatter delimiter (---) on line 1.' };
  }

  const lines = normalized.split('\n');
  let endIndex = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '---') {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1) {
    return { error: 'Missing closing YAML frontmatter delimiter (---).' };
  }

  const fmLines = lines.slice(1, endIndex);
  const body = lines.slice(endIndex + 1).join('\n');
  const fields = {};

  let i = 0;
  while (i < fmLines.length) {
    const line = fmLines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i += 1;
      continue;
    }

    // Ignore nested lines belonging to a map (e.g. metadata:)
    if (/^\s+/.test(line)) {
      i += 1;
      continue;
    }

    const match = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!match) {
      return { error: `Invalid YAML frontmatter line: "${line}"` };
    }

    const key = match[1];
    const rest = match[2].trim();

    if (rest === '>' || rest === '>-' || rest === '>+' || rest === '|' || rest === '|-' || rest === '|+') {
      const isFolded = rest.startsWith('>');
      const blockLines = [];
      i += 1;
      while (i < fmLines.length) {
        const nextLine = fmLines[i];
        if (nextLine.trim() === '') {
          blockLines.push('');
          i += 1;
        } else if (/^\s+/.test(nextLine)) {
          blockLines.push(nextLine.trim());
          i += 1;
        } else {
          break;
        }
      }
      // Trim trailing blank lines for strip/clip default behavior
      while (blockLines.length > 0 && blockLines[blockLines.length - 1] === '') {
        blockLines.pop();
      }
      if (isFolded) {
        const paragraphs = [];
        let current = [];
        for (const bl of blockLines) {
          if (bl === '') {
            if (current.length > 0) {
              paragraphs.push(current.join(' '));
              current = [];
            }
          } else {
            current.push(bl);
          }
        }
        if (current.length > 0) {
          paragraphs.push(current.join(' '));
        }
        fields[key] = paragraphs.join('\n\n');
      } else {
        fields[key] = blockLines.join('\n');
      }
      continue;
    }

    if (rest === '') {
      // Nested object or empty value; consume indented children as a marker object
      const nested = [];
      i += 1;
      while (i < fmLines.length && (fmLines[i].trim() === '' || /^\s+/.test(fmLines[i]))) {
        if (fmLines[i].trim() !== '') nested.push(fmLines[i].trim());
        i += 1;
      }
      fields[key] = nested.length > 0 ? nested : '';
      continue;
    }

    fields[key] = unquoteYamlString(rest);
    i += 1;
  }

  return { fields, body, totalLines: lines.length };
}

function stripCodeFromMarkdown(md) {
  // Remove fenced code blocks (``` or ~~~)
  const withoutFences = md.replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, '');
  // Remove inline code spans
  return withoutFences.replace(/`[^`\n]+`/g, '');
}

function findStraySkillFiles(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findStraySkillFiles(fullPath, results);
    } else if (entry.isFile() && entry.name === 'SKILL.md') {
      const rel = path.relative(repoRoot, fullPath).split(path.sep).join('/');
      if (!/^skills\/[^/]+\/SKILL\.md$/.test(rel)) {
        results.push(rel);
      }
    }
  }
  return results;
}

function validateRelativeLinks(body, skillDir, skillName, errors) {
  const cleaned = stripCodeFromMarkdown(body);
  const linkRegex = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = linkRegex.exec(cleaned)) !== null) {
    const rawTarget = match[1].trim().replace(/^<|>$/g, '').split(/\s+/)[0];
    if (
      !rawTarget ||
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#') ||
      rawTarget.startsWith('file://')
    ) {
      continue;
    }

    const targetWithoutAnchor = rawTarget.split('#')[0].split('?')[0];
    if (!targetWithoutAnchor) continue;

    if (path.isAbsolute(targetWithoutAnchor)) {
      errors.push(
        `skills/${skillName}/SKILL.md: Link "${rawTarget}" must be a relative path inside the skill folder.`
      );
      continue;
    }

    const resolved = path.resolve(skillDir, targetWithoutAnchor);
    const relFromSkill = path.relative(skillDir, resolved);
    if (relFromSkill.startsWith('..') || path.isAbsolute(relFromSkill)) {
      errors.push(
        `skills/${skillName}/SKILL.md: Link "${rawTarget}" escapes the skill directory and will break after installation.`
      );
      continue;
    }

    if (!fs.existsSync(resolved)) {
      errors.push(
        `skills/${skillName}/SKILL.md: Broken relative link "${rawTarget}" (target does not exist).`
      );
    }
  }
}

function main() {
  const listMode = process.argv.includes('--list');
  const errors = [];
  const warnings = [];
  const discovered = [];

  if (!fs.existsSync(skillsDir)) {
    console.error('Error: Missing required skills/ directory at repository root.');
    process.exit(1);
  }

  const strayFiles = findStraySkillFiles(repoRoot);
  for (const stray of strayFiles) {
    errors.push(
      `Stray SKILL.md found at "${stray}". Place installable skills under skills/<skill-name>/SKILL.md and use .tmpl for templates.`
    );
  }

  const entries = fs.readdirSync(skillsDir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const seenNames = new Set();

  for (const entry of entries) {
    if (entry.name.startsWith('.')) {
      continue;
    }
    if (!entry.isDirectory()) {
      errors.push(`Unexpected file directly inside skills/: "skills/${entry.name}"`);
      continue;
    }

    const dirName = entry.name;
    const skillDir = path.join(skillsDir, dirName);
    const skillFile = path.join(skillDir, 'SKILL.md');

    if (!fs.existsSync(skillFile)) {
      errors.push(`skills/${dirName}: Missing required SKILL.md file.`);
      continue;
    }

    const content = fs.readFileSync(skillFile, 'utf8');
    const parsed = parseFrontmatter(content);
    if (parsed.error) {
      errors.push(`skills/${dirName}/SKILL.md: ${parsed.error}`);
      continue;
    }

    const { fields, body, totalLines } = parsed;
    const skillName = typeof fields.name === 'string' ? fields.name.trim() : '';
    const description = typeof fields.description === 'string' ? fields.description.trim() : '';

    if (!skillName) {
      errors.push(`skills/${dirName}/SKILL.md: Missing required frontmatter field "name".`);
    } else {
      if (skillName.length > MAX_NAME_LENGTH || !NAME_REGEX.test(skillName)) {
        errors.push(
          `skills/${dirName}/SKILL.md: Invalid name "${skillName}" (must match ${NAME_REGEX} and be <= ${MAX_NAME_LENGTH} chars).`
        );
      }
      if (skillName !== dirName) {
        errors.push(
          `skills/${dirName}/SKILL.md: Frontmatter name "${skillName}" must match directory name "${dirName}".`
        );
      }
      if (seenNames.has(skillName)) {
        errors.push(`Duplicate skill name "${skillName}".`);
      }
      seenNames.add(skillName);
    }

    if (!description) {
      errors.push(`skills/${dirName}/SKILL.md: Missing required frontmatter field "description".`);
    } else {
      if (description.length > MAX_DESCRIPTION_LENGTH) {
        errors.push(
          `skills/${dirName}/SKILL.md: Description exceeds ${MAX_DESCRIPTION_LENGTH} characters (${description.length}).`
        );
      }
      if (description.includes('{{') || /^TODO:/i.test(description)) {
        errors.push(
          `skills/${dirName}/SKILL.md: Description still contains a placeholder ("${description.slice(0, 60)}").`
        );
      }
    }

    if (!body.trim()) {
      errors.push(`skills/${dirName}/SKILL.md: Markdown body cannot be empty.`);
    } else if (/\{\{SKILL_[A-Z_]+\}\}/.test(body)) {
      errors.push(`skills/${dirName}/SKILL.md: Body still contains unresolved template placeholders.`);
    }

    if (totalLines > RECOMMENDED_MAX_LINES) {
      warnings.push(
        `skills/${dirName}/SKILL.md has ${totalLines} lines (recommended <= ${RECOMMENDED_MAX_LINES}; consider moving details to ./references/).`
      );
    }

    validateRelativeLinks(body, skillDir, dirName, errors);

    discovered.push({
      name: skillName || dirName,
      description,
      path: `skills/${dirName}/SKILL.md`,
      lines: totalLines,
    });
  }

  if (discovered.length === 0) {
    warnings.push('No skills found under skills/.');
  }

  if (listMode) {
    if (discovered.length === 0) {
      console.log('No skills found under skills/.');
    } else {
      for (const skill of discovered) {
        console.log(`- ${skill.name}: ${skill.description}`);
      }
    }
  } else {
    console.log(`Validated ${discovered.length} skill(s) under skills/.`);
  }

  for (const warning of warnings) {
    console.warn(`WARN: ${warning}`);
  }

  if (errors.length > 0) {
    console.error(`\nValidation failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  if (!listMode) {
    console.log('All skill checks passed.');
  }
}

main();
