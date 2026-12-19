# Review access and respond to a leaked key

Use when: reviewing administrator access, planning contractor departure or responding to suspected key exposure. Not for: deciding notification duties, which goes to counsel and `opc-legal`.

## Inputs

- Read only approved role lists, access policies, provider status and redacted change records. Use `.opc/company.md` or the project to find critical services and recovery contacts.
- Ask only if missing. Is exposure still possible? Which services depend on this access? Who may contain it and recover the account?
- Never request or test a credential, password, recovery code or private key. Use aliases and restricted evidence pointers.

## Steps

1. If a secret may have leaked, flag it immediately to the founder and security responder. Start [incident response](./incident-response.md) without waiting for the routine review.
2. Record discovery time, earliest possible exposure, provider, scope and dependent workloads. Ask the responder to preserve the original evidence and provider audit, usage and billing records from that point. Do not wait for a complete history before proposing containment.
3. Request an urgent decision from the founder and authorised operator. Removing a visible copy alone leaves the credential at risk.
   - For public exposure, a production credential, an active leaked key or uncertain risk, propose immediate revocation even if it interrupts service. Identify what may stop and who can restore it.
   - Consider staged replacement only if the responder confirms a lower-risk private exposure. Set the revocation point and owner before the change.
   - Stop for explicit approval. The authorised operator carries out the decision.
4. For a routine review, pair every person or service with its current role, business need, approval, expiry and last review. Check inherited group permissions too.
5. For administrators, verify two-factor protection and who can recover access if the usual device is lost. Check evidence of secure recovery-code custody without seeing the codes.
6. For a departing contractor, list direct and group access, outstanding invitations, shared secrets and services they alone administer. Identify the successor before removing the last recovery path.
7. Propose removal of obsolete grants and rotation of secrets the contractor could retain. Show affected services, responsible operator, timing and the risk of interruption.
8. After an approved change, verify removal or revocation from provider records and confirm dependent jobs still work.
   For an exposure, ask the authorised responder to review audit, usage and billing records from the earliest possible leak through containment. Flag unfamiliar calls, charges and newly issued keys or tokens. Record gaps in coverage and keep unexplained activity open.
9. Record what remains unverified and when to review it again. Avoid declaring the incident closed just because a key was replaced.

## Output

```markdown
## Access review <service and date>
- Trigger: <review, departure or suspected exposure> · observed: <time and zone>
- Scope: <systems, role aliases and evidence> · unknowns: <possible retained access>
- Grant: <role and permission> · need: <task> · approval and expiry: <references>
- Administrator protection: <two-factor status> · recovery: <role and custody evidence only>

### Proposed action <alias>
- Exposure risk: <evidence and urgency> · action: <retain, restrict, remove, revoke or rotate> · impact: <affected workloads>
- Authority: <owner and approval> · successor: <role or gap> · timing: <urgency>
- Evidence after change: <provider status and task result> · unresolved: <owner and next check>
- Incident review: <restricted pointer, time range and coverage gaps> · anomalies: <calls, costs or new grants> · assumptions: <unknowns>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-access-<service>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Look for a surviving group grant, a shared credential or a job still owned by the departing person.
- Verify that the proposed change leaves an authorised way back in.
- The report contains no secret values or links that grant access. Missing records remain unknown.

## Stop and hand off

- Never use a suspected secret to see whether it works. Only an authorised operator may change access or rotate credentials after approval.
- Security responders handle exposure assessment and evidence. Counsel decides notices and obligations.
- Give the founder any uncovered recovery role and `opc-hq` the continuity task.

Sources: [AWS identity and access practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) · [GitHub two-factor recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods) · [GitHub leaked secret response](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/remediating-a-leaked-secret)
