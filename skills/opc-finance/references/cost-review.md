# Explain a jump in delivery cost

Use when: a cloud, model or API bill jumps or the founder wants the cost of one successful delivery. Not for: enforcing a spending limit, which goes to `opc-ops`.

## Inputs

- Read the vendor list in `.opc/company.md` or the project. Gather two comparable bills, usage by service and model, effective rates, retry records and completed task counts.
- Ask only if missing. Which billing account and period? Which result counts as delivered? What changed in pricing, traffic or releases?
- If attempts cannot be linked to tasks, leave the retry share unknown. Label any estimates.

## Steps

1. Check whether the increase is still running. If the founder's limit is threatened, flag it before waiting for a final bill.
2. Align currency, time zone, account, duration and billing units. Separate estimated current usage from closed invoices.
3. Split each bill by service, model and unit. Keep input, output, cached input, storage and tool charges on their own lines when billed separately.
4. For each line multiply the billed quantity by its matching rate. Split tiers first. Reconcile credits, discounts, tax, fixed charges and corrections separately.
5. For comparable rates, use the following calculation to explain the change without counting it twice.

   | Part | Calculation |
   |---|---|
   | Rate change | old quantity × (new rate − old rate) |
   | Quantity change | (new quantity − old quantity) × new rate |
   | New or retired line | signed difference in actual line cost |

6. Break quantity into initial attempts and billed retries using task references. Compare tasks started, attempts per task and units per attempt. Retries already in the bill stay inside quantity.
7. Divide in-scope cost, including failed work, by distinct successful deliveries for the same population. With no successes report cost and leave the ratio undefined.
8. Compare changes against release dates and traffic mix. Check whether an expired credit explains the jump with no change in usage.
9. Rank possible changes by evidenced cost reduction, switching cost and risk to delivery quality. State what a small test would have to preserve.

## Output

```markdown
## Cost review <vendor and currency>
- Periods: <baseline and current> · sources: <bills, rates and dates> · limitations: <gaps>

### Line <service, model and unit>
- Baseline: <quantity × rate> · current: <quantity × rate>
- Change: <rate effect + quantity effect or added/retired line> · retry share: <evidence or unknown>
- Other movements: <signed credits, fees, tax and corrections> · unexplained: <invoice less reconstruction>

### Delivery comparison
- Definition: <successful task and deduplication rule> · cost scope: <included and excluded>
- Per success: <total cost ÷ successes in each period> · competing explanation: <evidence>
- Proposal: <change, range and cost to switch> · test: <quality check and owner>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-cost.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Rebuild the invoice difference from the components. Keep any residual visible.
- Check unit scales and whether the provider already included retries, taxes or discounts.
- Fewer deliveries can raise unit cost even with a lower bill. Show both denominators.

## Stop and hand off

- Escalate live overspend to the founder and `opc-ops` with current spend, reporting delay and affected service.
- Give `opc-analytics` the success definition and quality test before a model change. Obtain approval before changing service or committing spend.
- Ask the provider about unmatched charges using redacted references.

Sources: [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/) · [Google Cloud cost breakdown](https://docs.cloud.google.com/billing/docs/how-to/cost-breakdown) · [AWS on retries](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)
