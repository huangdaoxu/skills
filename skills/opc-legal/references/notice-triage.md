# Notice triage

Use when: a legal letter, demand, cease-and-desist, infringement or takedown notice, platform strike, regulator message or court document arrives, even as a forward, a screenshot or a phone call. Not for: an ordinary customer complaint, which is `opc-support`; negotiating a contract is [contract review](./contract-review.md).

## Inputs

- Whatever has arrived so far: the original with headers and attachments, or a forward, screenshot or note of a call. Step 1 does not wait for the original.
- When and how it arrived (date, time, time zone, channel), who has seen it, and which entity, account or content it names.
- Ask if missing: what has already been said or done in response; whether a listing, account, payout or user content is already affected; whether the founder has a lawyer in that jurisdiction.

## Steps

1. Alert the founder now, in a few lines: what arrived, who it claims to come from, what it says is at stake, and that it needs a lawyer today. At the same time prepare a referral pack the founder can send to a lawyer in the relevant jurisdiction, even if the original, some pages or the sender's identity are still unverified. Every notice takes this route; none is parked for later. If the founder has no lawyer there, finding one is the first task: note the jurisdiction and the subject for that search.
2. Send nothing. This workflow gives nothing to anyone, counsel included: no reply, acknowledgement, apology, payment, signature, takedown, restoration, counter-notice or offer. It prepares drafts and pointers; the founder decides what goes to whom, after speaking to counsel.
3. Preserve. Keep the original exactly as received and record where it is stored. List what could be lost soon (rotating logs, content due for deletion, expiring chats, a platform page that will close) with the date it would go. If keeping it needs a change to production or a vendor setting, write the exact change (system, setting, from → to, who applies it) and put it to the founder for urgent approval. Do not edit, move or remove disputed material.
4. Record each time fact separately: when it was received here, with time zone; the sender's claimed date and time zone; any date the sender demands; the process it names, if any (court, regulator, platform policy, a takedown process such as the US one under section 512); missing pages or attachments; prior responses; referral status. The deadline field stays empty until counsel confirms it.
5. Check the sender without contacting them: look up the firm, platform or authority on its official site, or sign in to the platform account directly. Never use links, phone numbers or payment details from the message. Record what was checked and what it showed. Any contact with the sender waits for counsel.
6. Separate three lists, with page references: what they claim and demand; facts we can check in our own records, each with a pointer; unknowns.
7. Notices about content users posted on a service you host: the US Copyright Office describes a takedown process in which a provider acts expeditiously after a compliant notice. Prepare for the founder, the same day, a pointer to the item, where it is hosted and an alias for the uploader; the founder decides what to disclose to counsel. Removing or restoring anything waits for the founder's approval on counsel's advice; if access is disabled, a preserved copy is kept first, as in step 3.
8. A claim of a data breach or security issue: a handoff to `opc-ops` at once, and a note in the founder's alert that the same-day call with counsel should ask whether any notification clock is running. Without `opc-ops`, give the founder the preservation proposal from step 3 and the list of affected systems.
9. Interim steps the founder takes with counsel (temporarily unpublishing an item, pausing a campaign): record what was done, when, by whom and on whose advice, in neutral words. How it is described to anyone else, and what it means, is for counsel.
10. Prepare the [counsel brief](./counsel-brief.md) for the founder. Keep the circle small: only people who need to know.

## Output

```markdown
## Notice card <matter id> · founder alerted <date time zone>
- Referral pack: <ready | sent by founder on date | lawyer still being found> · Jurisdiction: <…>
- From (as claimed): <role alias> · Checked without contact: <how, result> · Addressed to: <entity alias>
- Original kept at: <pointer> · Missing pages or attachments: <…>
- At risk of loss: <what, by date> · Preservation change proposed: <system, setting, from → to> · Approved: <who, when | pending>

| time fact | value | source |
|---|---|---|
| received here | <date time zone> | <pointer> |
| sender's claimed date | <date time zone> | <page> |
| date the sender demands | <date> (their claim) | <page> |
| process named | <court, regulator, platform, takedown, none or unclear> | <page> |
| deadline confirmed by counsel | <empty until confirmed> | <advice pointer> |

| claim or demand (page) | our records (pointer) | unknown |
|---|---|---|

- Prior responses: <none | what, when, by whom> · Interim steps: <none | what, when, by whom, on whose advice>
- Sent: nothing · Next: counsel brief to the founder by <date>
```

Show the card in the reply. Names, quotes and the letter itself stay where the original is kept or where counsel says. If `.opc/` exists, offer a shared-record version holding only the matter ID, role aliases, page pointers, dates and status, as `.opc/docs/opc-legal-<yyyymmdd>-notice-<matter-id>.md`, under the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing. Without `.opc/` or a yes, nothing is written.

## Checks before you present it

- The founder was alerted before any analysis, and the referral pack is ready even if the original is incomplete.
- Nothing was given or sent to anyone, and no draft is marked ready to send.
- Every date from the message is labelled as the sender's; the counsel-confirmed deadline is empty unless counsel confirmed it.
- Preservation changes are proposals naming a system and setting, not actions taken.
- Claims and facts sit in separate columns, each fact with a pointer. The shared-record version contains no names, quotes or personal data.

## Stop and hand off

- Replies, payments, takedowns, restorations, counter-notices, settlements, any contact with the sender, and anything shared with counsel: the founder decides and acts, with a lawyer in the relevant jurisdiction.
- Data breach or security claims: `opc-ops` at once; the founder contacts counsel the same day.
- Customer-facing statements: `opc-support` drafts them after counsel agrees the wording; the founder sends.

Sources: [UK Civil Procedure Rules: Practice Direction on pre-action conduct](https://www.justice.gov.uk/courts/procedure-rules/civil/rules/pd_pre-action_conduct) · [U.S. Copyright Office: notice and takedown](https://www.copyright.gov/512/)
