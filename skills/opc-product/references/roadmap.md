# Roadmap: now, next, later

Use when: the founder wants to see what is being built now, what comes next and what waits, or a new request arrives and something has to give. Not for: a single do / don't / stop choice, which is `opc-hq`; release dates and gates are `opc-ops`.

## Inputs

- Capacity from `.opc/company.md` (hours per week) or the founder, and the time already taken by support, maintenance and selling.
- `active` decisions with their limits, PRDs in progress, evidence tables, the latest [feedback digest](./feedback-digest.md).
- Dated commitments to customers (contracts, pilots), with pointers.
- Ask if missing: the planning period (start and end dates) and the hours per week left for product work in it; any promised dates; the one bet the founder is pursuing now.

## Steps

1. Capacity for the period: product hours per week (after support, maintenance and selling, using the founder's figures) × weeks in the period = hours available. Capacity, appetites and commitments are all in hours for this period.
2. Committed work first, ordered by due date, each with the contract or message as its source. Work due inside the period goes in Now. Work due later is reserved under "committed later" with the hours it will need and the period it must start in. If committed work does not fit, show the shortfall; the founder decides what to renegotiate or drop.
3. Now: work in progress and committed work due in the period, each with its appetite in hours. Their total stays within hours available; show the free balance.
4. A new request enters Now either by using the free balance (show what remains after it) or by naming what it displaces. Otherwise it goes to Next.
5. Next: candidates, each with a problem statement, its evidence pointer and strength, a rough appetite, and what doing it would push out. No dates.
6. Later: ideas with thin evidence, kept short. Remove items that have sat unchanged for several reviews; important ideas come back with new evidence.
7. Each item names the problem it addresses (intent), not a solution, plus its evidence pointer.
8. At each weekly review or cycle end, move items between columns, drop stale ones, and log every change with its reason.
9. A version for outside the company is a separate draft: Now and Next as problems only, no dates for Next, no customer names or contract pointers. The founder approves it before it is shared.

## Output

```markdown
## Roadmap · <yyyy-mm-dd>
- Period: <start → end> · Capacity: <h per week> × <weeks> = <h available>
- Committed in period: <h> · Other Now: <h> · Free balance: <h> · Current bet: <…>

### Now (total ≤ hours available)
| problem (intent) | evidence | appetite (h) | committed to a customer? (pointer, due) | displaces, or "uses free balance" |
|---|---|---|---|---|

### Committed later (reserved)
| commitment (pointer) | due | hours needed | must start in period |
|---|---|---|---|

### Next (no dates)
| problem | evidence (pointer, strength) | rough appetite (h) | would push out | what would move it to Now |
|---|---|---|---|---|

### Later
| idea | why it waits |
|---|---|

### Changes since last version
| item | from → to | reason | date |
|---|---|---|---|

### External draft (for approval; no names, pointers or Next dates)
- Now: <problems> · Next: <problems>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-roadmap.md` if `.opc/` exists.

## Checks before you present it

- Capacity, appetites and commitments use hours for the same period; Now fits the hours available.
- Committed work is scheduled by due date, and any shortfall is shown, not hidden.
- Every item states a problem and points to evidence.
- Each addition to Now uses the free balance or names what it displaced.
- No date appears for anything in Next or Later; the external draft carries no customer names or contract pointers.

## Stop and hand off

- Publishing a roadmap or telling a customer an item is planned is a commitment: the founder approves the exact wording.
- Capacity or the current bet changes: `opc-hq` weekly review or decide.
- Items that are bugs or reliability work: whoever maintains the code, with release gates in `opc-ops`.

Sources: [GOV.UK Service Manual: developing a roadmap](https://www.gov.uk/service-manual/agile-delivery/developing-a-roadmap) · [Shape Up: Bets, Not Backlogs](https://basecamp.com/shapeup/2.1-chapter-07) · [GOV.UK Service Manual: deciding on priorities](https://www.gov.uk/service-manual/agile-delivery/deciding-on-priorities)
