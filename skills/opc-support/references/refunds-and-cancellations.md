# Refunds and cancellations

Use when: a customer wants to stop renewal, recover money, report a duplicate charge or resolve a missing delivery. Not for: reconciling the bank or deciding accounting entries, which goes to `opc-finance` and the accountant.

## Inputs

- Read the request, receipt issuer, policy accepted at purchase, renewal cutoff and case history. Find billing and access records through `.opc/company.md` or the project.
- Ask only if missing. What should stop or be returned? Which order or subscription? What authority has been verified?
- Keep the original request time even if facts are missing. Flag an approaching renewal now.

## Steps

1. Identify who controls the charge and who controls renewal from the receipt and subscription record. Treat renewal, access and money as separate decisions.

   | Billing route | Where to check before drafting |
   |---|---|
   | App Store or Google Play purchase | use that store's instructions for the buyer or authorised developer. Confirm which actions also change access |
   | Merchant of record | check the reseller's order, refund rules and support route. Confirm what it will do and what the founder must do |
   | Direct charge | use the original merchant account and processor record, even if the customer now pays another way |
   | Unknown | request a redacted receipt through a private channel. Do not promise a change |

   Continue a time-sensitive stop-renewal request independently of any refund dispute.
2. Verify who may act for the billing account. Keep all account details private until then.
   If the receipt names a store or merchant of record as seller, check its refund rule and current refund or dispute status first. Record its decision or draft directions to its support channel. Promise nothing until the seller confirms.
3. Match each attempt to the merchant, order, currency and processor reference. Mark `paid` only for processor success. Mark `entitled` from actual access or delivery.
4. Check prior and pending refunds, chargebacks, bank reversals, remaining refundable amount and the next invoice. Apply the dispute stop first, even for an apparent double charge.
   Before drafting a refusal under the policy, ask qualified counsel whether rights in the buyer's market change the outcome. Use `opc-legal` to prepare the question if available.
5. Match the evidence to the request.

   | Request | What to prepare |
   |---|---|
   | Open dispute, chargeback or reversed debit | stop any separate refund for that charge. Ask the founder and `opc-finance` or the provider to confirm the existing credit and dispute status |
   | Store or merchant of record sold it | seller, applicable rule, refund or dispute status and who can take the next step |
   | Stop renewal | effective time, final usage or invoice, last day of access |
   | Return money | original charge, policy basis, proposed amount and effect on access |
   | Never delivered | [check access](./paid-but-no-access.md) and record whether the customer still wants delivery |
   | Charged twice | compare distinct successful charges for the same obligation, excluding pending holds and repeated notifications |

6. Have `opc-finance` or the founder verify the exact amount and currency against the seller's records. Leave a disputed or uncertain amount open.
   For a chargeback, identify the authorised responder and the provider's response cutoff with time zone. Index the reason, original charge, delivery evidence, relevant correspondence and earlier credits. Flag missing evidence and an imminent cutoff immediately. Do not accept, challenge or submit anything.
7. Show the founder each proposed action and its effect. Do not make an exit survey or alternative offer a condition of cancellation.
8. After any approved action, read back the subscription, refund status and entitlement separately. A refund request can still fail.
9. Keep failed or pending items open with a next check. Close only against the requested outcome and the expected access state.

## Output

```markdown
## Billing case <alias>
- Request: <desired outcome> · received: <time> · authority: <how verified> · renewal: <cutoff and zone>
- Billing route: <issuer and evidence> · refund authority: <who> · renewal authority: <who>
- Order: <reference> · paid: <charge states and source> · entitled: <actual access and source>
- History: <refunds and disputes> · policy: <accepted version> · assumptions: <unknowns>
- Seller decision: <status and source or pending> · rights review: <market and question for counsel>
- Dispute: <reason, responder and cutoff with zone> · evidence: <relevant pointers and gaps>

### Decision <renewal / refund / access>
- Change: <proposal> · amount: <value and currency or none> · effective: <time and zone>
- Access after: <expected state> · approval: <scope or pending> · receipt: <pointer and current state>
- Remaining checks: <owner and when> · reason for leaving: <only if volunteered>

### Reply draft
- Message: <request, confirmed state of each action, remaining checks and next update>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-<case-id>-billing.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Could the second line be a hold, a separate purchase or a retry of the same notification?
- Check that a pending refund, reversal or dispute cannot cause a second credit. Keep uncertain cases on hold.
- The reply distinguishes a scheduled cancellation, a processed refund and money seen by the customer.

## Stop and hand off

- Stop for the founder's approval of each specific change. Recheck the processor before any retry.
- Escalate an open dispute or uncertain refund to the provider and `opc-finance`. Contested rights go to counsel.
- A pattern of duplicate charges across accounts goes to `opc-ops` immediately.

Sources: [Stripe refunds and disputes](https://docs.stripe.com/refunds) · [Stripe dispute responses](https://docs.stripe.com/disputes/responding) · [Google Play order management](https://support.google.com/googleplay/android-developer/answer/2741495?hl=en)
