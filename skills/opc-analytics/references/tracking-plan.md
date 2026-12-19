# Tracking plan

Use when: the founder wants to design or clean up the smallest event tracking schema that answers where users come from, whether they complete core tasks repeatedly, whether they pay, and whether they return. Not for: defining KPI calculation formulas (use [metric definitions](./metric-definitions.md)) or auditing broken numbers (use [data health](./data-health.md)).

## Inputs

- From `.opc/company.md` or `opc-product` / `opc-usability`, if present: product one-liner, repeatable core user task, emitting sources (`web`, `app`, `backend`), payment processor and target market (`cn`, `global`, `both`).
- Existing analytics tool, if any, and current event list.
- Ask only if missing, at most three questions: what repeatable user action proves real value, how does your payment processor confirm instant versus delayed payments, and which platforms emit events today. Then proceed on stated assumptions.

## Steps

1. **Start from decisions and define a common event envelope (suggested scoping practice)**: cover acquisition, signup, repeatable core task, checkout and payment, entitlement, and repeat return. Require every event to carry a shared envelope: `event_name` in `object_action` snake_case, a UUID `event_id`, `distinct_id` plus `account_id` if B2B, ISO 8601 `event_time` when the action occurred, server `received_at`, `source` as `web`, `app` or `backend`, and `environment` as `prod` or `staging`.
2. **Keep all five money facts separate from UI proxies and raw webhook receipts**:
   - `intent`: buyer explicitly stated they want to buy, recorded in sales or order evidence. Keep `checkout_started` separate as a checkout-funnel proxy, never `intent`.
   - `paid`: on Stripe Checkout, emit `paid` only when the Checkout Session's `payment_status` is `paid`, or on `checkout.session.async_payment_succeeded`. Treat `unpaid` as not yet paid, `checkout.session.async_payment_failed` as failed, and `no_payment_required` as non-payment setup or $0 cycle start. For other processors, require verified live payment success rather than a raw webhook receipt. Keep `payment_id`, minor-unit `amount_minor` and ISO `currency` separate from `order_id` and order counts.
   - `settled`: cash reached the bank, tracked in payout and bank records via `opc-finance` rather than product analytics.
   - `entitled`: backend emits only when an actual live access, plan or license record is committed in your own database, never on a checkout redirect or receipt.
   - `succeeded`: user completed a real core task, not merely backend output delivery. Emit a repeatable completion event (`core_task_completed` with `task_id`) so first success and repeat retention can be derived by unit and window, or define a separate explicit return event.
3. **Plan identity stitching and business keys**: document how anonymous pre-signup IDs link to `user_id` (and `account_id` for B2B workspaces) on signup or login. Include stable business keys (`user_id`, `payment_id`, `entitlement_id`, `task_id`) on key events instead of relying only on a vendor's transport deduplication window.
4. **Enforce data minimization and privacy boundaries**: list forbidden properties explicitly — passwords, tokens, payment PAN/CVV, ID numbers, raw prompt bodies and unconsented personal data. Route consent banners, cookies and regional privacy requirements to `opc-legal` before enabling client tracking.
5. **Specify staging verification tests before shipping**: coordinate with `opc-ops` to verify common envelope fields, identity stitching, duplicate suppression on refresh, delayed payment success on `checkout.session.async_payment_succeeded`, delayed payment failure on `checkout.session.async_payment_failed` without emitting `paid` or `entitled`, and idempotent webhook retries.

## Output

```markdown
## Minimal tracking plan — <product> (v1, <date>)
- Analytics tool & sources: <tool; web / app / backend> · Identity stitching: <anonymous_id -> user_id (+ account_id)>
- Common envelope (all events): `event_name` (string), `event_id` (uuid), `distinct_id` (string), `event_time` (ISO-8601), `received_at` (ISO-8601), `source` (enum), `environment` (enum)
- Privacy & consent check: <pending `opc-legal` | confirmed> · Forbidden fields: <PII, secrets, raw prompts>

| Loop stage / fact | Event name | Source | Exact verified trigger | Typed business keys & properties | Staging tests (incl. delayed/retry) |
|---|---|---|---|---|---|
| Acquisition | `landing_viewed` | web | Page rendered | `utm_source` (str), `referrer` (str) | <pending> |
| Signup | `account_created` | backend | User row committed | `user_id` (str), `signup_method` (str) | <pending> |
| Checkout proxy (not `intent`) | `checkout_started` | web | Checkout session created | `checkout_session_id` (str), `plan_id` (str) | <pending> |
| Money (`paid`) | `payment_succeeded` | backend | `payment_status=paid` or `async_payment_succeeded` | `payment_id` (str), `order_id` (str), `amount_minor` (int), `currency` (str) | <delayed ok/fail + retry pending> |
| Money (`entitled`) | `entitlement_granted` | backend | Live access record committed in DB | `entitlement_id` (str), `plan_id` (str), `account_id` (str) | <idempotent retry pending> |
| Value (`succeeded` + return) | `core_task_completed` | backend | User finishes real task (repeatable) | `task_id` (str), `user_id` (str), `task_type` (str) | <first + repeat test pending> |

- Tracked outside event stream: `intent` (explicit buyer commitment in sales/order log) · `settled` (payout + bank line in `opc-finance`).
```

With founder approval of the redacted plan and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-tracking-plan.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Common envelope (`event_id`, `distinct_id`, `event_time`, `received_at`, `source`, `environment`) and typed business keys are defined on every event.
- All five money facts (`intent`, `paid`, `settled`, `entitled`, `succeeded`) are explicitly separated; `checkout_started` is not `intent`, `unpaid` and `async_payment_failed` never emit `paid`, and backend delivery is not `succeeded`.
- `payment_id`, minor-unit `amount_minor` and `currency` stay separate from `order_id` and order counts; delayed payment outcomes and webhook retries are in staging verification.
- Core task completion is repeatable (or paired with an explicit return trigger) so retention is measurable, and PII/consent rules route to `opc-legal`.

## Stop and hand off

- Stop for founder approval before changing production tracking code or enabling third-party analytics SDKs.
- Hand off consent/privacy review to `opc-legal`, instrumentation deploy and staging tests to `opc-ops`, KPI formulas to [metric definitions](./metric-definitions.md), and `settled` reconciliation to `opc-finance`.

Sources: [Amplitude: Create a tracking plan](https://amplitude.com/docs/data/create-tracking-plan) · [PostHog: Events](https://posthog.com/docs/data/events) · [Stripe: Fulfill orders](https://docs.stripe.com/checkout/fulfillment)
