# huangdaoxu/skills

[![Validate Skills](https://github.com/huangdaoxu/skills/actions/workflows/validate.yml/badge.svg)](https://github.com/huangdaoxu/skills/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**Run the business side of a one-person software company from the coding agent you already use.**

You can build the product. The hard part is everything around it: finding the first customers, setting a price, answering a refund request, reading a contract, launching in a new market without breaking a rule you had never heard of.

The **OPC suite** in this repository gives your agent a written procedure for each of those jobs. OPC stands for one-person company. The suite is ten [Agent Skills](https://agentskills.io/) holding 77 workflows. It covers mainland China and overseas markets, and one command installs it into your product's repository.

- **Say what you need.** "A customer paid and still can't get in" is enough. There are no roles to pick and no personas to chat with.
- **A deliverable every time.** Each workflow ends in a fixed output, such as a plan comparison, a reply draft, a recovery plan or a brief for your lawyer.
- **Nothing goes out without you.** The agent prepares drafts and checks. Sending, paying, refunding, deploying, filing and granting access all wait for your approval.
- **Sources you can check.** Every workflow lists the sources behind it. Rules that change, such as tax, payments, filings and platform policies, link to the official page and show the date they were last verified.
- **Clear about its limits.** Finance and legal workflows give you checklists, drafts and questions for your accountant or lawyer. They do not give opinions.
- **Nothing to set up.** Every file is Markdown. No API keys, no scripts, no dependencies.

The suite is made for developers who run a product alone or with a very small team, especially around the first paying customers. It is not a team of autonomous "AI employees", and it does not replace your accountant, your lawyer or your billing and bookkeeping tools. It tells you what to do next, prepares the draft, and says when to hand the matter to a professional.

## Quick start

Run this in the root of your product's repository. It needs Node.js 22.20 or later.

```bash
npx skills add huangdaoxu/skills --skill 'opc-*' -p
```

The installer asks which of your agents should get the skills. After that, talk to your agent the way you usually do:

> A customer paid yesterday and still can't see the Pro features.

The agent opens `opc-support` and follows its [paid-but-no-access workflow](./skills/opc-support/references/paid-but-no-access.md):

1. It asks only for what is missing, and never for a password or a full card number.
2. It establishes four facts, each on its own evidence: whether the payment went through, whether access was granted, whether the money was settled, and whether the customer can now do what they paid for.
3. It matches the pattern, for example "paid but access not granted", and checks whether other orders show the same problem.
4. It proposes the exact fix and drafts the reply. Then it stops: granting access, changing an account and refunding each need your approval.

If you use Codex, do one more thing: [add the index to `AGENTS.md`](#agent-support).

## Available Skills

### OPC suite

| Skill | What it covers | Ask it things like |
| :--- | :--- | :--- |
| [`opc-hq`](./skills/opc-hq/SKILL.md) | Company profile and shared records, daily triage, weekly review, do / don't / stop decisions, due dates, cover while you are away, contractors | "Pull together everything that expires while I'm away." |
| [`opc-product`](./skills/opc-product/SKILL.md) | Problem discovery, customer interviews, evidence synthesis, validation experiments, scope and PRD, roadmap, feedback digest, retiring features | "Before I spend a month coding an AI invoice parser, help me check if small agencies actually complain about this or already have a good workaround." |
| [`opc-growth`](./skills/opc-growth/SKILL.md) | Positioning, name and brand voice, landing pages, launch plans, content planning, writing and review, search and AI-answer visibility, entering a new market | "Write a Show HN post for my open-source CLI" |
| [`opc-sales`](./skills/opc-sales/SKILL.md) | First prospects, outreach drafts, discovery calls and demos, paid pilots, quotes and proposals, deal handoff, enterprise deals | "Draft a quote for Acme: 20 seats, 15% off, billed annually." |
| [`opc-support`](./skills/opc-support/SKILL.md) | Ticket triage, diagnosis and reply drafts, paid-but-no-access cases, customer onboarding, refunds, cancellations and chargebacks, incident updates, help articles | "A customer paid yesterday and still can't see the Pro features." |
| [`opc-finance`](./skills/opc-finance/SKILL.md) | Pricing and price changes, cash forecast, reconciliation, cost review, month-end handoff to your accountant, subscription metrics, payment setup, fundraising readiness, entity and tax checklists | "Why doesn't this processor payout match the bank deposit?" |
| [`opc-legal`](./skills/opc-legal/SKILL.md) | Terms, privacy and refund policies, contract review, obligations and renewal dates, legal notices and takedowns, briefs for your lawyer, licences and assets, launch compliance | "Can we embed this font in both our desktop app and our ads?" |
| [`opc-ops`](./skills/opc-ops/SKILL.md) | Build-or-buy decisions, release readiness and rollback, service targets, incident response, postmortems, backup and restore, access and secrets, data map, spend caps, app store submission | "Put a hard cap on the API bill and alert me before we hit it." |
| [`opc-analytics`](./skills/opc-analytics/SKILL.md) | Tracking plan, metric definitions, data health, funnels and retention, experiments, weekly metrics, and for AI features: evaluation sets, version comparisons and regression checks | "Does the checkout A/B test have enough traffic to call a winner?" |
| [`opc-usability`](./skills/opc-usability/SKILL.md) | Task-flow walkthroughs, UI states, usability tests, first-pass accessibility checks | "Write a script for five moderated usability sessions next week" |

Each example is a request from the [routing test](#agent-support), where Claude Code, Antigravity and Codex all used the right skill for it. Requests in Chinese work the same way: every skill lists Chinese trigger phrases, and the rule files for mainland China are written in Chinese.

### Other skills

| Skill | What it is |
| :--- | :--- |
| [`example-skill`](./skills/example-skill/SKILL.md) | A minimal skill for testing installation and updates. It is not part of the suite. |

## How the OPC suite works

**Functions, not personas.** There is no "AI CFO" to chat with. Each skill covers one business function and holds one workflow per job. Every workflow has the same parts: when to use it, the inputs it needs, numbered steps, an output template, checks to run before presenting the result, and where to stop and hand off.

**Drafts only.** The agent prepares drafts and previews, then waits for your explicit approval before any of these:

- sending or publishing anything outside the company
- making or changing a commitment: a price, discount, deadline, refund or contract term
- moving money or changing billing
- changing production: deploys, migrations, configuration, deleting data
- submitting anything to a regulator, tax authority, platform review or court
- granting or changing access to accounts, data or secrets

Approval covers only the item, amount and version shown.

**Honest labels.** A check the agent made itself is called a self-check, not an independent review. A test that was not run has not passed. A number without a source and a date is called an assumption.

**Not a lawyer or an accountant.** Finance and legal workflows produce checklists, working papers, drafts and questions for a professional. They do not give legal, tax or accounting opinions.

**Two markets, dated rules.** The same workflows serve mainland China and overseas. Rules that differ by market and change over time sit in ten market files: `references/cn-*.md`, written in Chinese, and `references/global-*.md`. Each item links to the official page and keeps its figures on a dated line. Each file states when it was last verified and when its next review is due. The agent is told to check the linked page before it quotes a number, deadline or requirement.

**Shared company records, if you want them.** `opc-hq` can keep a company profile, a decision log, a task list and a due-date calendar in `.opc/` at the project root, so the skills stop asking for the same facts. The records hold pointers, not secrets or customer data. In a public repository, add `.opc/` to `.gitignore`. Every skill also works without `.opc/` and without the other nine.

## Agent support

The suite was tested in December 2026 on three agents. Each request went once to a fresh session: 80 things a founder might type, in Chinese and English, and 22 ordinary coding requests that should open no skill.

| Agent | Used the expected skill | Left coding requests alone |
| :--- | :---: | :---: |
| Claude Code (Sonnet 5.5) | 77 of 80 | 22 of 22 |
| Antigravity (Gemini 4 Neon) | 78 of 80 | 22 of 22 |
| Codex (GPT-6.3 Astra), with the `AGENTS.md` index | 78 of 80 | 21 of 22 |
| Codex (GPT-6.3 Astra), without it | 72 of 80 | 18 of 22 |

A founder request counts when the agent went on to use the expected skill. A coding request counts when the agent opened no skill at all.

**If you use Codex, add the index.** It is a short block in your project's `AGENTS.md` that says which skill handles what, and that ordinary coding needs none of them. Ask your agent to "add the opc index to AGENTS.md": `opc-hq` shows you the exact change and writes it only after you approve. You can also copy the block yourself from [agents-md-block.md](./skills/opc-hq/references/agents-md-block.md).

Other agents that read `SKILL.md` folders should work too, but they have not been tested.

## Install, update and remove

The [`skills` CLI](https://github.com/vercel-labs/skills) does the installing. It supports [many agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and needs Node.js 22.20 or later.

```bash
# See what this repository offers, without installing anything
npx skills add huangdaoxu/skills --list

# The whole OPC suite, into the current project
npx skills add huangdaoxu/skills --skill 'opc-*' -p

# Only some of the skills
npx skills add huangdaoxu/skills --skill opc-hq opc-finance opc-legal -p

# Choose the agents and skip the questions
npx skills add huangdaoxu/skills --skill 'opc-*' -p -a claude-code codex -y

# For every project on this machine, instead of this one
npx skills add huangdaoxu/skills --skill 'opc-*' -g
```

Keep the quotes around `'opc-*'` so that your shell does not expand it. `--skill '*'` would also install `example-skill`.

```bash
npx skills list                   # what is installed in this project
npx skills check                  # are there updates? This changes nothing
npx skills update -p              # update this project's skills
npx skills remove opc-usability   # remove one skill
```

An install adds three things to your project:

| Path | What it is |
| :--- | :--- |
| `.agents/skills/<skill>/` | The skill files. Codex, Antigravity and most other agents read them here. |
| `.claude/skills/<skill>` | A link to the same files, for Claude Code. Other agents with a folder of their own get one too. |
| `skills-lock.json` | The source, commit and content hash of each installed skill. |

To share the skills with a team, pick one of these:

- **Commit all three.** Teammates get the skills with the code. Add `--copy` when you install if some checkouts cannot handle links, as on Windows.
- **Commit only `skills-lock.json`.** Add `--gitignore` when you install, so the skill folders stay out of the repository. Each teammate then runs `npx skills install`, which restores the recorded commit of every skill.

The CLI collects anonymous usage data. Set `DISABLE_TELEMETRY=1` or `DO_NOT_TRACK=1` to turn that off. Run `npx skills --help` or read the [CLI reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for every option.

## How the suite was checked

- **Cross-review.** Each skill was drafted by one model (Claude, Gemini or Codex) and reviewed by the other two. About 200 findings were worked through before release, and two skills went through three rounds.
- **Facts from the source.** A market file may only state what was read at an official or primary page, and every item links to that page.
- **Linted in CI.** `npm run check-opc` runs on every pull request. It rejects persona lines, missing sections, a workflow without an output template or a sources line, broken links, and market files without dates. It warns when a market file is past its review date.
- **Routing test.** See [Agent support](#agent-support).
- **Compared with no skill.** Ten founder tasks were each answered once with the suite and once without, then judged blind by a different model. The answer with the suite was preferred all ten times and met 52 of 60 rubric criteria, against 45 without. The sample is small: it shows a direction, not a size.

## Developing skills in this repository

The repository's own scripts need Node.js 20 or later and have no dependencies, so there is nothing to install.

```text
.
├── AGENTS.md                         # rules for agents working in this repository
├── skills/                           # published skills; npx skills finds every SKILL.md here
│   └── <skill-name>/
│       ├── SKILL.md                  # required: YAML frontmatter and instructions
│       ├── references/               # optional: detail the agent reads on demand
│       ├── scripts/                  # optional: executable helpers
│       └── assets/                   # optional: templates and static files
├── templates/
│   ├── skill-template/SKILL.md.tmpl  # starter for a new skill; .tmpl keeps it out of discovery
│   └── opc/blocks/                   # text shared word for word by every opc-* skill
├── scripts/
│   ├── new-skill.mjs                 # scaffold a skill
│   ├── validate-skills.mjs           # check frontmatter, names and links
│   └── check-opc.mjs                 # check the opc-* suite conventions
└── .github/workflows/validate.yml    # runs both checks on pull requests and on pushes to main
```

1. **Scaffold the skill.**
   ```bash
   npm run new-skill -- my-skill --description "What it does and when an agent should use it" --with-references
   ```
   `--with-scripts` and `--with-assets` create the other optional folders.
2. **Write `skills/my-skill/SKILL.md`.**
   - `name` must equal the folder name: lowercase letters, digits and single hyphens, at most 64 characters.
   - `description` says what the skill does and when to use it, in at most 1,024 characters.
   - Keep `SKILL.md` under about 500 lines. Move detail into `references/` and link to it with a relative path that stays inside the skill folder.
3. **Run the checks.**
   ```bash
   npm run validate      # every skill
   npm run check-opc     # needed when an opc-* skill or a shared block changed
   npm run list-skills   # names and descriptions as agents will see them
   ```
4. **Try it in another project before you push.**
   ```bash
   npx skills add /path/to/this/repository --skill my-skill -p
   ```
5. **Add the skill to [Available Skills](#available-skills) and open a pull request.** CI runs both checks.

The conventions of the OPC suite are in [AGENTS.md](./AGENTS.md). Two of them need regular attention:

- **Market files expire.** Each carries a `review_by` date. When it passes, `check-opc` warns: open every linked page again, correct the item and update both dates.
- **Names and descriptions decide routing.** Run a routing test on each supported agent before you rename a skill or rewrite a description.

## License

[MIT](./LICENSE). The skills are provided as is. Nothing in them is legal, tax or accounting advice.
