# Check backup coverage and rehearse a restore

Use when: the founder asks which data can be recovered, how long it takes or when a restore last worked. Not for: restoring a live outage, which starts with [incident response](./incident-response.md).

## Inputs

- Read the storage and vendor inventory in the project or `.opc/company.md`. Get backup policies, job results, restore records and the task that depends on each store.
- Ask only if missing. What must survive? How much recent work can be lost? How long can the task be unavailable?
- Without a successful restore record, mark recoverability unverified even if every backup job reports success.

## Steps

1. Trace a critical task through databases, files, configuration, queues and supplier-held state. Include the mapping between records and stored objects.
2. Mark each source backed up, reproducible from another source or uncovered. For reproducible data, verify the upstream source and time to rebuild.
3. Compare the last completed copy and retention with the acceptable loss window. Check that an authorised recovery role could access the copy and required keys if the primary environment were unavailable.
4. Locate the last successful restore for this system and version. Record its date, recovery point, duration, integrity checks and evidence. Treat missing dependencies as gaps.
5. Propose an isolated drill with an authorised operator, permitted data, a non-production destination and an approved disposal plan. Block outbound billing, customer messages and production writes.
6. Stop for approval. If isolation cannot be shown, walk through the plan on paper and label it a tabletop exercise.
7. For an approved drill, have the operator record the simulated loss time, selected copy and sequence of restored dependencies.
8. Check counts and relationships against known records. Confirm the restored application can read a sample and complete the critical task without live side effects.
9. Measure elapsed time to usable service and the gap from simulated loss to the latest consistent recovered data. Compare both with the founder's limits.
10. Record the cleanup evidence and any failed checks. Specify what to retest after a change to storage, permissions or the restore procedure.

## Output

```markdown
## Recovery record <service and version>
- Task: <result to restore> · tolerable data loss: <window> · tolerable downtime: <duration>
- Source: <store and dependencies> · method: <backup, rebuild or gap> · retention: <evidence>
- Last completed copy: <time and pointer> · last proven restore: <date, result and pointer or unknown>
- Access: <recovery role and evidence> · assumptions: <untested dependencies>

### Drill <planned / tabletop / executed>
- Approval: <scope and operator> · isolation: <destination and blocked side effects>
- Simulated loss: <time> · recovered through: <consistent point> · usable at: <time>
- Observed loss: <duration> · recovery time: <duration> · integrity and task checks: <results>
- Cleanup: <approved disposition and proof> · gap: <missed limit> · retest: <owner and trigger>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-restore-<service>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Could the same outage also remove access to the backups or their keys?
- Test an older object referenced by a newer database row. A restored row count alone cannot prove consistency.
- Record the last successful drill separately from a more recent unsuccessful attempt. Leave unmeasured times unknown.

## Stop and hand off

- Stop before copying protected data, restoring, replacing, deleting or reconnecting anything. Obtain approval of the exact scope and destination.
- Escalate missing access or exposure to the founder and security professional. Refer retention constraints to counsel.
- Give the maintainer failed checks and hold any release that depends on an unproven recovery path.

Sources: [AWS backup scope and reconstruction](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp01.html) · [AWS recovery tests](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html)
