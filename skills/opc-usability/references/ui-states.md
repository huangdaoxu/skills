# UI states

Use when: the founder needs to specify every non-happy-path state of a screen, form or component — empty, loading, partial, validation error, service failure, outcome unknown, permission gate and recovery transitions — so users never hit dead ends or trigger unsafe retries. Not for: deciding overall journey steps (use [task flow](./task-flow.md)) or full WCAG/legal accessibility audits (refer to a qualified accessibility specialist).

## Inputs

- Target screen, form or component (from source code or [task flow](./task-flow.md)), plus its data dependencies, permissions, side effects (e.g., billing/send), and known failure modes.
- From `.opc/company.md` or pasted facts (if present): brand voice (do / don't), real support channel pointer.
- Ask only if missing (at most three questions): which fields contain sensitive secrets versus safe correctable input, which actions trigger external sends or payments, and what support or idempotent retry path actually exists. Then proceed on stated assumptions.

## Steps

1. **Derive the state list from source code first (when available), then enumerate distinct states in a matrix (suggested design aid; mark genuinely impossible states `N/A` with a reason)**:
   - When the codebase is present, inspect every request's pending, error and timeout branches, every list's empty branch, every permission or plan check, and every external side effect (checking whether it is retry-safe); label code-read findings `code` and unrun transitions `untested`.
   - **Empty states (first run vs no matches)**: separate zero initial records from zero filter/search results.
   - **Loading / pending**: show real status or safe cancel; never freeze without feedback.
   - **Partial success**: report exact counts and failed items so only the failed subset retries safely.
   - **Correctable validation error**: explain specifically what failed and how to fix it in plain language; for field validation errors only, keep inline field copy identical to the top error summary (which receives focus and links to each field). Avoid generic ("An error occurred"), blaming ("You forgot"), jargon or cute copy.
   - **Service / system failure** (distinct from field validation): explain the system cannot complete the request right now without pretending a field label fixes an outage; show safe next actions and real support path (if one exists).
   - **Outcome unknown (timeout / interrupted side effect)**: a locked button does not prove a timed-out charge or external send failed. Display `outcome unknown`, instruct checking the original operation status first, and block blind retry until idempotency or status confirms retrying is safe. If checkout is involved, keep `paid` (processor-confirmed success) separate from `entitled` (live access record in your own system).
   - **No permission / plan limit**: explain why access is blocked without leaking private data, with a clear next step.
2. **Define per-field retention, clearing and lifetime rules (never "keep everything blindly")**:
   - **Keep**: safe, correctable user input (including invalid values so the user can edit rather than retype).
   - **Clear**: secrets (passwords, payment CVVs, API keys) and expired/one-time codes.
   - **Private drafts across session expiry**: specify retention lifetime and restore a private draft only after re-verifying the same account, workspace and current permission so data never leaks into another user's session.
3. **Specify explicit recovery transitions**: for every retry, refresh, back-button and reauthentication path, define `previous state`, `resulting state`, `focus target`, `safe action`, and `test evidence` (or mark `untested`). Never write "try again" or "contact support" unless the action actually works safely.

## Output

```markdown
## UI state matrix (suggested design aid) — <screen or component> (<date>)
- Flow ref: <journey or screen> · Support fallback: <real channel or none>
- Field retention & lifetime policy: Keep <safe correctable fields> · Clear <secrets / expired codes> · Draft restore gate: <recheck same account + workspace + permission; TTL>

### Core states
| State | Trigger | User-facing copy (exact) | Keep / clear rule | Safe user actions |
|---|---|---|---|---|
| Empty (first run) | <0 records> | <clear next step> | n/a | <primary action> |
| Empty (no matches) | <filter = 0> | <why empty> | keep query | <clear filters> |
| Loading / pending | <async wait> | <status> | per field policy | <wait / safe cancel> |
| Partial success | <N ok, M failed> | <counts + failed items> | keep succeeded | <retry failed subset> |
| Validation error | <invalid field> | <summary + identical inline fix> | keep editable values; clear secrets | <jump to field / edit> |
| Service failure | <5xx / outage> | <plain outage note, not field fix> | per field policy | <safe retry / status / support> |
| Outcome unknown (timeout) | <network drop mid-charge/send> | <status unknown; check original record> | lock duplicate submit | <check status; block retry until safe> |
| No permission / limit | <auth / plan gate> | <reason without data leak> | draft gated by account check | <sign in / upgrade / back> |

### Recovery transitions (mark `code` if read in source only, `untested` until verified on a test build)
| Transition | Previous state | Resulting state | Focus target | Safe action / money-fact check (`paid` vs `entitled` if checkout) | Verification (`evidence` / `code` / `untested`) |
|---|---|---|---|---|---|
| Retry / refresh / re-auth | <prior state> | <next state> | <element receiving focus> | <idempotency / same-account check> | <test ref, `code`, or `untested`> |
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-usability-<yyyymmdd>-ui-states-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Correctable validation, service failure, outcome unknown (timeout) and explicit recovery transitions are all separated.
- Field-level keep/clear rules preserve safe editable input (including invalid values), clear secrets/expired codes, and gate private draft restoration on re-verifying the same account, workspace and access.
- Timed-out side effects display `outcome unknown`, check the original operation and block blind retries; checkout flows keep `paid` and `entitled` distinct.
- Error summary and inline copy match strictly for field validation errors, and every unverified recovery transition is marked `untested`.

## Stop and hand off

- Stop for founder approval of error copy, retention/clearing rules and plan/permission gating before engineering changes go live.
- Hand off engineering implementation and idempotency checks to coding / `opc-ops`, first-pass keyboard/focus checks to [accessibility check](./accessibility-check.md), and full conformance audits to a qualified accessibility specialist.

Sources: [GOV.UK Design System: Error message](https://design-system.service.gov.uk/components/error-message/) · [GOV.UK Design System: Error summary](https://design-system.service.gov.uk/components/error-summary/) · [W3C WAI: Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
