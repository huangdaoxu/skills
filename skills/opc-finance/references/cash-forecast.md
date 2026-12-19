# Forecast cash by payment date

Use when: the founder asks how long cash lasts, whether a purchase fits or when a shortfall could occur. Not for: explaining a missing transfer, which starts with [reconciliation](./reconciliation.md).

## Inputs

- Use the bank and vendor pointers in `.opc/company.md` or authorised summaries. Read available balances, holds, payout schedules, invoices, committed costs and agreed payment dates.
- Ask only if missing. What cash is available at the cutoff? What horizon matters? What minimum balance must the founder protect in each currency?
- Without an opening balance show movements only. Without a safety line show the low point and leave the breach date unknown.

## Steps

1. Start each account at the same cutoff. Exclude restricted funds once, checking whether the bank already deducted them from available cash.
2. Separate `paid`, when the processor reports success, from `settled`, when the money reached the bank. A pending payout enters the forecast only on an estimated arrival date.
3. Put each future receipt on its expected bank date. Keep signed amounts, estimates and uncommitted leads distinct. Exclude leads from the base case.
4. Put each outgoing on its expected payment date. Include renewals, refunds and adviser-confirmed obligations. Mark which the founder could defer.
5. Pair transfers between owned accounts. Show any time in transit without counting the transfer as new company income.
6. Run the balance in date order. Closing available cash equals opening cash plus inflows less outflows. Carry it into the next date.
7. If timing within a day matters, test debits before uncertain credits. Look for a dip between weekly or monthly totals.
8. Repeat with a delayed receipt or increased cost using a documented range. For a purchase decision, run both with and without the purchase.
9. Report the first closing balance below the safety line, the shortfall then and the lowest point. Say when no breach appears within the horizon.
10. At the next review replace forecasts with actual bank movements, explain the largest miss and extend the horizon.

## Output

```markdown
## Cash forecast <entity, currency and cutoff>
- Horizon: <through date> · opening available: <bank evidence> · restricted: <amount excluded>
- Safety line: <founder amount or unknown> · assumptions: <dates, ranges and source>

### Scenario <name and changed input>

| Date | Opening | Committed inflows | Estimated inflows | Required outflows | Deferrable outflows | Closing | Source |
|---|---:|---:|---:|---:|---:|---:|---|
| <bank date> | <available> | <amount> | <included estimate> | <amount> | <if paid> | <opening + inflows − outflows> | <pointer> |
| <next date> | <prior close> | <amount> | <included estimate> | <amount> | <if paid> | <new close> | <pointer> |

- First below line: <date or none in window> · gap then: <amount> · lowest: <amount and date>
- Decision: <expense or collection to revisit and by when>
- Next review: <date> · last forecast error: <actual minus forecast and reason>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-cash.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- No receipt appears both in opening cash and in a future payout.
- Check whether a late payout or restricted currency would break an apparently safe plan.
- Use a range when dates are uncertain. Avoid projecting an exact runway beyond available evidence.

## Stop and hand off

- Flag the earliest threatened payment to the founder now. Do not move funds or reschedule a commitment.
- Ask the accountant about uncertain obligations. Show their possible cash effect separately until confirmed.
- Give `opc-hq` the decision date and spending limit. For a persistent funding gap, prepare [fundraising readiness](./fundraising-readiness.md).

Sources: [Australian Government cash flow guide](https://business.gov.au/finance/cash-flow/set-up-a-cash-flow-statement) · [Stripe payout reconciliation](https://docs.stripe.com/reports/payout-reconciliation)
