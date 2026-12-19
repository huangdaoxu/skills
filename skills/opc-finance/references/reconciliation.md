# Match orders, processor payouts and bank deposits

Use when: a payment, refund or payout does not match what arrived at the bank. Not for: restoring a customer's access, which goes to `opc-support`.

## Inputs

- Read pointers to orders, processor activity, payout reports and bank credits in `.opc/company.md` or request redacted summaries. Include open items from the preceding period.
- Ask only if missing. Which entity, merchant and currency? What cutoff and time zone? How does the provider group automatic or manual payouts?
- If one side is missing, reconcile the sides available and name the missing export. Never infer a deposit from a payout notification.

## Steps

1. Separate live records by entity, merchant, channel and currency. Record the export interval, date field and total for each source.
2. Normalise amounts to each currency's smallest unit. Mark inflows positive and deductions negative. Remove only proven duplicate export rows.
3. Match each order and refund to its processor transaction by reference. Preserve multiple attempts and partial refunds. Link later refunds to the original order and their actual deduction period.
4. Mark `paid` when the processor reports success. If delivery is in question, check `entitled` against the actual grant and flag any gap now.
5. Choose the matching report in [mainland payments](./cn-payments.md) or [overseas payments](./global-payments.md). For WeChat Pay, link transaction bills to account movements. For Paddle, total movements in the balance currency. For Stripe, check the automatic payout breakdown. For manual payouts, use the Balance report and each payout's ID.
6. Build each batch from signed movements in the payout currency. Include charges, fees, refunds, disputes, reserves, releases and adjustments only where shown. Never deduct fees again from a net line.
7. Compare the sum with the provider payout. If there is no batch mapping, show the balance roll-forward and leave individual allocations unconfirmed.
8. Match the payout reference to actual bank credits. Mark `settled` only when money reaches the bank. Document conversion, splits or bank fees from their own records.
9. Classify unmatched items as not yet due, in transit, returned, missing evidence or unexplained. Keep the expected date and a follow-up owner for each.
10. Show the sum of absolute unexplained amounts per currency alongside the signed net. Opposite differences can hide missing transactions.

## Output

```markdown
## Reconciliation <entity, merchant, currency>
- Period: <cutoff and zone> · mode: <payout type> · sources: <date fields, totals and pointers>
- Coverage: <gaps or assumptions> · duplicate rows removed: <references and reason>

### Order <alias>
- Attempts: <processor references> · paid: <status and evidence> · entitled: <if checked>
- Refunds: <references, prior amounts and deduction dates>

### Payout <reference or unallocated>
- Expected: <signed components and sum> · reported: <payout amount> · difference: <reported − expected>
- Bank: <matched references, actual date and amount> · settled: <evidence or pending>
- Bank difference: <actual − comparable expected deposit or unknown> · conversion: <rate and source>
- Exception: <classification and evidence> · next check: <owner and date>
- Unexplained totals: <net and absolute by currency, without counting the same gap twice>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-reconciliation.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Test a same-amount pair with different references and a refund from an earlier period.
- Each provider movement appears once. Recheck pending funds and balances carried over at the cutoff.
- No invented adjustment, assumed exchange rate or unrelated credit closes a gap.

## Stop and hand off

- The founder or provider must confirm ambiguous matches. Never initiate a transfer, correction or refund.
- Give `opc-support` a paid order with missing delivery or a possible duplicate charge immediately.
- Give the accountant unresolved amounts, dates and evidence in the [month-end handoff](./month-end-handoff.md).

Sources: [Stripe payout reconciliation](https://docs.stripe.com/reports/payout-reconciliation) · [Stripe balance report](https://docs.stripe.com/reports/balance) · [WeChat Pay bill reconciliation](https://pay.wechatpay.cn/doc/v3/merchant/4054257699)
