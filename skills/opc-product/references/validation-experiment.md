# Validation experiment

Use when: before building, the founder wants to test the riskiest assumption with real behaviour: doing the job by hand, showing a sample, a paid pilot or a pre-sale. Not for: an A/B test in a live product with traffic, which is `opc-analytics`; setting the price list is `opc-finance`.

## Inputs

- The assumptions behind the idea, from an opportunity note or evidence table if one exists.
- The founder's limit for this test (hours, money, end date), from `opc-hq` or the founder.
- Who can be reached and through which channel; the market.
- Ask if missing: which assumption, if wrong, ends the idea; what behaviour would change the founder's mind; the limit.

Money facts used here, each on its own evidence: `intent` = the person said or signed that they want it (a signed pilot or a reservation is `intent`); `paid` = the processor reports success; `settled` = the money reached the bank; `entitled` = what they bought was delivered or access was granted; `succeeded` = they completed a first real task with it. A payment is not success, and a signature is not a payment.

## Steps

1. List assumptions under four headings: they have the problem and want it solved; they will pay enough; it can be delivered; they can be reached. Pick the one that matters most and has the least evidence.
2. Write the prediction as behaviour: "If <assumption> holds, <who> will <observable action> within <window>." Count only actions: a payment or deposit, a signed pilot, data handed over, repeated use, an introduction to a colleague. Praise and sign-ups to a list are interest, not validation.
3. Choose the cheapest test that can tell true from false, and write down what it cannot show:
   - by hand (concierge): deliver the result manually for a few customers; shows what they need and use; says nothing about scale;
   - sample: a realistic output or clickable mock plus a request for a commitment; shows appeal; weak on payment;
   - paid pilot: a time-boxed, scoped engagement for one customer; shows willingness to pay in business sales;
   - pre-sale: orders or deposits before the product exists; shows willingness to pay; needs a refund path and a delivery commitment.
4. Before starting, fix with the founder, in writing, a measure that fits the assumption:
   - demand: of the qualified people actually offered the stated terms, how many commit at those terms;
   - payment: how many reach `paid` at the stated price, not `intent`;
   - delivery: time or cost per accepted result, against the founder's ceiling;
   - reach: replies per contact, by channel.
   Also fix the threshold and its direction, how many must actually be offered for the test to count, the window, the stop condition and the spending limit. These do not change after results start coming in.
5. Before any money is taken: `opc-finance` checks that the company can collect it in that market (entity, merchant account, invoices) and `opc-legal` checks the offer terms (refund, delivery date). If either skill is not installed, the founder confirms these with the payment provider and a professional.
6. The founder runs the test from your drafts (messages, offer page, pilot terms). Record every person planned, every person actually offered, every response, and silence.
7. At the end of the window, compare behaviour with the threshold. If fewer were offered than planned, or the window was cut short, the result is inconclusive, not a failure. Continue, re-test with a changed design, or stop. Extending the window or lowering the bar is a new decision, recorded as one.
8. Report possible recruitment bias by source: friends, followers and existing fans may overstate demand.
9. For each order, track the money facts separately until it is delivered or refunded as the offer said. A refund is proposed for the founder's approval and counts only with a receipt. Delivery problems go to `opc-support`, amounts and settlement to `opc-finance`; without them, the founder checks the processor record and the bank.

## Output

```markdown
## Validation card: <assumption> · <yyyy-mm-dd>
- Prediction: If <…>, <who> will <action> within <window>
- Test: <by hand, sample, paid pilot or pre-sale> · Cannot show: <…>
- Set before start (founder): measure <…> · continue if <direction, threshold> by <date> · valid only if ≥ <n> offered · stop if <…> · limit <h, amount currency>
- Recruited from: <source → planned / offered>

| person (pseudonymous) | source | offered (terms) | action taken | date | evidence pointer |
|---|---|---|---|---|---|

- Result: <n> of <offered> (planned <N>) · vs threshold: <met / not met / inconclusive>
- Decision (founder): <continue / re-test / stop>, <date>
- Possible bias: <source → share of results>

### Orders (each cell: evidence, or "unknown")
| safe order id | amount (currency) | intent | paid | settled | entitled | succeeded | promised by | refund: proposed / approved / receipt |
|---|---|---|---|---|---|---|---|---|

- Assumption list updated: <…>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-validation-<slug>.md` if `.opc/` exists.

## Checks before you present it

- The measure, threshold, minimum offered and window were written before the first result.
- Only actions are counted; interest is reported separately.
- A shortfall in offers is reported as inconclusive, not as failure.
- Each money fact has its own evidence or says unknown; no `intent` is counted as `paid`, and no `paid` as `succeeded`.
- Any money taken has a delivery or refund path, checked before the offer went out.

## Stop and hand off

- Contacting people, publishing an offer page, taking payment and refunding are the founder's actions.
- Pre-sale or pilot terms (refunds, delivery promises): `opc-legal`; payment setup and price: `opc-finance`; a named prospect's pilot: `opc-sales`.
- Build or stop after the result: `opc-hq` records the decision and its limit.

Sources: [GOV.UK Service Manual: how the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works) · [Paul Graham: Do Things that Don't Scale](https://www.paulgraham.com/ds.html) · [Stripe Atlas: your first 10 customers](https://stripe.com/guides/atlas/starting-sales)
