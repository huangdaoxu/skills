# Weekly review

Use when: the founder wants to review the past week and set the next one. Not for: a single choice between options, which is [decide](./decide.md); changing how a metric is defined goes to `opc-analytics`.

## Inputs

- Last week's review: its `Commitments for next week` table and reserve, from `.opc/docs/opc-hq-*-weekly-review.md` or pasted by the founder. With no earlier review, ask the founder to list last week's commitments and mark the list "reconstructed".
- From `.opc/` if present: `tasks.md` (open and due rows), `decisions.md` (`active` entries, limits, `revisit when`), `calendar.md` (items before the next review), `metrics.md`.
- Cash position and safety line from the latest `opc-finance` forecast or the founder; open customer cases from `opc-support` or the founder.
- Ask if missing: hours available next week, and how many go to fixed commitments and to the reserve for support and upkeep; what must not slip. If the reserve stays unknown, show capacity as conditional.

Money facts used here, each on its own evidence: `paid` = the processor reports success; `entitled` = access granted in your own system; `settled` = the money reached the bank; `succeeded` = the customer completed a first real task.

## Steps

1. Commitments kept: take last week's table as written, not rebuilt from memory, so nothing drops quietly. For each, find evidence of the result, not of activity. No evidence: `open`, with its original date kept. If many tasks were finished but no customer-facing result moved, the review's first line says so.
2. Metrics on an unchanged definition: compare this week with last week and with the founder's target only when definition, source and window are the same. If any changed, show both values and mark them not comparable; do not draw a trend across the break. A missing number is "no data", never zero.
3. Exceptions, not totals, each with the fact it rests on and its owner:
   - cash against the founder's safety line, with source and date → `opc-finance` if below;
   - `paid` without `entitled`, or `entitled` without `succeeded` past the promised time → `opc-support`;
   - refunds pending, disputes, payouts not `settled` when expected → `opc-finance`;
   - several accounts failing the same way → `opc-ops`;
   - cancellations with a stated reason → evidence for `opc-product`.
4. Decisions due: for each `active` decision whose limit is spent or whose `revisit when` has happened, ask the founder to continue with a new limit, shrink, stop, or close it as done, and run [decide](./decide.md). A decision whose limit ran out without a new decision stops by default; it is not extended silently.
5. For each deviation that matters to the founder, write two possible causes and the evidence that would tell them apart. Do not pick one without that evidence.
6. Task hygiene in `tasks.md`: propose `verified` for `to-verify` rows whose evidence is now present; for `proposed` or `needs-evidence` rows older than the last review, ask the founder to approve, re-date or stop each (a `stopped` row says why in `next step`).
7. Next week: net capacity (hours − fixed commitments − reserve); the commitments table with an hour estimate per row and one row marked as the main result, with a check date; the sum of estimates within net capacity; what is displaced and the pause list. Unfinished items keep their original dates.

## Output

```markdown
## Weekly review, week of <yyyy-mm-dd>
Conclusion: <one line; if no customer-facing result moved, say that first>

### Commitments from last week
| commitment | due | evidence of result | status: kept / open / dropped by founder |
|---|---|---|---|

### Metrics
| metric | definition version | last week | this week | founder's target | comparable? |
|---|---|---|---|---|---|

### Exceptions
- Cash: <value, source, date> vs safety line <founder's figure> → <owner if below>
- Customers and money: <safe case reference · each fact: evidence or unknown → owner skill>

### Decisions due
| id | limit used | revisit signal seen? | founder's choice |
|---|---|---|---|

### Deviations
| deviation | possible cause A | possible cause B | evidence that separates them |
|---|---|---|---|

### Commitments for next week
- Net capacity: <h> − <fixed h> − <reserve h> = <net h> · sum of estimates: <h>
| commitment | original due | expected evidence | est. hours | main result? |
|---|---|---|---|---|
- Displaced or paused: <items> · Needs the founder: <decisions>

### Proposed record changes (each needs a yes)
- `tasks.md`: <row → status> · `decisions.md`: <entry> · `calendar.md`: <row>
```

Shown in the reply. With consent, save as `.opc/docs/opc-hq-<yyyymmdd>-weekly-review.md` if `.opc/` exists (if the name is taken, add `-2`). Record changes are written only after a yes on each.

## Checks before you present it

- Every commitment from last week appears, with evidence or `open`.
- No comparison across a changed definition; missing data is not shown as zero.
- The sum of next week's estimates does not exceed net capacity.
- Each deviation has a competing explanation, not just the convenient one.
- Each money exception names the fact it rests on and its evidence.

## Stop and hand off

- Continue, shrink, stop or close is the founder's choice; present it and wait.
- Cash below the safety line, refunds, disputes and unsettled payouts: `opc-finance`.
- Access and first-result problems: `opc-support`; shared failures: `opc-ops`; a metric whose definition changed: `opc-analytics`.
- Calendar items that need action before the next review: their `owner skill`.

Sources: [Shape Up: The Betting Table](https://basecamp.com/shapeup/2.2-chapter-08) · [Shape Up: Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03)
