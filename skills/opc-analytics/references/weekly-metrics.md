# Weekly metrics

Use when: the founder wants a concise weekly metrics snapshot logged cleanly into `.opc/metrics.md` on approved, linked metric definitions so week-over-week trends stay trustworthy. Not for: authoring a new metric contract (use [metric definitions](./metric-definitions.md)) or deep-diving a drop-off (use [funnel and retention](./funnel-and-retention.md)).

## Inputs

- From `.opc/metrics.md`, if present: the single top schema header, the approved definition index, and prior dated weekly blocks.
- Latest dated [data health](./data-health.md) audit records in `.opc/docs/`, or the founder's latest health status per metric/version and affected window (including the prior week) when standalone.
- Verified counts and currency amounts for the latest complete half-open reporting week `[start, end)` in the agreed time zone from authoritative sources, plus releases, outages or campaigns during the window.
- Ask only if missing, at most three questions: which complete `[start, end)` week and time zone apply, have any definitions or audit statuses changed since last week (including prior-week caveats or pauses), and where do the raw counts and amounts come from. Then proceed on stated assumptions.

## Steps

1. **Follow the canonical `.opc/metrics.md` layout and check schema compatibility**:
   - Line 1 of `.opc/metrics.md` must be the single version marker `<!-- opc:v1 updated: YYYY-MM-DD -->` with no comments or text above it. If an existing file has a different version marker, read only and tell the founder; never rewrite it.
   - Below the top header sits one approved definition index (`Metric`, `Active version`, `Effective date`, `Unit / currency`, `Money fact`, `Change reason`, `Immutable contract pointer`), followed by chronological dated weekly blocks. On later weeks, update the line-1 header date once and append only the new dated block.
   - Require one matching approved metric name, version and contract in the index for every emitted weekly row; omit unapproved metrics rather than adding ad-hoc rows. When standalone or on a first week, place the approved definition index above the inline snapshot and set `Prior week = n/a` and `Delta = —`.
2. **Carry forward audit health status across both current and prior weeks**:
   - Check dated [data health](./data-health.md) audits or founder status for every metric/version and affected window, including the prior week — even if an audit is still awaiting approval to update `.opc/metrics.md`.
   - Preserve `caveated` notes and withhold `paused` values from normal comparisons (`—` in `Delta` and flagged `paused`) until a dated retest confirms the defect is resolved.
3. **Verify half-open window, complete cohorts, separate currency rows and both denominators**:
   - Confirm `[start, end)` is closed in the agreed time zone and exclude immature retention cohorts, reporting the excluded count.
   - Separate order or payment counts from monetary amounts by ISO currency (never attach a currency to an order count), keeping exact money facts (`intent`, `paid`, `settled`, `entitled`, `succeeded`) and authoritative source pointers explicit.
   - Show both `This week (val, n)` and `Prior week (val, n)`. Suppress `Delta` (`—`) whenever it is the first week, either week is `paused` or missing, the definition version changed (`v1 -> v2`), or denominators or sources are not comparable.
4. **Handle same-week corrections transparently**: when correcting an already-logged week, append a dated correction note (`Correction to <week> on <YYYY-MM-DD>: <reason; old vs new>`) rather than silently editing past numbers.
5. **Propose, then write**: show the exact proposed diff (line-1 date update plus appended dated block, and any approved index update) and get explicit approval. Re-read `.opc/metrics.md` immediately before writing; if it changed since first read, show the new diff and ask for approval again.

## Output

For a new `.opc/metrics.md`, create the top marker, approved definition index and first dated block below. On subsequent weeks, update the line-1 header date once and append only the dated `## Weekly snapshot` block:

```markdown
<!-- opc:v1 updated: YYYY-MM-DD -->
# Metrics

## Approved definition index
| Metric | Active version | Effective date | Unit / currency | Money fact | Change reason | Immutable contract pointer |
|---|---|---|---|---|---|---|
| New signups | `v1` | <YYYY-MM-DD> | distinct `user_id` | n/a | Initial | `.opc/docs/opc-analytics-<yyyymmdd>-metric-signups.md` |
| Activated | `v1` | <YYYY-MM-DD> | distinct `user_id` | `succeeded` | Initial | `.opc/docs/opc-analytics-<yyyymmdd>-metric-activated.md` |
| Paid orders | `v1` | <YYYY-MM-DD> | distinct `order_id` (count) | `paid` | Initial | `.opc/docs/opc-analytics-<yyyymmdd>-metric-paid-orders.md` |
| Paid volume (USD) | `v1` | <YYYY-MM-DD> | `USD` (gross/net) | `paid` | Initial | `.opc/docs/opc-analytics-<yyyymmdd>-metric-paid-usd.md` |
| Retention | `v1` | <YYYY-MM-DD> | distinct `user_id` | n/a | Initial | `.opc/docs/opc-analytics-<yyyymmdd>-metric-retention.md` |

## Weekly snapshot — [<YYYY-MM-DD 00:00>, <YYYY-MM-DD 00:00>) (<time zone>)
- Context (releases / incidents / campaigns): <pointer or none> · Audits checked (incl. prior week): <audit refs or none> · Definition changes: <none | list>

| Metric (ver) | Unit / currency & fact | This week (`val`, `n`) | Prior week (`val`, `n`) | Delta (`—` if paused / new / changed) | Source pointer | Health (`ok` / `caveated` / `paused`) |
|---|---|---|---|---|---|---|
| New signups (`v1`) | `user_id` | <val> (`n=`) | <val> (`n=`) | <delta or —> | <DB / analytics> | <status> |
| Activated (`v1`) | `succeeded` / `user_id` | <%> (`r/n`) | <%> (`r/n`) | <delta or —> | <backend event> | <status> |
| Paid orders (`v1`) | `paid` / `order_id` count | <count> (`n=`) | <count> (`n=`) | <delta or —> | <processor> | <status> |
| Paid volume (USD) (`v1`) | `paid` / `USD` | <USD amount> (`n=` payments) | <USD amount> (`n=`) | <delta or —> | <processor / `opc-finance`> | <status> |
| Retention (`v1`) | `user_id` (equal horizon) | <%> (`r/n`; `<m>` immature excl.) | <%> (`r/n`) | <delta or —> | <analytics> | <status> |

- Summary & follow-up: <signal vs noise; 1–3 routed questions; any same-week correction note>
```

Propose updating `.opc/metrics.md` only if `.opc/` exists and the founder approves the exact diff; re-read before writing and re-preview if changed. Without consent or `.opc/`, return the index and snapshot inline.

## Checks before you present it

- Line 1 is strictly `<!-- opc:v1 updated: YYYY-MM-DD -->` with no text above it; every emitted row matches one approved metric name, version and contract in the index, and unapproved metrics are omitted.
- Latest dated data-health audits for both current and prior weeks were checked; caveats stay visible and `paused` metrics stay withheld from comparisons until dated retest evidence exists.
- Counts are separated from amounts by ISO currency, both weeks show denominators, and unsupported deltas are suppressed (`—`).
- `.opc/metrics.md` is never written before founder approval and a pre-write re-read.

## Stop and hand off

- Stop for founder approval before writing to `.opc/metrics.md` or sharing metric summaries externally.
- Hand off suspect anomalies to [data health](./data-health.md), drop-offs to [funnel and retention](./funnel-and-retention.md), `settled` or billing reconciliation to `opc-finance`, and executive review items to `opc-hq`.

Sources: [Amplitude: Interpret retention analysis](https://amplitude.com/docs/analytics/charts/retention-analysis/retention-analysis-interpret)
