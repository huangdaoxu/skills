# AGENTS.md index block

An optional pointer block in the project's `AGENTS.md`, so an agent that reads that file finds the company records and the right skill before any skill is triggered.

## Rules

- Offer it once, after onboarding or when the founder asks. Write it only after the founder approves the exact change, shown as a diff of the file.
- Everything goes between the two markers. Never edit outside them. Before writing, count the markers in the file:
  - none: this is the first insertion; preview the block appended at the end of the file;
  - one opening marker followed by one closing marker: replace everything between them;
  - anything else (a marker missing, reversed or repeated): stop and show the founder.
- List only the `opc-*` skills installed in this project.
- If the project has no `AGENTS.md`, or its agent reads a different instructions file (for example `CLAUDE.md`), ask which file to use. Do not create a second instructions file without asking.
- The block names where company records live and which skill does what. It holds no company facts, so it is safe in a public repository as long as it names no private location.
- If `.opc/` lives in a separate private repository and this project's repository is public, or its visibility is unknown, write no URL, host name or local path into the block: use the variant first line below, and the founder tells the agent where the records are. Only a private project repository may name the location.
- To remove it, delete both markers and everything between them.

## Block

```markdown
<!-- opc:index v1 -->
## Company operations
Company records live in `.opc/`; read `.opc/company.md` first. Nothing is sent, paid, deployed, signed or filed without the founder's explicit approval.
- today's priorities, weekly review, do/don't/stop decisions, due dates, cover while away, contractors → `opc-hq`
- is the problem real, interviews, MVP scope, PRD, roadmap, feedback, retiring features → `opc-product`
- positioning, name and brand voice, landing page, launch, content, search and AI-answer visibility → `opc-growth`
- first customers, outreach, demo, paid pilot, quote, enterprise deal → `opc-sales`
- tickets, paid but no access, refunds, customer onboarding, help articles → `opc-support`
- pricing, cash, reconciliation, month-end, payment setup, entity and tax → `opc-finance`
- terms, privacy, contracts, legal letters, licences, launch compliance → `opc-legal`
- release gates, incidents, backups, access and secrets, spend caps, app stores, build-or-buy choices → `opc-ops`
- tracking plan, metric definitions, funnels, experiments, AI evaluation → `opc-analytics`
- task flows, UI states, usability tests, accessibility → `opc-usability`
For a task missing from this list, use `opc-hq` routing for the manual step.
These skills cover running the company, not ordinary coding: writing code, queries, schemas, configs or deploy scripts needs no `opc-*` skill.
<!-- /opc:index -->
```

Variant first line, for records kept in a separate private repository when this project's repository is public or its visibility is unknown:

```markdown
Company records live in a separate private repository; ask the founder where, and read its `company.md` first. Nothing is sent, paid, deployed, signed or filed without the founder's explicit approval.
```

Delete the lines for skills that are not installed before showing the block. If `opc-hq` itself is not installed, drop the line that points to `opc-hq` routing. Keep the last line: it stops agents that choose a skill by name from loading one for ordinary coding.
