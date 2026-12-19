# New Skill Review Checklist

Before publishing a skill in `huangdaoxu/skills`, verify:

- [ ] Directory name under `skills/` matches frontmatter `name` (`lowercase-hyphenated`, <= 64 chars).
- [ ] `description` explains both **what** the skill does and **when** an agent should activate it (<= 1024 chars).
- [ ] `SKILL.md` stays concise (< 500 lines) and links to `./references/` or `./scripts/` for heavy details.
- [ ] All relative links inside `SKILL.md` point to files inside the same skill folder.
- [ ] No secrets, tokens, or private repository details are included.
- [ ] `npm run validate` passes locally.
