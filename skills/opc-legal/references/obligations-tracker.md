# Obligations tracker

Use when: a contract, order form, licence or set of terms has been signed or accepted and its dates and duties must be tracked, or the founder asks when something renews or can be cancelled. Not for: reviewing an unsigned draft, which is [contract review](./contract-review.md); tax dates belong to `opc-finance`.

## Inputs

- A pointer to the signed or accepted version, with every attachment and amendment.
- The founder's warning window for contract dates: how many days ahead they want a reminder. Ask for it; do not assume one.
- Ask if missing: which version was actually signed and when; where the original is kept; the warning window.

## Steps

1. Confirm the version with the founder: signed or accepted, effective date, and the order of precedence the document states between main terms, order forms and schedules. A draft never feeds this tracker.
2. Extract each obligation as one row: who owes what to whom, the clause and page, and these dates kept apart:
   - stated date: exactly as written, if the clause gives one;
   - trigger: the event that starts a period (delivery, invoice, notice received), with time zone and where its date will be evidenced;
   - proposed calculation: your reading of the period, labelled as yours;
   - internal reminder: the deadline minus the founder's warning window;
   - counsel-confirmed deadline: empty until counsel confirms.
3. A reading that depends on interpretation (business days, "received" versus "sent", month ends, time zones, which notice address applies) stays `to-verify` until counsel confirms it. The founder can confirm facts, such as which version was signed, but not the legal reading.
4. Record how notices must be given (address, email, portal, form) exactly as the clause states, and what the clause treats as completion (sent, delivered, received, acknowledged). The evidence kept later must match that wording.
5. Calendar rows: one row per actionable cutoff. A renewal date and the earlier last day to give notice of non-renewal are two rows. `date` holds that cutoff's due date, not the reminder; the reminder date goes in `item`. `type` is `renewal` or `contract`; `source link` points to the signed document and clause. `status`: any unresolved reading keeps the row `to-verify`. Otherwise the row is `upcoming` when the clause states the date and the founder has confirmed the signed version, or when counsel has confirmed the calculation, with the trigger and the advice pointer recorded on the row.
6. An obligation whose trigger has not happened yet (acceptance after a delivery not yet made) gets no calendar row. Hold it as a task naming the event to watch for, and propose the row once the event date is known.
7. Recurring obligations: the tracker keeps every past period with its evidence; the calendar holds only the next occurrence.
8. Amendments and new versions: add new tracker rows and keep the old ones in the tracker with the period they applied to; the calendar holds only the current version's next dates.
9. Completion: draft the notice or deliverable here; sending it is the founder's action. A row becomes `done` only when the founder approves evidence that matches the clause (a delivery receipt where the clause requires receipt), with its pointer added to `source link`.

## Output

```markdown
## Obligations: <counterparty alias> · <document, version, signed date> · <yyyy-mm-dd>
- Original kept at: <pointer> · Precedence: <as stated> · Warning window: <founder's days>

| obligation | owed by → to | clause / page | stated date | trigger (time zone) | proposed calculation | internal reminder | counsel-confirmed deadline (advice pointer) | notice method | completion the clause requires | status | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|

### Proposed rows for `.opc/calendar.md`
| date | item | type | market | source link | owner skill | status |
|---|---|---|---|---|---|---|

### Waiting for an event (tasks, not calendar rows)
- <obligation>: starts when <event>; watch <where>

### Readings to confirm with counsel
- <clause>: <ambiguity>
```

Show the table and the proposed rows in the reply. If `.opc/` exists, offer to save the table as `.opc/docs/opc-legal-<yyyymmdd>-obligations-<slug>.md`, with aliases and clause pointers rather than contract text, and to update `.opc/calendar.md` and `.opc/tasks.md` themselves, never a suffixed copy. Where a row for the same obligation and cutoff already exists, show its replacement (old row → new row) so that no superseded date stays in the calendar; add a row only when none exists. Each write follows the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing. Without `.opc/`, the proposed rows stay in the reply for the founder's own calendar.

## Checks before you present it

- Every row cites a clause in the confirmed signed version, not a draft.
- Stated, computed and counsel-confirmed dates sit in separate columns; nothing computed is shown as confirmed.
- No row is `upcoming` while a reading for it is unresolved; a counsel-confirmed calculation carries its trigger and advice pointer.
- Each actionable cutoff has its own calendar row, with its due date in `date`; a changed cutoff replaces its existing row instead of adding a second one.
- Every notice obligation records the required method and what counts as completion.
- Nothing is `done` without founder-approved evidence that matches the clause.

## Stop and hand off

- Sending a cancellation, non-renewal or other notice is the founder's action, on a draft prepared here.
- Ambiguous deadlines and notice clauses: a lawyer.
- Payments owed or due: `opc-finance`. Deliverables owed: whoever delivers them. Calendar upkeep and reminders: `opc-hq`, or the founder's own calendar if it is not installed.

Sources: [UK Government: initial guidance for new contract managers](https://www.gov.uk/government/publications/civil-service-helping-you-with-managing-suppliers-and-contracts/initial-guidance-and-signposting-for-new-in-role-contract-managers-html)
