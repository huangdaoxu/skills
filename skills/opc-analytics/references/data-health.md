# Data health

Use when: the founder sees a sudden metric spike or drop, suspects duplicate or missing events, or notices analytics disagreeing with database or billing records. Not for: diagnosing product behavior when numbers are verified clean (use [funnel and retention](./funnel-and-retention.md)) or fixing accounting entries (use `opc-finance`).

## Inputs

- Suspect metric(s) or chart, half-open reporting window `[start, end)` and time zone, plus recent deploys, SDK updates, consent-banner changes or checkout edits.
- Access to, or exported distinct-key lists from, analytics events, application database (`users` / `entitlements`), and payment processor or finance records (`opc-finance`).
- Ask only if missing, at most three questions: which metric and `[start, end)` window look wrong, what changed in code or traffic around that window, and can you export distinct business keys (`user_id`, `payment_id`, `entitlement_id`) from the authoritative system for the same window. Then proceed on stated assumptions.

## Steps

1. **Quarantine first**: mark any suspect metric `under investigation` so no product, marketing or pricing decision relies on it until the check finishes.
2. **Check ingestion continuity using both `event_time` and `received_at`**: plot daily volume by `event_time` and compare arrival lag (`received_at - event_time`) against deploy timestamps (`opc-ops`). Spot zero-count gaps, release step-changes, ad-blocker or consent drops, and late-arriving offline batches.
3. **Check duplicates by distinct business keys across retries and UTC midnight**:
   - Note that vendor transport deduplication rules are vendor-specific — for example, PostHog eventually deduplicates on matching `uuid`, `event`, `distinct_id` and the same UTC date of `timestamp` — and cannot be assumed globally or across midnight retries.
   - Audit distinct business keys (`payment_id`, `order_id`, `entitlement_id`, `task_id`) for duplicate emissions from double-fired client hooks, page refreshes, webhook retries, or delayed retries crossing UTC midnight.
4. **Check identity stitching and unit collisions**: verify anonymous-to-authenticated linking (`$identify` or alias rules) neither splits one user into two nor merges shared-device users into one. Confirm `account_id` (workspace) is not conflated with individual seats.
5. **Filter non-customer traffic**: check whether founder or internal accounts, staging environments, uptime probes or bots leaked into production metrics.
6. **Reconcile distinct keys against each fact's own source of truth**:
   - Convert one agreed half-open window `[start, end)` into each system's source timestamp so time-zone drift does not create fake gaps.
   - Reconcile each fact strictly against its own system: `paid` to processor live succeeded payments (`payment_id`, `amount_minor`, `currency`), `settled` to payout and bank records (`opc-finance`), `entitled` to live database entitlement rows, and `succeeded` to backend task-completion records.
   - Never trust matching totals alone, because equal totals can hide one duplicate plus one missing record. Compare distinct key sets and report matched keys, only-in-analytics keys, and only-in-source keys; when records disagree, preserve both with dates and sources rather than overwriting truth.
7. **Apply a decision-based pause rule and carry status forward**: mark each metric/version and affected window `healthy`, `caveated` (usable with stated gap), or `paused` whenever unresolved key-level discrepancies could reverse a decision. Every `caveated` or `paused` audit finding carries forward into [weekly metrics](./weekly-metrics.md) for all affected windows, including prior-week comparisons, until a dated retest confirms resolution.

## Output

```markdown
## Data-health audit — <scope / [start, end) TZ> (<date>)
- Trigger: <anomaly or routine check> · Releases checked: <deploy IDs / dates> · Overall verdict: <healthy | caveated | paused>

### Key-level reconciliation (one agreed `[start, end)` window converted to each source's timestamps)
| Fact & metric/ver | Key | Analytics distinct keys (`n`) | Source distinct keys (`n`) | Matched | Only in analytics | Only in source | Status (`healthy` / `caveated` / `paused`) |
|---|---|---|---|---|---|---|---|
| Signups (`v1`) | `user_id` | <n> | DB `<n>` | <n> | <n> | <n> | <status> |
| `paid` (`v1`) | `payment_id` + currency | <n> | Processor succeeded `<n>` | <n> | <n> | <n> | <status> |
| `entitled` (`v1`) | `entitlement_id` | <n> | App DB `<n>` | <n> | <n> | <n> | <status> |

### Defect log & retest gate (no PII or raw secrets; carries forward to `weekly-metrics` until dated retest passes)
| # | Check area (`event_time/received_at` / `key dedup` / `identity` / `bot` / `reconciliation`) | Evidence (redacted) | Affected metric/ver & window | Concrete fix & retest evidence needed to clear | Owner |
|---|---|---|---|---|---|
| 1 | <area> | <query / key mismatch> | <metric/ver · [start, end)> | <fix + dated key-level retest> | <`opc-ops` / engineering> |
```

With founder approval of the redacted audit and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-data-health-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Reconciliation compares distinct business keys (matched, only-in-analytics, only-in-source) over one agreed half-open window converted to each source's timestamps — never totals alone.
- Both `event_time` and `received_at` are inspected, PostHog's same-UTC-day UUID rule is labeled vendor-specific, and cross-midnight retries are checked.
- Each money or delivery fact reconciles to its own authoritative system, disagreements preserve both numbers with sources, and any metric/version whose gap could reverse a decision is marked `paused` with affected windows carried forward until a dated retest passes.
- No customer personal data or raw credentials appear in the audit.

## Stop and hand off

- Stop for founder approval before deleting historical events, mutating production tracking code, or updating `.opc/metrics.md`.
- Hand off instrumentation or deploy bugs to `opc-ops`, billing or `settled` discrepancies to `opc-finance`, and audit status or verified clean datasets to [weekly metrics](./weekly-metrics.md) or [funnel and retention](./funnel-and-retention.md).

Sources: [PostHog: Events](https://posthog.com/docs/data/events)
