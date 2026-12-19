# Feedback digest

Use when: tickets, sales objections, cancellation reasons, reviews and community posts for a period must become ranked product evidence. Not for: answering individual customers, which is `opc-support`; a deep read of interviews is [evidence synthesis](./evidence-synthesis.md).

## Inputs

- Exports for one fixed period: support tickets, sales notes and lost-deal reasons, cancellation and refund reasons, app store or review-site reviews, community threads. Sources of truth are listed in `.opc/company.md` if it exists.
- For each account: paying, trial, free, prospect or churned, and the plan.
- Use only material that may be used for product research (tickets and chats as the privacy policy allows; if unsure, ask `opc-legal` or a lawyer). The digest carries pointers and short excerpts with identifying details removed.
- Ask if missing: the period; which sources to include; the bet the founder is pursuing now, so relevance can be judged.

## Steps

1. Live harm first, before any clustering: a customer blocked from what they paid for, possible data exposure, the same failure across accounts. Send each to its owner now (`opc-support`, `opc-ops`); it is not ranked here.
2. Freeze the period and sources. List any source not exported (for example chat or a WeChat group); it is a gap, not silence.
3. One row per account per problem. Several users at one account count as one account; the same account across channels is merged. Sources you cannot tie to an account (anonymous reviews, posts) are counted apart as unlinked.
4. Keep each request as the customer wrote it, with a pointer. Beside it, record the obstacle they actually described, a possible explanation marked as unconfirmed, the evidence for it, and the next question. When there is only the request ("wants CSV export"), write "job unknown" and draft the question: "What happened the last time you needed to <do the thing>?"
5. Tag each row: source type, account type, severity (blocks something they paid for / has a workaround / annoyance), first seen date.
6. Show the counts behind each row and let the founder weigh them; any order you show is a suggestion:
   - paying accounts affected, as a count of the eligible paying accounts (for example 4 of 31);
   - severity;
   - revenue evidence: a cancellation, refund or lost deal that names the problem;
   - fit with the current bet.
7. Flag what is not a product decision: bugs (to whoever maintains the code), help gaps (`opc-support`), task-flow or interface confusion (`opc-usability`), price complaints (`opc-finance`), a single large account driving a row (custom-work signal; the founder decides).
8. For each top row, list which accounts raised it and what they were told. Follow-ups are drafted only after the founder decides what to do; the founder sends them.

## Output

```markdown
## Feedback digest · <period> · <yyyy-mm-dd>
Sources included: <…> · Not exported: <…>
Live harm sent first: <item → owner>

| problem (obstacle described) | paying accounts (n of eligible) | other accounts | unlinked | severity | revenue evidence | fits current bet? | first seen | pointers |
|---|---|---|---|---|---|---|---|---|

### Requests where the job is unknown
| request as written (pointer) | accounts | possible explanation (unconfirmed) | next question |
|---|---|---|---|

### Not product decisions
| item | type (bug / help gap / usability / price) | goes to |
|---|---|---|

### Concentration
- <row driven by one account> → custom-work signal for the founder

### Who asked what (top rows)
| problem | account (pseudonymous) | what they were told | follow-up needed? |
|---|---|---|---|
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-feedback-digest.md` if `.opc/` exists.

## Checks before you present it

- Live harm was handed off before ranking.
- Accounts are de-duplicated across channels; counts are accounts, with unlinked sources apart.
- No explanation is presented as observed; requests without evidence of the job say "job unknown".
- Missing sources are listed.
- Nothing in the digest promises a customer a feature or a date.

## Stop and hand off

- Telling customers something "is planned" is a commitment: the founder approves the wording and sends it; `opc-support` may draft it.
- Rows that change what gets built: [roadmap](./roadmap.md); rows that need more evidence: [customer interviews](./customer-interviews.md).

Sources: [GOV.UK Service Manual: analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) · [GOV.UK Service Manual: deciding on priorities](https://www.gov.uk/service-manual/agile-delivery/deciding-on-priorities)
