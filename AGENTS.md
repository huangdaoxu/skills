# AGENTS.md

Guidelines for AI agents developing and maintaining skills in `huangdaoxu/skills`.

## Repository Purpose

This is a **public** Agent Skills repository following the open [Agent Skills specification](https://agentskills.io/). Every skill under `skills/<skill-name>/` is designed to be installed into other repositories via `npx skills add huangdaoxu/skills`.

## Directory Layout

- `skills/<skill-name>/SKILL.md` — Published skills. Only real, installable skills belong under `skills/`.
- `skills/<skill-name>/scripts/` — Optional executable helpers for deterministic or repetitive steps.
- `skills/<skill-name>/references/` — Optional deep documentation loaded on demand.
- `skills/<skill-name>/assets/` — Optional templates, schemas, or static assets.
- `templates/skill-template/SKILL.md.tmpl` — Starter template. Never rename this to `SKILL.md`, otherwise `npx skills` discovery may treat it as an installable skill.
- `scripts/` — Repository tooling (`new-skill.mjs`, `validate-skills.mjs`).

## Skill Authoring Rules

1. **Naming**: Directory name and frontmatter `name` must match exactly, using lowercase letters, digits, and single hyphens only (`^[a-z0-9]+(-[a-z0-9]+)*$`, max 64 chars).
2. **Frontmatter**: Every `SKILL.md` must start with YAML frontmatter containing `name` and `description` (non-empty, max 1024 chars). Write `description` so agents clearly know both **what** the skill does and **when** to trigger it.
3. **Progressive Disclosure**: Keep `SKILL.md` focused and concise (ideally under 500 lines). Move lengthy references into `./references/` and link to them with relative Markdown links.
4. **Relative Links**: Links inside `SKILL.md` to bundled files (such as `./references/...` or `./scripts/...`) must point to files inside the same skill folder so they remain valid after installation into another repository.
5. **Public Repo Hygiene**: This repository is public. Never commit secrets, API keys, private tokens, proprietary company data, or internal-only hostnames.

## Required Checks Before Committing

1. Run `npm run validate` and ensure all checks pass with zero errors.
2. Keep the **Available Skills** table in `README.md` synchronized when adding, renaming, or removing a skill.
3. When creating a new skill, start with `npm run new-skill -- <skill-name>` so structure and frontmatter stay consistent.
