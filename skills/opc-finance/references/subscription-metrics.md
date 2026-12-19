# Explain monthly recurring revenue

Use when: the founder needs a monthly recurring revenue (MRR) bridge or asks why it differs from cash. Not for: recognising revenue in the books, which goes to the accountant.

## Inputs

- Read the plan version and billing source in `.opc/company.md` or the project. Get dated subscription items, status changes, discounts, metric settings and comparable bank receipts.
- Ask only if missing. Whose MRR definition should be reproduced? Which dates and zone? Which currency and conversion policy?
- If the settings cannot be recovered, show a labelled working definition and leave the provider comparison open.

## Steps

1. Freeze the scope, effective dates, account grouping and definition before calculating either endpoint. Record how trials, arrears, discounts, metered charges, tax and cancellations enter or leave.
2. For Stripe's base MRR, check eligible active and past-due subscriptions. Exclude trial periods, free plans, tax and metered items. Verify the discount settings and any separate usage view.
3. Calculate the eligible recurring charge for each item after the chosen discounts. Divide an annual amount by twelve for its monthly value. Keep one-off fees separate.
4. Rebuild opening and closing totals from dated items in each currency. Use the same unit of analysis at both ends.
5. Replay changes in effective time order. Group simultaneous item replacements before labelling an account change.

   | Movement | Account value under the chosen definition |
   |---|---|
   | New or reactivated | zero to positive, separated by earlier history |
   | Expansion or contraction | positive at both points with a change in value |
   | Churn | positive to zero on the effective exit |

6. If history is incomplete, leave first purchase versus reactivation unknown. Do not infer offsetting movements from snapshots alone.
7. Add new, reactivated and expansion values to opening MRR. Subtract contractions and churn. Show any exchange effect separately and compare with the rebuilt close.
8. Compare with the provider report. Check discounts, status and timing. For Stripe, align the UTC dates in prebuilt exports with the account time zone used in charts. Check whether subscribers count from subscription start or first payment and whether recent settings have taken effect.
9. Show `paid` from processor success and `settled` from actual bank deposits on separate lines. Neither substitutes for the monthly value.

## Output

```markdown
## MRR bridge <period and currency>
- Definition: <version, account unit, statuses and effective times> · source: <settings and date>
- Treatment: <discounts, trials, usage, tax and currency> · assumptions: <gaps>
- Item example: <recurring charge, period and monthly equivalent> · excluded: <amount and reason>

### Movements
- Opening: <value> · new: <value> · reactivated: <value> · expansion: <value>
- Contraction: <amount removed> · churn: <amount removed> · other: <unclassified or exchange effect>
- Computed close: <value> · item total: <value> · provider total: <value>
- Remaining difference: <amount and next check> · evidence: <movement records>

### Cash
- paid: <processor successes and dates> · settled: <bank credits and dates> · pending: <what remains>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-mrr.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check an annual payment arriving in a later month and an account dropping only one of several plans.
- A scheduled cancellation has an effective date. A refund alone cannot establish that a subscription ended.
- Mark changed definitions and incomplete history. Never insert a movement just to balance the totals.

## Stop and hand off

- Use [reconciliation](./reconciliation.md) for cash differences. Give formal revenue questions to the accountant.
- Give `opc-analytics` the definition and excluded cases before comparing cohorts. Get approval before any external claim.

Sources: [Stripe Billing analytics](https://docs.stripe.com/billing/subscriptions/analytics) · [Stripe payout reconciliation](https://docs.stripe.com/reports/payout-reconciliation)
