# Paid but no access

Use when: a customer says they paid and cannot use what they bought, or you find a paid order with no access granted. Not for: many accounts failing at once, which is an incident; keep customers informed with [incident updates](./incident-updates.md) and pass the outage to `opc-ops`.

## Inputs

- A safe order or transaction reference and the reported payment time. Leave the receipt in the ticket system.
- Read access to three records (listed under "sources of truth" in `.opc/company.md` if it exists): the order or subscription, the processor's transaction, and the account's entitlement (plan, licence, seat or credits).
- Ask only if missing: which account should have access, what they see instead, and whether they were charged once or more.

Never ask for a password, a full card number or unredacted logs. If you cannot confirm the person controls the account, give general troubleshooting only and say what would verify them.

## Steps

1. Restate the case in one line: who, what they bought, when, what they see now.
2. Establish each fact on its own evidence. Never infer one from another.

   | Fact | Where to look | Values |
   |---|---|---|
   | `paid` | the processor's transaction for this order | succeeded, pending, failed, refunded, disputed, not found |
   | `entitled` | the account's plan or licence in your own system | granted, not granted, granted to another account |
   | `settled` | payout or settlement report, then the bank | not due yet, in a payout, in the bank, missing |
   | `succeeded` | the customer completes the task they bought it for | yes, no, unknown |

3. Match the pattern and pick the next action:
   - `paid` succeeded, `entitled` not granted: check the promised delivery time and any queued fulfilment. Before proposing a manual grant, rule out a second grant by a delayed job.
   - `paid` succeeded, `entitled` granted elsewhere: verify authority over both accounts before proposing a move. Never disclose the other account. Escalate unexpected access immediately.
   - `paid` pending or failed: report the verified status privately. Check delayed attempts again before suggesting a retry. A pending payment may still succeed.
   - Refunded or disputed: pause a new grant and verify the history and terms with the founder and `opc-finance`.
   - `paid` not found: ask for the receipt or transaction ID; check test versus live mode, another merchant account, another payment channel.
   - Charged more than once: stop and continue in [refunds and cancellations](./refunds-and-cancellations.md).
   - `entitled` granted and they still cannot use it: not a payment problem. Continue in [diagnose and reply](./diagnose-and-reply.md).
4. Look for the same pattern in other orders since the first failing time. Flag a shared failure or ongoing harm as soon as it appears.
5. Draft the reply and the proposed fix. Stop for approval before granting access, changing an account or refunding.
6. After the approved fix, confirm `entitled` in the system and ask the customer to complete their task. Close the case when both are confirmed. An open `settled` line does not block closing; pass it to `opc-finance`.

## Output

```markdown
## Case <id>: paid but no access
- Customer / account: <pseudonymous id> · identity check: <how verified | not verified>
- Bought: <product or plan> on <date> · order ref: <ref>
- paid: <value> (evidence: <where>)
- entitled: <value> (evidence: <where>)
- settled: <value> (evidence: <where>)
- succeeded: <value> (evidence: <where>)
- Pattern: <one from step 3>
- Other orders checked: <range> → <count with the same pattern>

### Proposed fix (needs approval)
<exact change: which account, which plan, effective from when>

### Reply draft
<what we understood · what we verified · what happens next and when the next update comes · how they confirm it works>

### Follow-ups
<defect for the fulfilment failure · finance line if settlement is open>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-<case-id>.md` if `.opc/` exists. Otherwise put it in the reply.

## Checks before you present it

- Each of the four facts has its own evidence or is marked unknown.
- The reply does not say "refunded", "fixed" or "received" unless that fact is verified.
- It does not ask for another payment unless the first is confirmed failed.
- No account detail goes to a requester who is not verified.

## Stop and hand off

- Granting access, moving an entitlement between accounts and refunding each need the founder's approval of the exact change.
- Fulfilment failure: a defect for whoever maintains the code, with this order as a reproducible sample. Fulfilment must run once per payment even if the notification arrives twice.
- Open settlement, or the amount of a duplicate charge: `opc-finance`.
- Shared failure or unexpected access goes to `opc-ops` for incident response.

Sources: [GitLab support ticket lifecycle](https://handbook.gitlab.com/handbook/support/workflows/ticket_lifecycle/) · [Stripe: fulfil orders](https://docs.stripe.com/checkout/fulfillment) · [Stripe refunds](https://docs.stripe.com/refunds)
