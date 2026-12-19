# Task flow

Use when: the founder wants to walk through a key user journey (signup, first import, checkout, core task) to locate friction, unnecessary inputs and missing confirmations before coding or redesigning. Not for: deciding whether the underlying problem is worth building (use `opc-product`) or rewriting marketing hero copy (use `opc-growth`).

## Inputs

- Target user role, device (desktop/mobile), language/locale, and the source code, an isolated prototype/test account, or static screens to walk through (with external delivery and live billing disabled).
- From `.opc/company.md` or `opc-support` / `opc-analytics` (if present): the customer's first-success milestone, common support complaints, or high drop-off step.
- Ask only if missing (at most three questions): what real starting point does the user arrive from, what concrete result proves the task succeeded, and are we reviewing source code, an isolated interactive build or static screens. Then proceed on stated assumptions.

## Steps

1. **Anchor start and finish in real user reality**: as a practical walkthrough habit, name the exact entry point (e.g., cold signup email, empty dashboard, payment redirect) and the observable completion artifact the user holds at the end (e.g., exported file, confirmed access, live result — never just "clicked submit").
2. **Walk safely without triggering live side effects**:
   - Prefer source code inspection or an isolated prototype/test account with fictitious recipients, dummy data and external sends/charges disabled.
   - If inspecting a live build, stop before the first external send, charge, double-submit or irreversible side effect; inspect redacted existing logs/evidence for downstream stages and mark any unexercised live side-effect step `untested`. Never trigger a live action without separate explicit founder approval.
3. **Walk every step in order and separate evidence types**:
   - For each step, record what input/decision the UI demands and what system feedback appears. Strictly separate four evidence types: `participant` is observed real user behavior; `reviewer` is what an interactive build actually displayed; `code` is what source code would show without running it; `hypothesis` is an inferred user expectation or motivation, which must never be labeled as observed.
   - If only the source code is available: trace the flow from its entry route to the completion event; for each screen list required inputs, validation rules and their messages, each request's pending, error and timeout branches, and permission checks; label these `code` and mark unrun paths `untested`.
4. **Propose friction cuts after checking each gate's purpose**: flag fields, account gates, jargon labels or choices not required before first success, check why each gate exists (security, compliance, billing) and its consequences first, then propose moving or cutting only safe friction.
5. **Check high-cost moments and interruption exits**: identify destructive actions, charges, external sends or permission changes (verifying exact consequences and confirmation), and list interruption/failure gaps (refresh, back, timeout, double-submit) to specify in [ui states](./ui-states.md).

## Output

```markdown
## Task flow (redacted) — <journey name> (<date>)
- User role, device & locale: <details> · Inspected on: <source code | isolated prototype / test account | live up to pre-side-effect stop | static screens>
- Real starting point: <exact entry state> · Completion signal (what user holds): <observable outcome>

| Step | Required input / decision | System feedback | Evidence type (`participant` / `reviewer` / `code` / `hypothesis` / `untested`) | Friction or risk | Irreversible / side-effect? |
|---|---|---|---|---|---|
| 1 | <field or choice> | <visible response> | <evidence type> | <confusion or drop-off risk> | <y (stop before live side effect) / n> |

### Proposed simplifications (after checking gate purpose & consequences)
1. <Cut/reorder/clarify proposal> — gate purpose checked: <note> — verify by: <observable check>

### Open state gaps
- <List interrupted, failed, timeout or empty steps; link an actual produced UI state matrix only if one exists>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-usability-<yyyymmdd>-task-flow-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Source code or an isolated test environment was used, or a live walkthrough stopped before the first external/irreversible side effect with remaining steps marked `untested`.
- Participant behavior, live reviewer observations, `code` readings and inferred user hypotheses are strictly separated.
- Proposed gate/field removals check each gate's purpose and consequences first rather than cutting blindly.

## Stop and hand off

- Stop for founder approval before triggering any live side effect, changing live flows or altering product scope.
- Continue in [ui states](./ui-states.md) to specify error and recovery states, or [usability test](./usability-test.md) to observe real users safely.
- Hand off missing acceptance criteria or scope cuts to `opc-product`, and completion-event tracking to `opc-analytics`.

Sources: [UK Government Digital and Data: Interaction designer](https://understand-digital-data-roles-skills.service.gov.uk/role/interaction-designer/) · [GOV.UK: Using moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)
