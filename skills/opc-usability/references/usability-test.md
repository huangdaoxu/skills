# Usability test

Use when: the founder wants to run moderated usability sessions on an isolated prototype or test build to see whether real target users can complete key tasks without help. Not for: open-ended problem discovery interviews before a solution exists (use `opc-product`) or quantitative A/B experiments (use `opc-analytics`).

## Inputs

- Isolated prototype or test build version (fictitious recipients, sample records, external delivery and live billing disabled), target user profile, and the research questions/session time that determine task count (no fixed cap).
- From `.opc/company.md` or pasted facts (if present): target user role, market/language, weekly founder capacity.
- Ask only if missing (at most three questions): which isolated build/test account and device will participants use, how many sessions fit your schedule and research question, and what safe dummy data is ready. Then proceed on stated assumptions.

## Steps

1. **Use an isolated environment — never trigger live side effects during testing**:
   - Run sessions on a prototype or isolated test account with fictitious recipients, dummy records and external sends/charges disabled (e.g., `"Prepare an invoice for the test customer and show how you know it is ready"` — never ask participants or moderators to send real invoices or run live charges).
   - If any live path must be inspected, stop before the first side effect, inspect redacted existing evidence for downstream stages, mark the live side-effect path `untested`, and require separate explicit founder approval for any exact live action.
2. **Recruit by recent behaviour and run two-step informed consent**:
   - Recruit by recent behaviour (people who did the task in the last few weeks, as in `opc-product`'s customer interviews); screen out friends and colleagues who already know the product, and send only a founder-approved invitation.
   - Before starting observation, explain clearly: research purpose, what data will be collected, who can view it, how long it is kept, and that the participant can stop or withdraw at any time without penalty.
   - Confirm explicit consent for participation and note-taking first, then ask separately for optional audio/screen recording (practice, stricter than GOV.UK). Log only consent status and a safe pointer to the private consent record (kept outside `.opc/`). If a participant withdraws, stop immediately and route data deletion/handling to the founder.
3. **Write non-leading task prompts separated from observer criteria**:
   - Size task count to the research question and session time (no rigid `1–3` cap). Rehearse tasks once on the isolated test environment beforehand.
   - Separate the participant task prompt (realistic goal, zero UI labels or hints) from the observer's completion criterion (exact observable end state). Agree an explicit intervention signal before testing — such as a repeated loop, explicit request to stop, or agreed time threshold — and distinguish neutral probes ("What did you expect there?") from hints (giving a direction or workaround).
4. **Log observations cleanly and score valid attempts honestly (suggested scoring scheme)**:
   - Record step/timestamp, exact moderator prompt (neutral probe vs hint), and strictly separate observed participant behavior, reviewer observation, and inferred motivation (redact any personal names, emails, company details or secrets inside quotes, IDs and filenames).
   - Score valid attempts into three buckets: unaided success (zero hints), assisted success (completed after a hint or workaround), and failed. Track `blocked` (prototype or environment failure), `withdrawn`, and `unattempted` outside those three outcomes so environment bugs or withdrawals never inflate user failure counts. Report valid attempts per task and build version.
5. **Prioritize fixes by impact and recurrence, then retest**: rank issues causing failures or hints ahead of cosmetic feedback, verify fixes on the updated build, and report retest outcomes separately.

## Output

```markdown
## Moderated usability test plan & log (redacted) — <product / isolated build version> (<date>)
- Research questions & session length: <questions · duration> · Environment: <isolated prototype/test build; external sends/billing disabled>
- Consent summary (private records & raw recordings stay outside `.opc/`): <invitation approved; participation/notes consent & optional recording consent tracked>

### Task script & pre-agreed moderation rules
- Intervention signal: <pre-agreed rule> · Neutral probes vs hints: <examples>
- Task 1 prompt (shown to participant, no UI labels): <e.g., "Prepare an invoice for the test customer and show how you know it is ready">
- Task 1 observer completion criterion (not shown): <observable end state>

### Redacted observation log (valid attempts per task/build: `<n>/<total>`)
| Participant ID | Task & build | Consent status (`granted` / `no-rec` / `withdrawn`) | Outcome (`unaided` / `assisted` / `failed` / `blocked` / `withdrawn` / `unattempted`) | Time/step & observed participant behavior (redacted quote) | Moderator prompt (`none` / `neutral probe` / `hint` + exact text) | Inferred motivation (hypothesis) |
|---|---|---|---|---|---|---|
| U-01 | T1 · v0.4 | <status + private ref> | <outcome> | <redacted observation> | <none or exact prompt> | <hypothesis> |

### Ranked fixes & retest plan
| Priority | Issue | Affected valid attempts | Proposed fix | Retest verification on next build |
|---|---|---|---|---|
| 1 | <blocker> | <count / valid attempts> | <concrete UI/copy change> | <pass check> |
```

With founder approval of the redacted log and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-usability-<yyyymmdd>-usability-test-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Sessions run on an isolated prototype/test account with external sends and live billing disabled (no live side-effect tasks).
- Founder-approved invitation, pre-session disclosures (purpose, data, viewers, retention, withdrawal), separate participation/note-taking vs optional recording consent, and withdrawal handling are all present.
- Task prompts contain zero UI labels, completion criteria and intervention rules are pre-defined, and `blocked` / `withdrawn` / `unattempted` attempts are separated from the three scored outcomes.
- Quotes, IDs and filenames are redacted of personal data, and observed behavior is kept distinct from inferred motivation.

## Stop and hand off

- Stop for founder approval before sending invitations, contacting participants, offering incentives, recording sessions or triggering any live action; stop immediately on participant withdrawal and route data deletion/handling to the founder.
- Hand off validated UX/copy defects to engineering (and [ui states](./ui-states.md) where error states failed), and product-value doubts to `opc-product`.

Sources: [GOV.UK: Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) · [GOV.UK: Getting informed consent for user research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research)
