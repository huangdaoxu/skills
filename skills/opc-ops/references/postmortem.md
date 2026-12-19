# Review an incident without blame

Use when: service is stable and the founder wants to prevent recurrence or shorten recovery. Not for: ongoing harm, which returns to [incident response](./incident-response.md).

## Inputs

- Read the incident log, release record, alerts, customer reports and recovery checks. Find the agreed service target or previous review in the project or `.opc/docs/`.
- Ask only if missing. What user task failed? What proved recovery? Which harms are still open?
- Mark absent timestamps unknown. Keep conflicting observations with their sources.

## Steps

1. Put the first impact, detection, declaration, actions, mitigation and verified recovery in one time zone. Separate when something happened from when the operator learnt of it.
2. Bound the affected period and population using distinct tasks or accounts. Show incomplete coverage and work still awaiting repair.
3. Describe the triggering change or event only as far as evidence allows. Keep alternative explanations alongside it.
4. Reconstruct what the operator could see at each decision. Ask what made that response reasonable and which information was missing.
5. Separate what started the failure, what spread it, what delayed detection and what made recovery slow. Include controls that worked.
6. Choose one prevention item tied to a contributing condition. Define a check that would fail under the previous behaviour.
7. Choose one faster-recovery item tied to the longest avoidable delay. Define a repeatable drill and what time or action should improve.
8. Give each item an owner, review date or trigger and evidence required to close it. Mark unaccepted dates proposed.
9. After an approved retest, compare with the original failure. Record residual risk and keep an untested change open.

## Output

```markdown
## Incident review <alias>
- Impact: <task, time range, distinct affected and uncertainty> · remaining harm: <cases and owner>
- Timeline: <time and zone, event, known at the time, source>
- Trigger: <evidence or hypothesis> · competing explanation: <what would distinguish it>
- Contributing conditions: <spread, detection delay and recovery delay>
- Worked well: <control and evidence> · missing evidence: <assumptions and limits>

### Prevention
- Change: <condition addressed> · owner: <role> · review: <date or trigger>
- Retest: <case and expected result> · actual: <evidence or pending>

### Faster recovery
- Change: <delay addressed> · owner: <role> · review: <date or trigger>
- Drill: <comparison and expected improvement> · actual: <evidence or pending>
- Residual risk: <open question and next decision>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-postmortem-<alias>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check whether a similar deployment succeeded elsewhere. Do the proposed causes explain the difference?
- Replace individual blame with the system condition, information or constraint that shaped the action.
- A merged fix or scheduled drill alone leaves verification pending.

## Stop and hand off

- Get founder approval before assigning commitments, running drills or sharing any version outside the company.
- Give the maintainer the prevention test and `opc-hq` the agreed follow-up dates. Keep pending customer repairs with `opc-support`.
- Route any remaining exposure to a security professional and counsel regardless of service recovery.

Sources: [Google SRE postmortem culture](https://sre.google/sre-book/postmortem-culture/) · [Google SRE incident response](https://sre.google/workbook/incident-response/)
