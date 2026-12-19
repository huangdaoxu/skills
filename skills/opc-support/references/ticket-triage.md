# Which tickets to answer first

Use when: the inbox spans channels, a shift was missed or several customers need help at once. Not for: restoring service, which goes to `opc-ops`.

## Inputs

- Read the channels, service hours and ticket source in `.opc/company.md` or the project's support page.
- Take the last reviewed time per channel, open cases, new messages and promises already made.
- Ask only what is missing. Which interval and time zone? Which channels are missing? What response or renewal deadlines apply?

If a channel is missing messages, report only the interval you can see. Record the unchecked dates and who can retrieve them.

## Steps

1. Scan for possible exposure, data loss, repeated charges or a shared outage first. Flag active harm to the founder immediately.
2. For each channel, compare the previous cutoff with the earliest message available. Include reopened tickets and earlier promises still due.
3. Group messages only when the account, affected task and occurrence match. Keep the first receipt time and every thread that needs a reply.
4. Link reports from different accounts under a suspected incident. Keep their private histories separate.
5. Mark authority for this account and action as already verified through a trusted channel or still pending. Rank the case now. Require verification before disclosing account facts. A public handle or order reference alone is insufficient.
   If there is no verification process, propose a check to the founder, such as an authenticated support request from the account's billing administrator. Keep the requester unverified until both account control and permission for this action are confirmed.
6. Order the cases by the consequence of waiting. Use this suggested order when no local rule applies.

   | Signal | First move |
   |---|---|
   | Ongoing harm or widening failure | escalate now and draft a holding update |
   | Renewal about to run or a commitment at risk | surface the decision and actual cutoff |
   | Purchased task blocked | check scope and whether a workaround exists |
   | How-to question with a working alternative | queue against the promised reply time |

7. Break ties by the earliest commitment, then the oldest unanswered message. Spell out any conflict the founder must resolve.
8. Give each case an owner, a next action and an update time based on service hours. Mark proposed times for approval.
9. List the next channel check needed to close each gap. Do not claim the inbox is clear while one remains.

## Output

```markdown
## Support queue <from – to, zone>
- Channel: <name> · previous cutoff: <time> · unchecked period: <from – to> · next check: <owner and time>
- Active harm: <effect and evidence> · urgent decision: <what and by whom>
- Assumptions: <limits on coverage> · promises in conflict: <cases and times>

### Case <alias> · rank <position>
- Threads: <pointers> · first received: <time and zone>
- Impact: <task blocked and evidence> · authority: <method or unknown>
- Next action: <owner and step> · reply due: <time and zone> · escalate if: <condition>

### Linked incident <alias>
- Symptom: <what failed> · first seen: <time> · distinct accounts: <count or unknown>
- Private replies due: <case aliases and channels>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-queue.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Each visible thread maps to a case or has a reason for exclusion.
- Look for a second problem on the same account before merging.
- Mark assumed coverage and unverified authority. Preserve existing deadlines even if missed.

## Stop and hand off

- Suspected shared failure goes to `opc-ops` with the first known time and scope. Prepare [incident updates](./incident-updates.md).
- Possible exposure goes to the founder and a security professional through a restricted channel. Keep details out of a public reply.
- Take a renewal or duplicate charge to [refunds and cancellations](./refunds-and-cancellations.md). Do not change billing in triage.
- For a purchase without delivery, use [paid but no access](./paid-but-no-access.md). For an isolated error or complaint, [diagnose and reply](./diagnose-and-reply.md).

Sources: [GitLab ticket lifecycle](https://handbook.gitlab.com/handbook/support/workflows/ticket_lifecycle/) · [Google SRE incident roles and updates](https://sre.google/workbook/incident-response/)
