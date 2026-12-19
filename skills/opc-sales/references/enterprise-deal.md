# Enterprise deal

Use when: a B2B prospect involves separate users, technical reviewers, budget holders or formal procurement (security questionnaires, legal review, POs) and the founder must qualify whether the deal is worth solo capacity. Not for: self-serve buyers or simple single-decision-maker pilots (use [paid pilot](./paid-pilot.md)).

## Inputs

- Meeting notes, prospect emails, RFP/security requirements, and known stakeholders (keep raw documents and personal contact details in the founder's own workspace).
- From `.opc/company.md` or pasted facts (if present): weekly founder capacity, remaining pre-sales hour cap, product limits, entity/jurisdiction, and pricing pointer (follow pointer or ask if missing).
- Ask only if missing (at most three questions): who feels the pain versus who can actually sign the budget, what procurement steps and timeline the buyer requires, and what pre-sales hour cap and stop date fit your capacity. Then proceed on stated assumptions.

## Steps

1. **Qualify with a solo-sized MEDDPPICC check** — mark every unknown explicitly as `unknown` (never assume):
   - **Pain & Metrics**: what measurable cost or risk exists today, and what happens if they do nothing?
   - **Economic Buyer (EB)**: who has final spending authority? An internal fan is a coach, not a champion or EB, until tested (e.g., they introduce you to the EB or share the real evaluation process).
   - **Decision Criteria & Process**: what technical, security and commercial checks must pass, in what sequence, and by when?
   - **Paper Process**: MSA, DPA, security review, vendor onboarding, PO, and exact signatory.
   - **Competition**: rival vendors and the status quo / internal build option.
2. **Gate solo founder time strictly before any POC or long form**: require all of the following before starting a POC (never let a named reviewer alone unlock unbounded work):
   - Named buyer reviewer and a real route to purchase (identified EB path + paper process).
   - Agreed test scenarios and objective pass/fail thresholds (scenario count agreed by participants — no arbitrary cap).
   - Written buyer post-pass action and target decision date, plus hard POC end date and failure/data-exit path.
   - Explicit estimate of both parties' costs and hours compared directly against the founder's remaining hour cap.
   - **Hard stop rule**: record a deal stop date; pause, rescope or disqualify if projected hours exceed remaining founder cap or the stop date passes without the agreed buyer action.
3. **Build a reverse procurement workback**: list every buyer step (security questionnaire, quote, legal redline, vendor registration, PO, signature), owner on both sides, original document pointer (outside `.opc/`), and blocker. Advance stage only on verified buyer actions.
4. **Close or exit cleanly**:
   - On win: separate `acceptance`, payment terms, `paid`, `settled`, `entitled` and `succeeded` via [deal handoff](./deal-handoff.md); pass billing schedule to `opc-finance` and adoption milestones to `opc-support`.
   - On loss or stall past the stop date: stop chasing, record a redacted reason category (keep verbatim buyer words in private CRM), total pre-sales hours spent, and exact reopen trigger, then route product gaps to `opc-product`.

## Output

```markdown
## Enterprise opportunity (redacted) — <account ID> (<date>)
- Pain & quantified impact: <verified facts | unknown> · Private deal folder pointer: <CRM/drive ref>
- Stakeholders (roles only): User <role> · Champion <role + how tested> · Economic Buyer <role + met? y/n> · Blocker <role | unknown>
- Decision criteria & alternatives: <list + status quo> · Route to purchase (EB + paper process): <verified | unknown>
- Capacity gate: Founder cap `<hours>` · Spent `<hours>` · Projected remaining `<hours>` · Hard stop date `<YYYY-MM-DD>`
- Current stage & verified buyer action: <stage + evidence>

### POC gate & plan (only if all gate items met and projected hours <= remaining cap)
- Named reviewer role & agreed scenarios + pass/fail thresholds: <participant-agreed checks>
- Both parties' estimated hours & costs: <founder hours/cost · buyer hours/cost>
- Hard end date, failure/data-exit path & buyer post-pass action/date: <exact terms>

### Procurement workback
| Step | Private artifact pointer | Buyer owner | Founder / advisor owner | Target date | Status & blocker |
|---|---|---|---|---|---|
| Security review | <pointer> | <role> | founder / `opc-ops` | <date> | <status> |
| Legal / MSA / DPA | <pointer> | <role> | `opc-legal` / counsel | <date> | <status> |
| Quote / PO / Sign | <pointer> | <role> | founder / `opc-finance` | <date> | <status> |

### Win / loss & revisit record (redacted)
- Outcome: <open | won | lost | paused> · Redacted reason category: <category> · Reopen trigger: <condition>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-enterprise-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Every unknown stakeholder, cost or procurement step is marked `unknown` rather than filled by guesswork.
- POC gate verifies reviewer, agreed test thresholds, buyer post-pass action/date, end/failure path, both parties' hours/costs vs remaining founder cap, and a real route to purchase.
- Hard stop date and capacity comparison are recorded; unsigned verbal interest is never counted as revenue.
- No personal names, raw documents or verbatim private quotes are written into `.opc/`.

## Stop and hand off

- Stop for founder approval before accepting POC scope, custom pricing, payment terms, or signing any document; pause/rescope if projected hours exceed remaining cap or stop date passes.
- Hand off security questionnaires and system-control evidence to `opc-ops` (never answer "yes" without verified evidence).
- Hand off MSA, DPA, indemnity, IP or SLA redlines to `opc-legal` and qualified legal counsel.
- Hand off accepted terms to [deal handoff](./deal-handoff.md), `opc-support` (adoption milestones), and `opc-finance` (invoicing and payment terms).

Sources: [GitLab: MEDDPPICC](https://handbook.gitlab.com/handbook/sales/meddppicc/) · [GitLab: Customer Success Plan](https://handbook.gitlab.com/handbook/solutions-architects/processes/customer-success-plan/)
