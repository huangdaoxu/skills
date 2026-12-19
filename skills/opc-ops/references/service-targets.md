# Set a service target for one user journey

Use when: the founder needs a reliability target, an alert that calls for action or a rule for pausing releases. Not for: product adoption and conversion rates, which go to `opc-analytics`.

## Inputs

- Read the service promise, service hours, task events, recent incident history and observation gaps. Use `.opc/company.md` or the project for the supported path.
- Ask only if missing. Which result matters most? How late or incomplete can it be before it fails the user? What loss and response coverage can the founder accept?
- Without a baseline show the counting rule and data needed. Leave any target provisional until the founder decides.

## Steps

1. Name one start and one user-visible finish. For an export, consider whether a usable file arrives within the agreed time.
2. Define an eligible attempt, its unique reference and when the result can be judged. Decide how retries, abandoned attempts and late completions count.
3. Define a good event as an eligible attempt meeting the result and timing conditions. Classify failures and unknown outcomes separately.
4. Find a denominator independent of successful completions. Check failures before the server sees the request and work still waiting at the window boundary.
5. Compute the observed indicator as good events divided by eligible events in the same window. With zero eligible events report no observation. Show the effect of unknown outcomes.
6. Compare a representative baseline with the user's tolerance and the cost of responding. Ask the founder to choose the target and a rolling or calendar window.
7. For a target expressed as a fraction, the allowed bad fraction is one minus the target. Multiply by eligible events for the event budget. Subtract observed bad events to show the remaining allowance.
8. Agree what to do when the budget is spent. A possible policy is to hold risky releases, fix the largest cause of failures and resume only on specified evidence.
9. Pick a warning that gives the available operator time to intervene. Link it to a concrete action and a fallback when nobody is available.
10. Replay the proposed rule against a past incident and a quiet period. Record missed harm and unnecessary alerts before proposing adoption.

## Output

```markdown
## Service target <journey>
- Start: <eligible attempt and key> · finish: <result and timing> · window: <type, duration and zone>
- Counts: <good, bad, unknown, excluded and total> · exclusions: <why> · source: <dated evidence>
- Observed indicator: <good ÷ total or unavailable> · blind spots: <effect of missing data>
- Target: <fraction and founder rationale> · budget: <allowed bad fraction and events>
- Remaining: <event allowance less bad events, with uncertainty>
- Alert: <signal and owner> · action: <what the operator can do> · uncovered hours: <fallback>
- When spent: <hold rule and exceptions> · resume when: <evidence> · review: <trigger and owner>
- Replay: <what the rule would have caught or missed> · assumptions: <limits>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-target-<journey>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- A single failed task with many retries follows the agreed counting rule.
- An outage that stops all reporting cannot look like perfect performance. Bound the result or mark it unknown.
- The target comes from the founder and evidence. A supplier's uptime figure cannot stand in for the full journey.

## Stop and hand off

- Confirm the policy before changing alerts, restricting releases or offering an external service commitment.
- Give the maintainer the missing observation point and `opc-support` the verified customer effect.
- Use [incident response](./incident-response.md) for current harm even if the budget still has room.

Sources: [Google SRE implementing service level objectives](https://sre.google/workbook/implementing-slos/) · [Google SRE example error budget policy](https://sre.google/workbook/error-budget-policy/)
