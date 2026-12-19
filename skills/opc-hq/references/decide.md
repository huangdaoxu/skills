# Decide: do, don't or stop

Use when: the founder must choose whether to start, keep going with, or stop something: a custom job, a feature, a product line, a channel, a vendor. Not for: whether a problem is worth solving, which needs evidence from `opc-product`; a price is `opc-finance`; a technical choice is `opc-ops`.

## Inputs

- The question in the founder's words, and the options already on the table.
- From `.opc/` if present: `company.md` (capacity: hours per week, monthly budget), `decisions.md` (earlier entries on the same subject), `tasks.md` (work it would displace).
- Evidence other skills produced: interview evidence, cash forecast, pipeline, cost review.
- Ask if missing: what result would make this worth it; the most time and money the founder will put in; by when the decision is needed.

## Steps

1. Write the question as a choice with a baseline: what happens if nothing is done. "Don't" and "stop" are always options.
2. For each option, fill the same columns: how hard it is to undo and what undoing costs; cash in and out with dates; founder hours; what new information it buys. Date cash in when it is expected to be `settled` (the money reached the bank), not when a customer states `intent` (says they want it).
3. Look for one piece of evidence against the option the founder favours. Hours and money already spent are not evidence: compare only future cost with future value.
4. Ask the founder for the limit: hours and money they are willing to spend before deciding again, and a date. The limit comes from the founder, never from a template. Then set the stop rule: when the limit is reached without the result, the work stops unless a new decision extends it.
5. Write `revisit when` as something observable: a signal that would change the decision ("a second customer asks for the same feature"; "payouts fail again") or a date.
6. Hard-to-undo options (signing a long contract, quitting a job, dropping a paying customer, deleting data): name the cost of undoing them on their own line and get an explicit yes on that line.
7. The founder chooses. Record what the choice displaces, so the next weekly review can see it.
8. Draft the log entry and propose it. If it changes an earlier decision, it `supersedes` that entry and the old one becomes `superseded`; show both changes together. To close a decision whose result was reached or whose stop is complete, propose a new entry with status `done`, the evidence in `why`, and `supersedes` set to the closed `id`. Propose the revisit date as a `review` row for `.opc/calendar.md`.

## Output

```markdown
## Decision memo: <question>
- Baseline (do nothing): <what happens>

| option | undo: how and at what cost | cash in / out (when) | founder hours | what we learn |
|---|---|---|---|---|

- Evidence for: <pointer> · Evidence against: <pointer>
- Limit (founder): <hours> h and <amount currency> until <date>
- Stop rule: limit reached without <result> → stop unless a new decision extends it
- Revisit when: <signal or date>
- Displaces: <work that gets less time>
- Founder's choice: <option>, <date>

### Log entry for `.opc/decisions.md`
| id | date | decision | options considered | why | limit (time/money) | revisit when | status | supersedes |
|---|---|---|---|---|---|---|---|---|
| D-<n> | <date> | <Do / Don't / Stop …> | <incl. do nothing> | <evidence pointers> | <h, amount, date> | <signal or date> | <active, or done for a closing entry> | <id or —> |
```

Shown in the reply. With consent, save the memo as `.opc/docs/opc-hq-<yyyymmdd>-decision-<slug>.md` if `.opc/` exists (if the name is taken, add `-2`). Append the log entry, and change an old entry's status, only after the founder says yes.

## Checks before you present it

- Doing nothing is one of the options.
- The limit and date are the founder's; none is filled in by default.
- At least one piece of counter-evidence was looked for, and the result is stated.
- `revisit when` can be observed by someone else.
- Nothing is recorded as decided before the founder decides.

## Stop and hand off

- The choice is the founder's. Present the memo and stop.
- Evidence about the problem or demand is missing: `opc-product` before deciding.
- Cash impact is uncertain or large against the monthly budget: `opc-finance` for a forecast.
- The option involves signing or ending a contract: `opc-legal` for the documents.

Sources: [Shape Up: The Betting Table](https://basecamp.com/shapeup/2.2-chapter-08) · [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
