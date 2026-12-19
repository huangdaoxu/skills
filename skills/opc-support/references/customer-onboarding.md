# Get a customer to their first result

Use when: a customer has accepted the offer and needs to complete the task they bought it for. Not for: agreeing a pilot or expanding the promise, which goes to `opc-sales`.

## Inputs

- Read the accepted scope, handoff and the customer's own goal. Find the product guide and support channel in the project or `.opc/company.md`.
- Ask only if missing. Who will use it? What would they recognise as a useful result? Where are they stuck now?
- If the buyer's goal is all you have, label it provisional until the user confirms it.

## Steps

1. Write one observable finish line. For an export tool, a useful check might be opening the exported file in the customer's destination app.
2. Check that the intended user has the right workspace, role and feature. Record `entitled` only when access is actually granted.
3. Trace the shortest path from their current screen to that result. Remove optional setup, team invitations and tours unless the task needs them.
4. Give each remaining step a visible checkpoint. Identify the first one the customer has yet to reach.
5. Choose the next move at that checkpoint.

   | Blocker | Suggested move |
   |---|---|
   | Missing seat or wrong workspace | verify the intended account before proposing a change |
   | No suitable input yet | offer a safe sample and label the result practice |
   | Unexpected failure | collect the failing step and a redacted symptom |
   | Output exists but is unusable | compare it with the agreed acceptance example |

6. Draft a short note giving the next action, expected result and one way to report a blocker.
7. Record `succeeded` only for a first real task confirmed by the customer or an event that proves that result. A sample run, login or granted seat is insufficient.
8. Set a follow-up against the customer's agreed milestone. If none exists, propose a time for the founder to confirm.

## Output

```markdown
## First result · <case alias>
- Buyer promise: <agreed result and source> · user: <role>
- Success test: <visible result> · assumptions: <needs confirmation>
- entitled: <access state and evidence for this role and workspace>

### Checkpoint <step>
- Expected: <visible change> · last confirmed: <step and evidence>
- Blocker: <first mismatch> · next action: <who does what>
- succeeded: <yes / no / unknown> · evidence: <real task result and date>
- Follow-up: <trigger or time and zone> · owner: <role> · remaining risk: <what could block progress>

### Customer note
- Draft: <next action, what should appear and how to report a problem safely>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-<case-id>-onboarding.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- A user with this role can perform the steps without an administrator's privileges.
- Look for an apparently successful event followed by a failed or empty result.
- Mark inferred goals and missing confirmation. Keep sample data out of real success counts.

## Stop and hand off

- Confirm account authority and obtain approval before assigning a seat or importing customer data.
- For a reported purchase with no access, use [paid but no access](./paid-but-no-access.md).
- If the promise exceeds the product, give the founder and `opc-sales` the accepted wording. Pass repeated friction to `opc-product`.

Sources: [Intercom customer milestones](https://www.intercom.com/blog/customer-milestones-framework/) · [Intercom first-step messages](https://www.intercom.com/help/en/articles/425-the-activation-message) · [Google procedure writing guide](https://developers.google.com/style/procedures)
