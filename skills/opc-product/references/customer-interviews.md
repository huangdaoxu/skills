# Customer interviews

Use when: the founder wants to recruit, run or write up interviews with people who have the problem. Not for: a sales call with a prospect, which is `opc-sales`; watching someone use a prototype is a usability test in `opc-usability`.

## Inputs

- The decision the interviews feed, and the opportunity note or evidence table if one exists.
- Where the founder can reach people: existing users, a waitlist, a community they belong to, their network.
- Ask if missing: the decision; what "had the problem recently" means here; whether sessions may be recorded, with which tools (including any transcription service), and where recordings and notes will be kept.

## Steps

1. Recruit by recent behaviour, not by opinion: "did <task> in the last <period>", "uses <alternative>", "stopped using <alternative>", "pays for <alternative>". Use demographics only to get a spread of people. Include people who gave up or built a workaround. Write a short screener that checks this without revealing which answer qualifies. Invite existing users only if they have agreed to be contacted for research.
2. Draft the invitation and an information sheet for the founder to send before the session. The sheet says who is doing the research and why, what happens in the session, what is recorded and by which tools or services, who will see the results, how long data is kept, that taking part is voluntary and they can stop or withdraw at any time, and whom to contact to withdraw or complain. No sales pitch; an easy way to decline. Any incentive is the founder's decision.
3. At the start, confirm each permission separately: taking part, recording, quoting (inside the company only, or outside too), and being contacted later about buying. Consent given on the recording counts only if the person read the sheet first. The evidence of consent and its scope stay with the recordings; the card points to them.
4. Ask about the last real occurrence, then dig:
   - "Tell me about the last time you <task>." · "What did you do next?" · "What did that cost you: time, money, risk?"
   - "What have you tried before?" · "Who else was involved? Who approved or paid?"
   - Avoid "Would you use…?", "Would you pay…?", describing the product, and questions that contain their answer. If a question leads, ask for the most recent example instead.
5. Ask for specifics: dates, tools, amounts, the workaround step by step. Full notes and exact words stay with the recording. The card carries short excerpts with names, employers, places and other identifying details removed ([GOV.UK: managing research data](https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy)), each with a pointer (recording and timestamp), and your interpretation in a separate column.
6. Close by summarising what you heard and asking what you got wrong; ask who else has this problem; ask permission to follow up.
7. Fill the record card the same day. If the person wants to buy, pass it to `opc-sales` only if they said yes to being contacted about buying; do not sell in a research interview.
8. If consent is withdrawn, during or after a session: stop collecting and stop using that person's material at once. List everything that holds it (recording, transcript and transcription service, notes, the record card, evidence-table rows citing the id) and give the founder that list to approve and carry out; track each item to done. If anything may need to be kept for a legal reason, ask a lawyer before deleting.

## Output

```markdown
## Interview guide: <decision> · <yyyy-mm-dd>
- Recruit: <behaviour criteria> · Screener: <questions> · Exclude: <…>
- Information sheet: who and why · what happens · recorded by <tools> · who sees results · kept until <…> · voluntary, withdraw anytime · contact <role>
- Permissions asked separately: take part · record · quote (internal / external) · contact about buying
- Opening: "Tell me about the last time you <task>."
- Follow-ups: <list> · Do not ask: <hypotheticals, pitches>

## Record card <pseudonymous id> · <date>
- Fits criteria because: <behaviour>
- Consent: sheet sent <date> · take part <y/n> · record <y/n> · quote <none / internal / external> · contact about buying <y/n> · evidence at <restricted pointer>
| what happened (facts, dates, tools, amounts) | excerpt, identifiers removed (pointer) | our interpretation |
|---|---|---|
- Current workaround and its cost: <…>
- Who pays or approves (role): <…>
- Counter-signals: <where this person does not fit the hypothesis>
- Follow-up allowed: <yes/no> · Referrals: <roles only>
```

Shown in the reply. With consent, save the guide as `.opc/docs/opc-product-<yyyymmdd>-interview-guide.md` and each card as `.opc/docs/opc-product-<yyyymmdd>-interview-<id>.md` if `.opc/` exists. Names, contact details, recordings, full notes and the key from pseudonymous id to person stay where the founder keeps them, with access limited to those who need it.

## Checks before you present it

- Every question is about past behaviour; none is hypothetical or leading.
- Excerpts carry no identifying details, point to their original, and are kept apart from interpretation.
- Consent and its scope are recorded for every card; nothing is used beyond that scope.
- No personal data in `.opc/` or in the reply.

## Stop and hand off

- Invitations, follow-ups and incentive payments: the founder sends or pays them.
- Using a quote outside the company (a page, a post): only with that permission on the card; `opc-growth` for the copy.
- Deleting material after a withdrawal: the founder approves and carries it out.
- Someone ready to buy who agreed to be contacted: `opc-sales`. Synthesis across cards: [evidence synthesis](./evidence-synthesis.md).

Sources: [GOV.UK Service Manual: using in-depth interviews](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews) · [GOV.UK Service Manual: getting users' consent for research](https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research) · [GOV.UK Service Manual: finding participants for user research](https://www.gov.uk/service-manual/user-research/find-user-research-participants)
