# Counsel brief

Use when: the founder is about to consult a lawyer about a notice, a dispute, a contract or a compliance question and wants the paid time spent on judgement, not on fact-finding. Not for: deciding the legal answer, which is the lawyer's job; a notice that has just arrived starts in [notice triage](./notice-triage.md).

## Inputs

- The matter's working papers as pointers: notice card, contract review, launch check or obligations table.
- The founder's goal and limits: the outcome that matters, what they will not accept, the budget for legal fees.
- Ask if missing: which decision the founder needs to make; which jurisdiction or jurisdictions; the latest date the advice is still useful.

## Steps

1. Summary in one paragraph: who is involved (by role), what happened, what is at stake (money, a product, an account, a market), and the decision the founder needs.
2. Parties by role alias in the brief (claimant, platform, our entity, contractor), with jurisdiction and the agreements between them. Put the exact legal names the lawyer needs for a conflict check on a separate conflict-check list for the founder to hand over; that list is never saved under `.opc/`.
3. Timeline: each event dated with its time zone and a pointer to the document that shows it. Mark events known only from the other side's account.
4. Evidence index: one row per document with an id, date, description, where the original is kept and who has seen it. Mark which documents you propose to share; the founder decides what is sent, how and when. Restricted material is listed, not attached.
5. Three lists: what we know (with evidence), what we assume, what we do not know.
6. Questions in priority order, time-critical first: preservation, deadlines, whether and how to respond, then the rest. Write each so it can be answered: yes or no, or a choice between named options.
7. Options the founder sees, each with its business cost and side effects. Leave legal merit to the lawyer.
8. Practicalities: decision-maker, budget, preferred format and language, when an answer is needed.
9. After the consultation: record the date, the adviser's role and where the advice is kept; the advice itself stays where the lawyer recommends. Decisions become tasks and dates only through the founder.

## Output

```markdown
## Brief for counsel: <matter id> · <yyyy-mm-dd>
Summary: <roles, what happened, stakes, decision needed>
Jurisdiction(s): <…> · Advice needed by: <date> · Budget: <founder's figure> · Decision-maker: founder

### Parties (aliases; names are on the separate conflict-check list)
| alias | role | jurisdiction | agreements |
|---|---|---|---|

### Timeline
| date (time zone) | event | source | known from |
|---|---|---|---|

### Evidence index
| id | date | document | original kept at | seen by | propose to share? |
|---|---|---|---|---|---|

### Known / assumed / unknown
- Known: <…> · Assumed: <…> · Unknown: <…>

### Questions, most urgent first
1. <question answerable yes/no or by option>

### Options we see
| option | business cost | side effects |
|---|---|---|

### After the consultation
- Advised by <role> on <date> · Advice kept at <pointer> · Decisions: <…>
```

Give the brief and the conflict-check list in the reply. The founder decides whether, when and how either reaches a lawyer; this workflow sends nothing. Both are kept where the founder keeps legal files, or where counsel recommends. If `.opc/` exists, first ask the founder to confirm it is private (not in a public repository or one that contractors can read). Then offer a shared-record version holding only the matter ID, aliases, dates, pointers and question topics, as `.opc/docs/opc-legal-<yyyymmdd>-brief-<matter-id>.md`, under the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing. Otherwise nothing is written.

## Checks before you present it

- Every timeline row has a source or is marked as the other side's account.
- The first questions are the time-critical ones.
- No legal conclusion and no view on legal merit.
- Names appear only on the conflict-check list; documents are proposed for sharing, never attached or sent.

## Stop and hand off

- Choosing, engaging and paying a lawyer, and sending any document to one, are the founder's actions.
- The lawyer's advice is the founder's to act on. Follow-up work goes to the skill that owns it (`opc-finance` for amounts, `opc-ops` for systems, `opc-support` for customers), or to the founder as a manual step if that skill is not installed.

Sources: [Legal Aid NSW: legal advice appointments](https://www.legalaid.nsw.gov.au/getting-a-lawyer/legal-advice-appointments) · [Legal Aid WA: tips for hiring a private lawyer](https://www.legalaid.wa.gov.au/find-legal-answers/about-law/tips-hiring-private-lawyer)
