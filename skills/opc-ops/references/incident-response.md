# Respond to an incident and prove recovery

Use when: a critical task is failing, impact is spreading or continued operation may harm customers. Not for: writing the public notice, which goes to `opc-support`.

## Inputs

- Read alerts, customer reports, recent changes, runbooks and service targets. Use the service hours and trusted sources in `.opc/company.md` or the project.
- Ask only if missing. Who is affected and since when? Is harm still growing or could data be exposed? Who has authority to act?
- Surface active harm immediately. Leave the start time and cause unknown if the evidence is incomplete.

## Steps

1. Recommend declaring an incident on observed harm or credible risk. Record the first known impact separately from detection and declaration.
2. Ask the founder to name one operator authorised to change the affected system. Record who decides and who updates customers, even if the same person fills each role.
3. Propose pausing unrelated changes. Keep one incident log with time zone, scope, working paths, next update and restricted evidence pointers.
4. If data exposure is possible, escalate to the founder, a security responder and counsel immediately. Preserve evidence in place and keep the privacy decision open during recovery.
5. Compare waiting, stopping rollout, reducing functionality and returning to a known working version. Note effects on writes, queued jobs and customers already mid-task.
   - Check provider status for the affected region, service and time before changing the local system. A quiet status page cannot rule out a dependency failure.
   - Before a restart or rollback, ask the operator to preserve short-lived diagnostics in restricted storage when safe. Never delay urgent containment to complete the record.
6. Propose one reversible action with expected signal, observation window and condition for stopping or undoing it. Obtain approval for that exact action.
7. Record what the operator actually did and the measured result before proposing the next change. Hand over control explicitly if the operator changes.
8. At each agreed update, give support the verified impact, tested alternative and next check time. Keep the recovery estimate unknown until supported.
9. Verify recovery from three directions.

   | Check | Evidence |
   |---|---|
   | Service signals | errors and latency back within the agreed range under representative traffic |
   | Customer task | the failing journey works for the affected group, with any synthetic test labelled |
   | Earlier work | backlog drains and missed, duplicated or damaged work is accounted for |

10. For affected purchases, match `paid` to processor success and `entitled` to the actual grant. List missing or duplicate deliveries separately. Never replay uncertain work blindly.
11. Ask the founder to decide the recovery state. Distinguish restored service from outstanding customer repairs or security review.

## Output

```markdown
## Incident <alias and zone>
- Impact: <task, affected groups and trend> · evidence: <restricted pointers> · unknowns: <scope and cause>
- First impact: <time or unknown> · detected: <time> · declared: <time or proposed>
- Decision owner: <role> · operator: <role and authority> · updates: <role and next time>

### Action <time>
- Dependencies: <status and time> · diagnostics: <restricted pointer or why unavailable>
- Proposal: <change and alternative> · risk: <side effects> · expected: <signal and window>
- Stop or undo if: <condition> · approval: <scope> · actual: <action and observed result>

### Recovery decision
- Service signals: <evidence> · task: <evidence> · backlog: <remaining work and reconciliation>
- State: <mitigating, monitoring or recovery confirmed by owner> · exceptions: <owner and next check>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-incident-<alias>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Look for a failing region or older job hidden by an improved average.
- No untested hypothesis is reported as the cause. A quiet monitor after traffic stops proves little.
- The record separates approval, execution and evidence of recovery.

## Stop and hand off

- Without an authorised operator, keep the plan read-only and escalate to the founder or provider.
- Require separate approval for production changes, data repair, replay, billing actions and communications.
- Give `opc-finance` charge anomalies, `opc-support` unresolved cases and the incident owner a [postmortem](./postmortem.md) after stabilisation.

Sources: [Google SRE incident response](https://sre.google/workbook/incident-response/) · [AWS on preserving incident evidence](https://docs.aws.amazon.com/wellarchitected/2023-04-10/framework/sec_incident_response_prepare_forensic.html) · [Stripe fulfilment](https://docs.stripe.com/checkout/fulfillment)
