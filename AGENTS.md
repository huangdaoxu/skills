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
- `templates/opc/blocks/` — Text blocks shared verbatim by every `opc-*` skill.
- `scripts/` — Repository tooling (`new-skill.mjs`, `validate-skills.mjs`, `check-opc.mjs`).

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
4. When any `opc-*` skill or a shared block under `templates/opc/blocks/` changes, also run `npm run check-opc` and fix every error.

## OPC Suite (`skills/opc-*`)

The `opc-*` skills are one suite for a one-person software company. They share conventions that `npm run check-opc` enforces:

- **Function-named skills, no personas.** Each skill holds procedures for one business function. Never write "You are …" or give a skill a character, a name or a biography.
- **Fixed `SKILL.md` shape.** Frontmatter keys are `name`, `description`, `license`, `metadata` (`version`, `department`), in that order. Sections are `Scope`, `Before you start`, `Workflows`, `Stop points`, `Handoff`. Aim for 80–150 lines.
- **Shared blocks.** The files in `templates/opc/blocks/` appear word for word in every skill. To change one, edit the block first, then every skill that contains it; the linter compares them.
- **Names and descriptions are tuned as a set.** A description has at most 600 characters (aim for 500, and 5,000 for the ten together): what the skill covers, a `Use when …` sentence, Chinese trigger words after `中文：`, and a boundary. In the YAML, wrap a description only at an existing space, never after `、`, because a folded line break becomes a space. Some agents choose a skill from its name alone, so run a trigger test on each supported agent before renaming a skill or rewriting a description.
- **One workflow per reference file**, with a `Use when: … Not for: …` line, the sections `Inputs`, `Steps`, `Output`, `Checks before you present it`, `Stop and hand off`, and a final `Sources:` line with links that were opened and support the method.
- **Market files** (`references/cn-*.md` in Chinese, `references/global-*.md` in English) hold rules that change over time. Each starts with a `last_verified` / `review_by` header, has one `##` item per rule with an official link, and puts figures only on the dated line. When `review_by` passes, re-open every linked page, correct the item and update both dates; the linter warns when a file is overdue. Use only facts read at an official or primary source.
- **Drafts only.** No workflow may send, publish, pay, refund, deploy, file or grant access without the founder's explicit approval. Finance and legal content gives checklists, drafts and questions for a professional, never conclusions.
- **Shared state** lives in the installing project's `.opc/` folder. `skills/opc-hq/references/state-schema.md` is its single definition. Every skill must work without `.opc/` and without sibling skills, and mentions other skills by name only.
