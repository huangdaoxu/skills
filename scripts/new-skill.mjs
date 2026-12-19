#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillsDir = path.join(repoRoot, 'skills');
const templateFile = path.join(repoRoot, 'templates', 'skill-template', 'SKILL.md.tmpl');

const NAME_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MAX_NAME_LENGTH = 64;

function printUsage() {
  console.log(`Usage:
  npm run new-skill -- <skill-name> [options]

Options:
  -d, --description <text>  Skill description for YAML frontmatter
  --with-scripts            Create scripts/ directory
  --with-references         Create references/ directory
  --with-assets             Create assets/ directory
  -h, --help                Show this help message

Example:
  npm run new-skill -- pr-review --description "Review pull requests for correctness and maintainability." --with-references
`);
}

function toTitleCase(slug) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function parseArgs(argv) {
  const options = {
    name: null,
    description: null,
    withScripts: false,
    withReferences: false,
    withAssets: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '-d' || arg === '--description') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        throw new Error(`Missing value for ${arg}`);
      }
      options.description = next.trim();
      i += 1;
    } else if (arg === '--with-scripts') {
      options.withScripts = true;
    } else if (arg === '--with-references') {
      options.withReferences = true;
    } else if (arg === '--with-assets') {
      options.withAssets = true;
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!options.name) {
      options.name = arg.trim();
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }

  return options;
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\n`);
    printUsage();
    process.exit(1);
  }

  if (options.help || !options.name) {
    printUsage();
    process.exit(options.help ? 0 : 1);
  }

  const { name } = options;
  if (name.length > MAX_NAME_LENGTH || !NAME_REGEX.test(name)) {
    console.error(
      `Error: Invalid skill name "${name}". Use lowercase letters, digits, and single hyphens only (max ${MAX_NAME_LENGTH} chars).`
    );
    process.exit(1);
  }

  if (!fs.existsSync(templateFile)) {
    console.error(`Error: Template file not found at ${templateFile}`);
    process.exit(1);
  }

  const targetDir = path.join(skillsDir, name);
  if (fs.existsSync(targetDir)) {
    console.error(`Error: Skill directory already exists: ${path.relative(repoRoot, targetDir)}`);
    process.exit(1);
  }

  const description =
    options.description ||
    `TODO: Describe what ${name} does and when an agent should trigger it.`;

  const template = fs.readFileSync(templateFile, 'utf8');
  const rendered = template
    .replaceAll('{{SKILL_NAME}}', name)
    .replaceAll('{{SKILL_TITLE}}', toTitleCase(name))
    .replaceAll('{{SKILL_DESCRIPTION}}', description.replace(/\r?\n/g, '\n  '));

  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'SKILL.md'), rendered, 'utf8');

  const extraDirs = [];
  if (options.withScripts) extraDirs.push('scripts');
  if (options.withReferences) extraDirs.push('references');
  if (options.withAssets) extraDirs.push('assets');

  for (const sub of extraDirs) {
    const subPath = path.join(targetDir, sub);
    fs.mkdirSync(subPath, { recursive: true });
    fs.writeFileSync(path.join(subPath, '.gitkeep'), '', 'utf8');
  }

  console.log(`Created skill at skills/${name}/SKILL.md`);
  if (extraDirs.length > 0) {
    console.log(`Created subdirectories: ${extraDirs.join(', ')}`);
  }
  console.log('\nNext steps:');
  console.log(`  1. Edit skills/${name}/SKILL.md (replace any TODO placeholders)`);
  console.log('  2. Run `npm run validate` to verify format and links');
  console.log('  3. Add the skill to the Available Skills table in README.md');
}

main();
