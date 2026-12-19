# Onboarding: the company profile

Use when: the founder asks to set up or update the company profile, or a request needs a company fact that `.opc/company.md` does not hold. Not for: choosing what to work on, which is [daily triage](./daily-triage.md) or [weekly review](./weekly-review.md).

## Inputs

- The request in hand. It decides which fields are needed now; the rest wait until a skill needs them.
- What already exists, read before asking: `.opc/`, `.agents/product-marketing.md`, `.agents/startup-context.md`, the README, any pricing or landing page in the repository.
- Ask only what the files could not answer and this request needs, at most three questions. The usual first three: what the product does and for whom, who pays, which market (`cn`, `global`, `both`).

## Steps

1. Do the task first. If the request can be answered on stated assumptions, answer it, then offer to record the facts it used. Never send a full questionnaire.
2. Fill fields from the files, each with its source (`README`, `pricing page`). Leave a field empty rather than guess.
3. Ask for more only when it changes an answer:
   - markets and entity: when money, contracts, personal data or a launch is involved;
   - capacity (hours per week, monthly budget): when planning or deciding;
   - service hours, brand voice, professional contacts, sources of truth: when a skill first needs them.
4. Check the repository's visibility before proposing to write anything:
   - On GitHub, `gh repo view --json visibility` prints only that field. If `gh` is missing or not signed in, or the host is not GitHub, ask the founder; until then visibility is unknown.
   - Do not print remote URLs (`git remote -v`): a remote URL can carry a password or token ([git-config: transfer.credentialsInUrl](https://git-scm.com/docs/git-config#Documentation/git-config.txt-transfercredentialsInUrl)).
   - Public or unknown: recommend adding `.opc/` to `.gitignore`, or keeping `.opc/` in a separate private repository (better when one company runs several products).
   - Files already tracked are not ignored by a new `.gitignore` rule; they must be untracked first (`git rm --cached`).
   - `.opc/` already pushed to a public repository: say plainly that untracking it now leaves it in history, and that copies in other people's clones cannot be removed. Rewriting history needs coordination with collaborators and is the founder's call.
   - A secret in tracked files: stop and tell the founder now. The founder revokes or rotates it at the provider first, whether or not `opc-ops` is installed; cleanup comes after.
5. Propose the write: the `company.md` content built from [the template](../assets/company.md), with values, sources and blanks, plus the `.gitignore` line if recommended. Write only after a yes. Create `decisions.md`, `tasks.md` and `calendar.md` from their templates only when first needed.
6. In a later session, read `company.md`, open rows in `tasks.md`, `active` entries in `decisions.md`, and calendar items inside the founder's warning windows (from the latest due-dates review in `.opc/docs/`, or ask). Ask only what may have changed since the `updated:` date. Report what is new, overdue or missing.
7. Once setup is done, offer the [AGENTS.md index block](./agents-md-block.md) once. Do not repeat the offer.

## Output

```markdown
## Company profile proposal <yyyy-mm-dd>
- Repository visibility: <public, private, internal or unknown> (checked with: <command or founder>)
- `.opc/` recommendation: <add to .gitignore, separate private repo, or none needed>

### Proposed `.opc/company.md` changes
| field | value | source |
|---|---|---|
| product one-liner and stage | <…> | <README or founder, date> |

### Still unknown
- <field>: needed when <kind of request>

### Not recorded on purpose
- <sensitive item the founder offered> → original stays in <system>
```

Shown in the reply. On approval, written to `.opc/company.md` with the first line `<!-- opc:v1 updated: YYYY-MM-DD -->`. A proposal the founder wants kept for later is saved, with consent, as `.opc/docs/opc-hq-<yyyymmdd>-company-profile.md`.

## Checks before you present it

- Every filled field names its source; nothing is filled by guess.
- No keys, passwords, ID or account numbers, remote URLs or customer data; contacts are roles.
- Visibility was checked, or the proposal says unknown and recommends ignoring `.opc/`.
- At most three questions, each one needed for the task in hand.

## Stop and hand off

- Writing `.opc/` files, `.gitignore` or `AGENTS.md` needs the founder's yes on the exact text.
- Rewriting git history or changing repository visibility: the founder decides; describe consequences only.
- A secret found in tracked files: revoked or rotated by the founder first; then `opc-ops` handles cleanup, or the founder does it by hand if `opc-ops` is not installed.

Sources: [GitHub Docs: ignoring files](https://docs.github.com/en/get-started/git-basics/ignoring-files) · [GitHub Docs: removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) · [GitHub CLI: gh repo view](https://cli.github.com/manual/gh_repo_view)
