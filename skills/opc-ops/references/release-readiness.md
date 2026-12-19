# Decide whether to release or expand a rollout

Use when: a build, migration, model change or staged rollout needs a decision to proceed, pause or recover. Not for: an active outage, which goes to [incident response](./incident-response.md).

## Inputs

- Read the release candidate, deployed version, change list, acceptance examples, CI results and recovery record. Check `.opc/company.md` for service hours, critical vendors and order records.
- Ask only if missing. Which customer result must survive? Who can act and observe? What evidence or loss would stop the release?
- If a build, baseline or operator is missing, prepare a hold recommendation and list what would lift it.

## Steps

1. Pin the candidate build, configuration, schema and dependencies. Reject evidence for a different version unless the unchanged part is demonstrated.
2. Map each affected task to expected behaviour, a failure case, actual result and evidence. Label local tests, CI, manual checks and independent reviews separately.
3. Check compatibility while old and new versions coexist. Name the last safe rollback point before any write the old version cannot read.
4. Choose the recovery path for each stage.

   | Condition | Evidence to require |
   |---|---|
   | Old version can read new state | tested rollback and a check for work already in flight |
   | New writes cannot be reversed safely | forward fix or isolated restore plan covering writes since backup |
   | No safe path or no way to observe impact | hold and name the missing proof |

5. Estimate representative uses of the critical task within the maximum observation window from recent traffic. Agree on an operator, the evidence required and when to disable the feature or roll back.
   - If both versions can receive enough comparable traffic, define a limited candidate group and a control on the previous version.
   - Otherwise skip the group comparison. Record the pre-release baseline and label the plan “no statistical evidence”. Agree how many first real uses the founder will observe and for how long.
   - On that path, require tested recovery and a passing smoke check before recommending limited exposure. Prefer a founder-only or allowlisted check behind a feature flag. If everyone would be exposed, state that risk and get approval for that scope.
6. Show the founder the proposed scope, known limits and recovery action. Wait for explicit approval of the specific stage.
7. After an authorised release, check task success, errors, latency and backlog against the control or baseline. On the low-traffic path record each agreed real use separately from smoke tests.
8. For a purchase path, trace `paid` to processor success and `entitled` to a single matching grant. Check a delayed or repeated notification in an approved test. Never create a live charge for proof.
9. Confirm `succeeded` only when the customer finishes a first real task. A sandbox run leaves live delivery unverified. Send any missing grant or duplicate charge for follow-up.
10. If a stop condition fires, recommend recovery and escalate active harm immediately. If the agreed checks pass, recommend continuing within the approved scope. For low traffic, cite the observed cases without claiming statistical confidence. If too few uses occurred by the cutoff, hold expansion and propose a new review time. Require fresh approval for a wider scope or different action.

## Output

```markdown
## Release decision <candidate and environment>
- Baseline: <version and source> · changes: <build, configuration, schema and dependencies>
- Task: <expected result and failure case> · result: <pass / fail / unrun> · evidence: <version, method and link>
- Recovery: <rollback or forward fix and owner> · last safe point: <condition> · data risk: <uncovered writes>
- Stage: <limited group or single-instance exposure> · comparison: <control or baseline> · observation: <sample, window and signals>
- Stop if: <conditions> · gaps: <unrun checks and assumptions> · approval: <scope or pending>

### After release
- Observed: <smoke test, real traffic differences and backlog> · payment: <processor evidence or unknown>
- Access: <grant count and evidence> · first result: <task evidence or unknown>
- Recommendation: <continue, expand, hold or recover and why> · evidence limit: <comparison or no statistical evidence> · next decision: <owner and when>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-release-<version>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Could low traffic or an unrelated difference between groups hide a regression?
- Verify that a code rollback also leaves data and queued work usable. Check the [last restore](./backup-and-restore.md) if recovery depends on it.
- A passing average cannot overrule a confirmed duplicate charge or a destructive write.

## Stop and hand off

- Hold irreversible steps until the founder approves the loss boundary and the authorised operator has a viable recovery path.
- Give `opc-analytics` model quality comparisons and `opc-support` affected tasks, limits and workarounds.
- Give `opc-finance` payment discrepancies. The maintainer owns fixes and evidence for a new candidate.

Sources: [Google SRE canary releases](https://sre.google/workbook/canarying-releases/) · [AWS testing and rollback](https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp02.html) · [Stripe order fulfilment](https://docs.stripe.com/checkout/fulfillment)
