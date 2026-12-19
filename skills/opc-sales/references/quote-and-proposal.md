# Quote and proposal

Use when: a specific prospect asks for a formal price quote or short written proposal before buying. Not for: designing the company's standard pricing tiers or unit economics, which belong to `opc-finance`.

## Inputs

- From the pricing pointer in `.opc/company.md`, if present, or from the founder or `opc-finance`: approved price list (version, tiers, currency, billing periods, tax-inclusive vs tax-exclusive rule), invoicing/receipt method, refund/cancellation policy version, and payment methods (Stripe, MoR, bank transfer, Alipay/WeChat Pay). Leave unknown commercial fields blank.
- From the prospect interaction: requested seats/usage/items, billing period, one-off setup/onboarding items, and desired start date.
- Ask only if missing (at most three questions): which approved price list/items, currency and tax treatment (inclusive vs exclusive) apply, what expiration date and start conditions you want, and whether any discount or non-standard term was requested. Then proceed on stated assumptions.

## Steps

1. Match every requested item to the approved price list and keep recurring items separate from one-off items (setup, migration, training), showing due-now versus renewal amounts by period cleanly.
2. Check every deviation from the approved list (discount, extended payment term, custom cap, free months, non-standard currency or invoicing). Tag each explicitly as `EXCEPTION` for founder approval; never silently bake in unapproved discounts.
3. **Apply tax treatment and invoicing method accurately without double-taxing**:
   - Carry the approved price list's exact tax rule (`tax-inclusive` or `tax-exclusive`) into every subtotal and total — never state "taxes excluded" if list prices are tax-inclusive, and never add tax twice.
   - Separate invoicing/receipt method (Stripe invoice, MoR receipt, VAT fapiao type) from tax treatment; mark any unknown tax or invoice detail `pending processor / opc-finance / accountant confirmation` and never send a quote with an unresolved total.
   - State explicit scope exclusions (out-of-scope custom work, customer-supplied third-party API keys).
4. Assign a unique quote ID, revision (`current` vs `superseded`, e.g., `QT-<ref>-001-v1`) and clear expiration date.
5. Pair the quote table with a concise 1-page proposal (suggested layout) tying line items to the prospect's verified problem, deliverables, timeline, and exact terms/refund policy version.
6. **State acceptance terms and exact billing-provider effects explicitly**:
   - Specify exact terms version, start conditions, and what accepting the quote triggers. On Stripe (if issued in Stripe Quotes): accepting a quote without recurring prices creates a `draft` invoice; with recurring prices, a subscription whose first invoice is a `draft` (or a subscription schedule if the start date is in the future). Stripe quotes cannot create Stripe contract objects; whether an accepted quote binds either side is a question for `opc-legal`.
   - If the buyer sends an MSA, PO or redlines, hold finalization and hand off to `opc-legal` (and qualified counsel).
7. **Track internal workflow separately from billing-tool states (if you issue the quote in a billing tool)**:
   - Record approved version, provider status (if applicable: `draft`, `open` = finalized, `accepted`, `canceled` where expiry becomes `canceled`; `n/a` for PDF/bank-transfer quotes), `sent_at`, delivery evidence, and expiry/cancellation reason separately; never equate `open` with `sent` or `accepted` with `paid`.
   - Before proposing any new invoice or subscription after acceptance, verify existing provider billing references created by the quote to prevent duplicate billing. Require separate founder approval for every provider action.

## Output

```markdown
## Quote & proposal — <QT-id-v1> (<date>)
- Customer ref (pseudonymous): <id> · Price list version: <ref or blank> · Revision status: <current | supersedes QT-id>
- Provider status (if issued in a billing tool): <draft | open (finalized) | accepted | canceled | n/a> · Sent at & delivery evidence: <not sent | timestamp + ref>
- Valid until: <expiry date> (if canceled/expired, reason: <reason>) · Currency: <currency>
- Tax treatment (per approved list): <tax-inclusive | tax-exclusive | pending finance/accountant — do not send unresolved>
- Invoicing / receipt method & payment terms: <method + due timing, or pending finance>
- Acceptance effect & terms version: <what acceptance creates in billing provider + exact standard terms & refund policy version + start conditions>

### Line items
| Type | Item | Qty / unit | Unit price | Tax basis | Subtotal | List match or EXCEPTION |
|---|---|---|---|---|---|---|
| recurring | <plan> | <qty / period> | <price> | <incl / excl / pending> | <amount> | approved list |
| one-off | <onboarding> | <qty> | <price> | <incl / excl / pending> | <amount> | approved list / EXCEPTION |

- Due now: <amount + tax basis> · Renewal amount & period: <amount / period + tax basis> · Existing provider billing ref (check before invoicing): <none | ref>

### Proposal summary (suggested 1-page layout)
- Verified problem, deliverables & support scope: <exact items> · Excluded scope: <boundaries>
- Founder approvals required before finalizing/sending: <exceptions + provider action approval>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-quote-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Every unit price and tax basis (`tax-inclusive` vs `tax-exclusive`) matches the approved price list or is flagged `EXCEPTION` / `pending confirmation`; no double-taxing or unresolved total is marked ready to send.
- Due-now vs renewal totals, invoicing method, terms version, start conditions and exact billing-provider acceptance effect are all explicit.
- Provider status (`open` = finalized, expiry = `canceled`) is tracked separately from `sent_at`/delivery evidence, and existing billing refs are checked to prevent duplicate invoices.
- No personal contact details, invented ROI/case claims, or unverified legal/tax conclusions appear.

## Stop and hand off

- Stop for separate founder approval before finalizing, sending, canceling, or creating/converting any billing-provider quote, invoice or subscription.
- When the buyer accepts, move to [deal handoff](./deal-handoff.md) to verify acceptance, existing billing references, payment, settlement and entitlement separately.
- Hand off to `opc-finance` for price-list updates, tax/fapiao verification or reconciliation, and to `opc-legal` (and qualified counsel) for MSA, PO or redline requests.

Sources: [Stripe: How quotes work](https://docs.stripe.com/quotes)
