# Is there a funding gap before the next milestone?

Use when: the founder wants to compare self-funding, a smaller plan and seeking capital. Not for: offering securities, valuing a deal or interpreting terms, which need qualified advisers.

## Inputs

- Read the cash forecast, founder capacity and prior decisions from the project or `.opc/company.md` and `.opc/decisions.md`. Collect milestone costs and evidence of customer demand.
- Ask only if missing. What result needs funding and by when? What cash floor matters? What time and control can the founder give up?
- If dates or balances are missing, show the calculation and evidence gaps. Leave the funding amount open.

## Steps

1. Define one verifiable milestone and the evidence that would justify the next investment. Separate work needed to get there from optional expansion.
2. Use the [cash forecast](./cash-forecast.md) through the milestone. Include committed costs, realistic receipt dates and time taken away from selling or building.
3. Compare continuing as planned, shrinking or delaying the work and seeking outside funds. State what each option can deliver and when.
4. For each path subtract the lowest projected available balance before new financing from the founder's safety line. If that gives a negative gap, record zero. Keep currencies separate.
5. Show when cash first falls short. An assumed funding date after that point leaves an earlier gap. Test slower receipts and a later close.
6. Connect each proposed use of funds to a milestone cost and date. Keep investor interest out of confirmed cash until funds arrive.
7. Compare founder time, repayment commitments or possible dilution under stated assumptions. Ask the founder which trade-offs would stop the effort.
8. Index each proposed claim against a dated source, calculation and permission to disclose. Use redacted summaries and leave restricted originals in place.
9. Present a decision to explore, defer or stay self-funded with a review trigger. Identify the missing evidence that could change it.

## Output

```markdown
## Funding decision <milestone>
- Observable result: <target and evidence> · needed by: <date> · cash floor: <amount and currency>
- Limits: <founder time, control and acceptable commitments> · assumptions: <uncertain dates and costs>

### Path <self-fund / reduce scope / external funds>
- Deliverable: <what remains and when> · use of money: <cost and date>
- Lowest balance: <amount and date> · first shortfall: <date> · gap: <range by scenario>
- Timing risk: <gap before possible funding> · trade-off: <time, control or repayment>

### Disclosure index
- Claim: <statement> · evidence: <pointer, calculation and version> · missing: <unverified part>
- Audience: <role> · disclosure permission: <scope or pending> · reviewer: <professional needed>
- Proposed decision: <path and reason> · reconsider when: <evidence or date>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-funding.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check whether a narrower milestone removes the need for outside cash.
- The low point includes costs before funds arrive. Do not add a cost already in the forecast a second time.
- Every claim has dated evidence or a clear assumption. No customer list or private document appears in the index.

## Stop and hand off

- Do not approach anyone or open a data room. The founder decides whether to pursue funding and approves each recipient and version.
- Counsel and financial professionals review terms, disclosures, tax and control effects before any commitment.
- Give `opc-hq` the time limit, stop condition and next review. Let the founder record the decision.

Sources: [Y Combinator guide to raising a seed round](https://www.ycombinator.com/blog/how-to-raise-a-seed-round/) · [Australian Government cash flow guide](https://business.gov.au/finance/cash-flow/set-up-a-cash-flow-statement)
