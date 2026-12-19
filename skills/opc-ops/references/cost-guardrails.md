# Limit cloud and model spending

Use when: a founder needs a spending ceiling, an actionable alert or a way to contain a runaway workload. Not for: explaining the invoice or calculating unit cost, which goes to `opc-finance`.

## Inputs

- Read the monthly budget and vendors in `.opc/company.md` or the project. Collect current limit settings, spend reports, rate limits, job queues, retry policies and alert ownership.
- Ask only if missing. How much can the founder risk in this period and currency? Which tasks must stay available? Who can act on an alert?
- If the ceiling is unknown, leave the amount blank. Flag uncontrolled spending immediately if it is still rising.

## Steps

1. Match each expense to the billing account, project, model or service and reset window. Identify production, test accounts and background work outside the proposed limit.
2. Check what each control actually does in the provider's current documentation and the account settings.

   | Observed behaviour | What it covers |
   |---|---|
   | Emits a message | warning only, with delivery and response delay |
   | Limits requests or tokens per interval | throughput, with cost depending on request size and price |
   | Rejects work after tracked spend reaches a limit | enforcement for the specified scope, subject to lag |

3. Estimate exposure before intervention from peak cost per unit of time multiplied by reporting and response delay. Add uncounted work already committed. Mark unknowns and avoid double counting.
4. Work backwards from the founder's ceiling to propose warning and stop points. If the estimated exposure consumes the available room, flag that the ceiling cannot be assured.
5. Where enforcement is missing, propose limits on requests, output size, concurrency and retries. Give expensive optional work a pause or fallback path. Leave the residual exposure explicit.
6. Define what customers see at the limit, what happens to queued work and who can resume it. Prevent blocked requests from generating more paid retries.
7. Tie each alert to a recipient, service hours, a decision and a fallback if no one responds. Flag any unattended period without a working control.
8. Propose an isolated test of the alert and the stop action separately. Record actual delivery, rejected or deferred work, remaining spend and safe restart criteria.
9. When a limit is hit, compare current exposure with the approved ceiling before proposing resumption. Do not automatically raise the limit.

## Output

```markdown
## Spend controls <provider and scope>
- Budget: <amount, currency, window and source> · current spend: <as of time and zone>
- Control: <setting, documented behaviour and evidence> · excluded: <uncovered workloads>
- Exposure: <peak rate × delay plus committed work> · assumptions: <gaps and possible overshoot>
- Warning: <threshold and reason> · recipient: <role and coverage> · fallback: <if unavailable>
- Stop: <trigger and actual enforcement> · customer effect: <degraded or delayed task>
- Test: <environment, expected outcome and observed evidence or unrun>
- Resume when: <cost, backlog and authority checks> · residual risk: <decision needed>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-spend-<service>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check a large queued batch, a retry storm and a workload on a different account.
- After replacing a key or project, verify limits and alerts on the replacement before routing traffic. For OpenAI, have the authorised owner set the new key's own spend limit separately.
- An alert arriving successfully proves delivery of the alert only. Look for evidence that new work actually stops.
- Estimate the effect of delayed usage reporting before describing a limit as enforceable.

## Stop and hand off

- The founder approves any configuration, spend, service degradation or restart. The authorised operator carries it out.
- Escalate active runaway cost through [incident response](./incident-response.md). Give `opc-finance` the affected period and bill references.
- Give the maintainer missing controls and `opc-analytics` any fallback whose quality needs testing.

Sources: [Google Cloud budget alerts](https://docs.cloud.google.com/billing/docs/how-to/budgets) · [OpenAI API project controls](https://help.openai.com/en/articles/9186755-managing-your-work-in-the-api-platform-with-projects) · [AWS on retries](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)
