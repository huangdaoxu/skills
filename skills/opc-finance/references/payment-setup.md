# Choose a way to get paid

Use when: a founder needs a payment route, a replacement provider or proof that a checkout can deliver and pay out. Not for: integrating code, which goes to the maintainer.

## Inputs

- Read the entity, markets, product, tools and price list in `.opc/company.md` or the project. Gather the checkout surface, recurring terms, expected order sizes and payout currency.
- Ask only if missing. Who will sell and where? What will buyers purchase and how? Where must the money arrive?
- Without confirmed eligibility, compare candidates conditionally. Never recommend a change of entity as a shortcut.

## Steps

1. Draw the route from buyer to named seller, payment provider, payout account and delivered access. Include any app store or reseller controlling the transaction.
2. For mainland China check [merchant eligibility and bills](./cn-payments.md) and [invoicing questions](./cn-entity-and-tax.md). For other markets check [provider routes](./global-payments.md) and [entity and tax questions](./global-entity-and-tax.md).
3. Check seller location, buyer location, product, channel, settlement account and recurring-payment support. Mark each required capability confirmed, blocked or unknown with a dated source.
   For a mainland seller considering overseas checkout, verify the seller and customer lists in [provider routes](./global-payments.md) first. Exclude blocked routes from the fee comparison. Keep unconfirmed routes conditional.
4. Compare who appears on the receipt, handles indirect tax, resolves disputes, returns money and exports the records. Ask an adviser about any uncovered sales.
5. Replay the same typical order, small order and refund using each candidate's current terms. Show fees, currency conversion, holds and timing separately. Leave a missing rate blank.
6. Draft a test for a normal purchase, delayed success, duplicate notification, failure, cancellation and refund. Expect one grant per successful purchase. Keep test evidence separate from live evidence.
7. Track each fact from its own record.

   | Fact | Evidence |
   |---|---|
   | `intent` | buyer says they want it |
   | `paid` | processor confirms a successful payment |
   | `settled` | matching funds reach the bank |
   | `entitled` | access or delivery is granted |
   | `succeeded` | the customer finishes a first real task |

8. Identify the report linking the first live charge to its net payout. If migrating, inventory renewals, access, refunds and exports before proposing a cutover.
9. Present the viable routes, unresolved blockers and the smallest verification step that would change the decision.

## Output

```markdown
## Payment route <market and checkout>
- Buyer: <market and method> · seller: <entity and location> · product: <category and billing cycle>

### Candidate <provider and product>
- Eligibility: <confirmed, blocked or open by condition> · evidence: <official page and date>
- Responsibility: <seller, invoices, taxes, support, refunds and disputes>
- Example: <gross less deductions, currency and assumptions> · payout: <account type, holds and expected date>
- Records: <order, transaction, payout and bank matching keys>
- Test: <case, expected result, environment and evidence or unrun>
- Facts: <intent, paid, settled, entitled and succeeded with separate evidence>
- Blocker: <missing confirmation> · next decision: <option and verification step>
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-payments.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check a buyer country the provider supports where the seller may still be ineligible.
- A sandbox success leaves live approval, bank arrival and real customer success unverified.
- Compare like currencies and scenarios. No route is labelled universally preferable.

## Stop and hand off

- The founder approves provider applications, terms, migration and any live transaction separately. Never move money here.
- Give the maintainer the test cases and `opc-ops` the release criteria. Give `opc-support` a missing delivery.
- Refer tax scope and seller obligations to the qualified adviser and `opc-legal` before launch.

Sources: [Stripe direct and managed payments](https://docs.stripe.com/payments/managed-payments) · [Stripe fulfilment](https://docs.stripe.com/checkout/fulfillment) · [WeChat Pay bill reconciliation](https://pay.wechatpay.cn/doc/v3/merchant/4054257699)
