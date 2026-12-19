# Diagnose one case and draft the reply

Use when: a customer reports a failure, complaint or bad experience and needs a useful next step. Not for: missing access after payment, which starts with [paid but no access](./paid-but-no-access.md).

## Inputs

- Read the thread, verified account role, product version, relevant changes and known issues. Use the ticket source and voice in `.opc/company.md` if present.
- Ask only what changes the diagnosis. What result did they expect? Where did it differ? When did it happen, including time zone?
- If evidence is missing, mark the cause unknown. Never ask for credentials or a raw recording.

## Steps

1. Identify the channel first. For a public review, draft a brief, respectful response that acknowledges the experience without arguing or confirming an account or purchase. Give a private support channel and a neutral phrase to mention there. Omit account questions and promises to follow up publicly.
2. Separate what the customer reported, what you verified and what remains uncertain. Choose the next path.

   - For a pricing or expectation complaint, compare the offer at purchase with the current limitation. Explain the verified difference privately after checking authority. Take a cancellation or refund to [refunds and cancellations](./refunds-and-cancellations.md).
   - For a missing feature, record the task the user cannot finish. Offer a verified alternative if one exists and give the need to `opc-product` or the founder without promising a release.
   - For a technical failure, identify the last working step and continue below. Otherwise skip to the reply.
3. Look for the same failure in other accounts or versions. Escalate a common failure while you prepare the reply.
4. Check the last release, configuration, provider or plan change before the first failure. Treat timing as a clue. If useful, compare a working case with the same role, plan and version and note the first difference.
5. Choose the smallest safe check that distinguishes the remaining explanations. If a job may already have run, check its status before suggesting a retry.
6. Use only a reversible workaround that has worked under matching conditions. Give the expected result, how to undo it and when to stop.
7. If no safe path is known, draft one targeted question or a maintainer request. Say which decision the answer changes.
8. Draft in the customer's language. For a private case, acknowledge the impact, give one action and propose a next update in a named time zone if more work is due.
9. Record how to confirm recovery or whether the requested explanation or remedy was delivered. Leave an unanswered case unconfirmed.

## Output

```markdown
## Case <alias> · <task>
- Impact: <blocked task> · role: <role> · version: <build> · observed: <time and zone>
- Authority: <method or unknown> · channel: <where> · disclosure limit: <what can be shared>
- Reported: <symptom> · verified: <result and source> · unknown: <missing evidence>
- Last change: <what and when> · possible cause: <hypothesis> · evidence against: <observation> · next check: <what it distinguishes>

### Public draft if needed
- Message: <acknowledgement, private support route and neutral phrase for matching the issue>

### Private draft if needed
- Opening: <acknowledge impact and say what we know>
- Next step: <one question or safe action with expected result and stop condition>
- Follow-up: <if needed, who will update them, when and how to confirm the outcome>

### Internal follow-up
- Owner: <role> · waiting for: <person or evidence> · next review: <time>
- Close when: <observable result of the original task>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-<case-id>-reply.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Could a previously completed job explain an error screen? Avoid duplicate work or charges.
- The draft labels uncertainty and makes no unsupported promise of a fix.
- An unverified requester or public reviewer gets general guidance and a private verification route only.

## Stop and hand off

- Pause before sending, changing settings, requesting private access or committing to a date.
- Give the maintainer a redacted example and the difference between the working and failing paths.
- Pass active incidents to `opc-ops` and suspected privacy harm to the founder and counsel immediately.

Sources: [GitLab ticket lifecycle](https://handbook.gitlab.com/handbook/support/workflows/ticket_lifecycle/) · [Google SRE on troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) · [Apple on replying to reviews](https://developer.apple.com/app-store/ratings-and-reviews/)
