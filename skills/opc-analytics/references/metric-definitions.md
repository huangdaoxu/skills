# Metric definitions

Use when: the founder wants to choose which core numbers to watch or write unambiguous, versioned contracts for core decision metrics so weekly snapshots, funnels and reviews count the same thing. Not for: choosing raw events to instrument (use [tracking plan](./tracking-plan.md)) or logging this week's numbers (use [weekly metrics](./weekly-metrics.md)).

## Inputs

- From `.opc/metrics.md` or [tracking plan](./tracking-plan.md), if present: existing approved definition index, event schema, product stage and sources of truth.
- Ask only if missing, at most three questions: which user actions signal real value, what counting unit matches how customers use and pay (user or workspace), and what time zone and week boundary close reporting intervals. Then proceed on stated assumptions.

## Steps

1. **Choose which numbers to watch first (suggested practice)**:
   - Pick the value moment: list 2–4 candidate events showing the user got what they came for.
   - In one complete cohort, compare next-period retention of users who performed each candidate event against those who did not; note this shows correlation, not causal proof.
   - Pick the candidate that separates retained from non-retained users most clearly and that the founder can move within weeks, then pair it with paid and retained metrics. Mark the choice a hypothesis to revisit after a complete cohort.
2. **Write a complete versioned contract for each chosen metric (suggested structure)**:
   - Name, version (`v1`, `v2`, …) and the decision it informs.
   - Counting unit and measure type: use unique `user_id`, `account_id`, `order_id`, `payment_id` or `task_id` consistently across numerator and denominator. Separate order or payment counts from monetary amounts by single ISO currency, stating minor or major units and gross or net of refunds.
   - Source of truth, exact trigger and money fact: name the authoritative table or event. Keep the five money facts distinct: `intent` is stated buyer interest, `paid` is processor-confirmed live success, `settled` is bank receipt, `entitled` is active access in your own database, and `succeeded` is first real task completion.
   - Half-open interval `[start, end)` in a stated time zone plus distinct-key deduplication so boundary-second events are never double-counted or dropped.
   - Explicit exclusions: internal or founder accounts, staging traffic, bots, immature cohorts past the observation cutoff, and refunded or canceled records if net.
3. **Add boundary examples (suggested clarity check)**: write one concrete counted scenario and one concrete not-counted scenario to surface edge ambiguity before querying.
4. **Link immutable contracts into `.opc/metrics.md`**: never edit an active definition in place. Save each version as its own immutable contract file and propose updating the approved definition index in `.opc/metrics.md` so every emitted weekly row matches one approved name, version and contract. Increment the version and break trend lines whenever trigger, unit, window or exclusions change.

## Output

```markdown
## Metric selection & definition contract — <product> (<date>)
- Value-moment hypothesis (revisit after one complete cohort): <chosen candidate vs alternatives checked; correlation only>
- Reporting time zone: <UTC or founder TZ> · Half-open interval: `[start, end)`
- Versioning rule: immutable file per version; definition changes increment version and break trend deltas in `.opc/metrics.md`.

### Metric contract: <Metric name> (`v1`)
- Business question: <decision informed>
- Measure type & unit: <distinct count | ratio | amount in single ISO currency, gross/net>
- Formula: `<numerator>` / `<denominator>` (or distinct count / sum)
- Source of truth & trigger: <system + table/event> · Money fact: <intent | paid | settled | entitled | succeeded | n/a>
- Interval `[start, end)` & deduplication: <half-open boundary; distinct business key>
- Exclusions: <internal accounts, staging, bots, immature cohorts>
- Counted example: <scenario counted> · Not-counted example: <scenario excluded>
- Effective date & owner: <YYYY-MM-DD · founder / `opc-analytics`>

### Proposed `.opc/metrics.md` definition index row
| Metric | Active version | Effective date | Unit / currency | Money fact | Change reason | Immutable contract pointer |
|---|---|---|---|---|---|---|
| <name> | `v1` | <YYYY-MM-DD> | <unit or currency> | <fact or n/a> | Initial definition | `.opc/docs/opc-analytics-<yyyymmdd>-metric-<slug>.md` |
```

With founder approval of the redacted contract and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-metric-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Core value metric selection checks next-period retention across candidate events in one complete cohort, notes correlation rather than causation, and sets a revisit point.
- Numerator and denominator share the same unit, time zone and half-open `[start, end)` interval; counts stay separate from amounts by ISO currency.
- Every contract specifies exclusions, one counted example, one not-counted example, its exact money fact if applicable, and an immutable `.opc/metrics.md` index pointer.
- Any change to an existing metric increments its version rather than overwriting history.

## Stop and hand off

- Stop for founder approval before adopting a metric contract or updating the approved definition index in `.opc/metrics.md`.
- Hand off missing raw events to [tracking plan](./tracking-plan.md), `settled` or accounting definitions to `opc-finance`, and weekly logging to [weekly metrics](./weekly-metrics.md).

Sources: [Amplitude: Create a tracking plan](https://amplitude.com/docs/data/create-tracking-plan)
