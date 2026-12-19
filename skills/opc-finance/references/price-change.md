# Preview a price change for existing customers

Use when: changing a plan, billing unit, discount or renewal price could affect an existing subscription. Not for: choosing the base price, which starts with [pricing](./pricing.md).

## Inputs

- Read the current and proposed price versions, accepted terms, subscription items, billing anchor, credits, unpaid invoices and access rules. Use the pricing pointer in `.opc/company.md` if present.
- Ask only if missing. Who should move? When should the change take effect? What would cause the founder to pause it?
- If a commitment or effective date is uncertain, mark that group on hold and model options only.

## Steps

1. Divide accounts by billing channel, accepted terms and renewal date. Flag prepaid annual plans, trials, discounts, arrears and pending cancellations.
   Mark store-billed groups “store rules apply”. Check [App Store and Google Play price changes](./global-payments.md) by territory before modelling options. Include what happens at renewal if required consent is missing.
2. Compare leaving the current terms in place, switching on renewal and offering an opt-in change. Identify the first affected bill for each option.
3. Build an unchanged bill for a representative account in each group. Use the original quantity, currency and remaining credit.
4. Preview the proposed bill at the same effective time using read-only provider data. Label a manual estimate if a preview is unavailable.
5. Show the old unused amount, new partial period, discount, tax, credits and amount due now. Show the next full bill separately.
6. Check the provider's handling of an unpaid prior invoice and any negative adjustment. A credit on a preview cannot prove money was returned.
7. Compare the access effective time with both bills. Look for a lost seat quantity, two active prices, zero usage or a repeated meter event.
8. Propose the notice, observation window, pause condition and remedy for already issued bills. Hold unresolved commitments for review.
9. After an approved change, compare the first actual bills and rights with their previews. Investigate discrepancies before expanding.
10. Compare cancellations, refunds, complaints, conversion and delivery costs with the same group before the change. Flag changes in season or channel.

## Output

```markdown
## Migration preview <old version to new version>
- Objective: <what should improve> · window: <baseline and follow-up> · pause if: <founder's rule>

### Group <channel and terms>
- Scope: <accounts and exceptions> · evidence: <terms version and source>
- Option: <keep / renewal / opt in> · effective: <time and zone> · notice: <review needed>
- Unchanged bill: <items, quantity and amount> · preview source: <provider or estimate>
- Due now: <calculation and currency> · next bill: <date and calculation>
- Access: <before and after> · open risks: <credits, arrears or missing data>
- Remedy: <how to stop further changes and address issued bills>
- Actual: <bill and rights evidence or pending> · difference: <amount and reason>
- Observed effects: <comparable figures and limits> · decision: <continue, narrow or pause>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-price-change.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Recalculate one change mid-period and one at renewal. Label assumptions in each.
- A positive preview is separate from a processor-confirmed charge. A page rollback cannot undo an invoice.
- Explain any mismatch between affected accounts and the total assigned to groups.

## Stop and hand off

- The founder must approve the exact version, group, time and notice. Credits, refunds and account changes need separate approval.
- Send notice or contract questions to `opc-legal` and counsel. Send incorrect invoice examples to the maintainer.
- Give `opc-support` the approved customer impact and `opc-analytics` the comparison window.

Sources: [Stripe prorations](https://docs.stripe.com/billing/subscriptions/prorations) · [Stripe subscription price changes](https://docs.stripe.com/billing/subscriptions/change-price) · [Stripe billing analytics](https://docs.stripe.com/billing/subscriptions/analytics)
