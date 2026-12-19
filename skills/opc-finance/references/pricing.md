# Choose a pricing unit and package

Use when: the founder needs a price list or wants to know whether heavy use makes a plan too costly. Not for: a quote to one buyer, which goes to `opc-sales`.

## Inputs

- Follow the pricing pointer in `.opc/company.md` to the current price list, or find it in the project. Collect plan limits, buyer choices, usage by account and dated rates for models, APIs and delivery.
- Ask only if missing. Which outcome does the buyer value? Which usage can they predict and verify? What cost or bill limit matters?
- Without real usage, label the examples hypothetical. Leave unsupported prices and target margins blank.

## Steps

1. Describe the buyer's alternative and its observed cost. Separate a stated budget from an accepted offer.
2. Compare a flat fee, a seat and a measured unit against the same task. Drop units the buyer cannot check or the product cannot count reliably.
3. Pick a candidate to compare with the current offer. Give each plan a buyer, billing period, included usage, entitlement and what happens at the limit.
4. Select light, typical and heavy accounts from the same period. Keep a free user who consumes costly resources in the sample if relevant.
5. Replay the bills at each limit and just below and above it. Show whether a tier changes the price of all units or only the extra ones.
6. Rebuild delivery cost from provider quantities and rates. Price model input, output, tools and paid retries separately. Count a supplier charge only once.
7. Subtract direct variable costs and processing fees from the plan charge after discounts, excluding pass-through taxes. List omitted costs. This is an internal contribution estimate.
8. Find where heavy use erases that contribution. If there is no enforceable cap, show the open exposure and a proposed limit for review.
9. State which observed buyer choice or cost would reverse the recommendation. If neither is available, suggest a price test before publication.

## Output

```markdown
## Pricing proposal <version>
- Buyer: <segment and outcome> · alternative: <price, source and date>
- Decision: <candidate and reason> · rejected units: <why> · assumptions: <missing evidence>

### Plan <name>
- For: <buyer> · price: <amount, currency, period and tax display>
- Unit: <count and reset rule> · included: <allowance and rights> · excess: <rate or stop>
- Downgrade or cancellation: <when rights and billing change>

### Account <usage band or boundary>
- Usage: <quantities and sources> · bill: <line calculation>
- Cost: <provider units × rates plus fees> · omitted: <items>
- Contribution: <amount and currency> · loss begins at: <usage or unknown>
- Next test: <evidence that would change the proposal> · decision needed: <limit or price>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-pricing.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- A buyer can tell which plan fits and reproduce the bill in the same currency and period.
- Check an expensive failed task with no customer charge and a repeated usage event.
- Keep forecast demand separate from observed use. Do not label contribution as profit.

## Stop and hand off

- The founder approves prices, discounts and limits. For existing accounts, [preview a price change](./price-change.md) first.
- Ask the maintainer to verify metering and `opc-ops` to check any promised hard cap.
- Give `opc-sales` only the approved list and `opc-analytics` the definition of a successful delivery.

Sources: [Stripe pricing models](https://docs.stripe.com/products-prices/pricing-models) · [Stripe Atlas SaaS pricing](https://stripe.com/au/guides/atlas/saas-pricing) · [FinOps Foundation unit economics](https://www.finops.org/framework/capabilities/unit-economics/)
