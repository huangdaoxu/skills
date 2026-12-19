# Customer updates during an incident

Use when: a shared service failure needs a public update or replies to affected customers. Not for: running the recovery, which goes to `opc-ops`.

## Inputs

- Read the incident record, latest operator update, related tickets and previous notices. Check channels and service hours in `.opc/company.md` or the support page.
- Ask only if missing. What customer action is failing? Which workaround has been tested? When can the owner update customers again?
- If scope is uncertain, describe the reports and leave unverified regions, counts and causes out.

## Steps

1. Name one current incident record and the operator who can confirm changes. Put every observation in the same time zone.
2. Translate the failure into a user action and visible symptom. Give the first confirmed observation without guessing when the incident began.
3. Separate verified impact, reports still being checked and known working paths. Keep account references in private cases.
   Before naming a provider as the cause, compare its status for the affected service and time with the operator's checks of local credential status, quotas and billing. If the cause is uncertain, describe only the symptom.
4. Choose the next message from the evidence.

   | Evidence | Draft |
   |---|---|
   | Credible reports only | acknowledge the symptom and say what is being checked |
   | Impact confirmed | name the affected task, scope and safe alternative if available |
   | Fix applied, backlog open | say what works now and which earlier jobs are still waiting |
   | Recovery verified by operator | give the recovery time, remaining exceptions and how to get help |

5. Include a workaround only for the conditions tested. If payment status is uncertain, tell customers to avoid paying again.
6. Propose the next update time with zone and channel. Keep it separate from any estimate of recovery.
7. Draft a public version and a private reply from the same facts. If nothing changed by the next update, say what is still being checked.
8. Show each version for approval. After publication, record its link and time so the next update can correct it if necessary.
9. After recovery, check linked cases for missed deliveries and duplicate charges. Keep any unresolved case assigned.

## Output

```markdown
## Incident <alias> · <as of, zone>
- Operator: <role> · evidence: <pointer> · first seen: <time> · scope: <confirmed impact>
- Unverified reports: <symptoms> · assumptions: <unknowns> · previous notice: <link>
- Update owner: <role> · proposed time: <time and zone> · channel: <where>

### Public draft
- Impact: <affected task and visible effect> · response: <current action>
- Guidance: <tested alternative or action to avoid> · next update: <when and where>

### Private reply draft
- Message: <verified impact on this case, next check and safe follow-up route>

### Internal record
- Approval: <version or pending> · publication: <actual link and time> · open cases: <aliases>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-<incident-id>-update.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check for old jobs still failing while new ones work.
- No public case data, speculation about cause or unsupported reassurance about data safety.
- All channels agree on scope, time and next step. A proposed update time is marked for approval.

## Stop and hand off

- The founder approves each publication, compensation offer and commitment separately.
- Suspected data exposure goes immediately to the founder, incident responder and counsel for notice decisions.
- Give disputed amounts to `opc-finance` and unfulfilled cases to [paid but no access](./paid-but-no-access.md).

Sources: [Google SRE incident response](https://sre.google/workbook/incident-response/) · [OpenAI API error causes](https://developers.openai.com/api/docs/guides/error-codes/)
