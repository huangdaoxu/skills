# Funnel and retention

Use when: the founder wants to find where users drop off in onboarding or checkout, or understand why cohort retention rose or fell without mistaking unlinked totals or immature windows for real behavior changes. Not for: auditing broken event pipelines first (use [data health](./data-health.md)) or proving whether a single change caused a lift (use [experiment](./experiment.md)).

## Inputs

- From [metric definitions](./metric-definitions.md) and `.opc/metrics.md`, if present: funnel step events, repeatable return event, counting unit (`user_id` or `account_id`), time zone, conversion or retention window, and observation cutoff.
- Ordered unit-level funnel export and cohort table (or raw event export), plus a timeline of releases, pricing edits, outages or channel shifts.
- Ask only if missing, at most three questions: which entry cohort, unit, time zone and observation cutoff apply, what conversion or return window matters, and do you have unit-linked ordered funnel data rather than separate event totals. Then proceed on stated assumptions.

## Steps

1. **Lock cohort parameters and screen telemetry first**: fix the entry cohort definition, counting unit (`user_id` or `account_id`), time zone, half-open observation cutoff `[start, cutoff)`, conversion or return window, and per-step dedup rule. Check [data health](./data-health.md) and release or outage dates before attributing drops to user behavior.
2. **Validate ordered unit-linked funnel data**:
   - Ordered funnel conversion counts ordered prefixes for the same units completing step 1 through step `k` within the conversion window.
   - If you only have independent marginal event totals or an unlinked dashboard screenshot, preserve visible raw counts only. Mark ordered step conversion, total conversion and time-to-convert `unknown`, and request a unit-linked ordered export before diagnosing drop-offs.
   - Exclude and explicitly count still-open entry windows: any unit whose `entry_time + conversion_window > cutoff` cannot be treated as a non-converter and stays out of final conversion denominators.
   - If the entry step has `n = 0`, display `unavailable` for conversion rates; never hard-code `100%`.
3. **Compute cohort retention over equal follow-up horizons**:
   - State the retention method explicitly: `Return On` exact period, `Return On or After`, or custom bracket matching natural cadence.
   - Compare cohorts strictly on equal follow-up horizons, excluding immature periods past `cutoff` and marking empty or immature cells `unavailable`.
   - Older cohorts have more calendar time to return under unbounded `Return On or After`. Either cap every cohort at the same maximum follow-up horizon, or label unbounded results explicitly `as of <cutoff> (unequal follow-up — not comparable across cohorts)`.
   - Show `returning / eligible` counts alongside every retention percentage.
4. **Segment cautiously and rank competing explanations by evidence**: slice by channel, platform or plan only with visible segment denominators (`n`), flagging small segments as directional. After ruling out telemetry or release faults, rank competing explanations (traffic mix shift, UX friction, value gap) by available evidence and pair the top candidate with the cheapest next diagnostic.

## Output

```markdown
## Funnel & retention diagnosis — <journey / cohort window> (<date>)
- Definition ref: <metric version> · Unit: <user_id | account_id> · Window & cutoff: <[start, cutoff) TZ> · Dedup: <rule>
- Input check: <unit-linked ordered export | marginal totals or screenshot only -> ordered rates marked unknown>
- Excluded immature entries: <count with entry + window > cutoff> · Data-health screen: <clean | caveats>

### Ordered funnel (same units in order within window `<W>`; `unavailable` if entry `n = 0`)
| Step | Event | Units completing prefix (`n`) | Step conversion (`n_i / n_{i-1}`) | Cumulative conversion (`n_i / n_1`) | Median time to step |
|---|---|---|---|---|---|
| 1 | <entry event> | <n_1> | `unavailable` if `n_1=0`, else 100% | `unavailable` if `n_1=0`, else 100% | — |
| 2 | <next event> | <n_2 or unknown> | <n_2 / n_1 (%) or unknown> | <n_2 / n_1 (%) or unknown> | <duration or unknown> |

### Cohort retention (method: <Return On / fixed bracket / capped Return On or After>; equal horizon or cutoff-labeled)
| Entry cohort | Eligible (`n`) | Period 1 (`ret / elig`, %) | Period 2 (`ret / elig`, %) | Period 3 (`ret / elig`, %) | Notes (releases / channel shifts) |
|---|---|---|---|---|---|
| <period> | <n> | <r/n (%) or unavailable> | <r/n (%) or unavailable> | <r/n (%) or unavailable> | <context> |

### Evidence-ranked explanations & next diagnostic
1. <Leading explanation> — Evidence: <data pointer> — Next check: <cheapest diagnostic + owner skill>
2. <Competing explanation to rule out> — Missing evidence: <what would confirm or refute>
```

With founder approval of the redacted diagnosis and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-funnel-retention-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Entry cohort, unit, time zone, half-open cutoff, conversion window and dedup rule are fixed; still-open entry windows are excluded and counted for both funnel and retention.
- Marginal event totals or screenshots are never used to compute ordered funnel conversion or latency (marked `unknown` with an export request).
- Empty or immature cells display `unavailable`, retention shows `returning / eligible` counts, and cohorts compare over equal follow-up horizons (or label unbounded results `as of <cutoff>`).
- Telemetry and releases are checked first, and competing explanations are ranked by evidence.

## Stop and hand off

- Stop before claiming an observational funnel or retention change proves causation.
- Hand off suspected tracking gaps to [data health](./data-health.md), onboarding or UI drop-offs to `opc-usability`, weak repeat value to `opc-product`, acquisition-mix shifts to `opc-growth`, and causal validation to [experiment](./experiment.md).

Sources: [Amplitude: Interpret funnel analysis](https://amplitude.com/docs/analytics/charts/funnel-analysis/funnel-analysis-interpret) · [Amplitude: Interpret retention analysis](https://amplitude.com/docs/analytics/charts/retention-analysis/retention-analysis-interpret)
