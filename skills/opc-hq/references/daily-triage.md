# Daily triage

Use when: the founder starts a work session and asks what to do first, or has a few hours and must choose. Not for: planning the week, which is [weekly review](./weekly-review.md); an outage in progress goes to `opc-ops` and an incoming legal letter to `opc-legal`.

## Inputs

- From the latest triage or closing note (in `.opc/docs/`, or pasted by the founder): `covered through` per channel and the reserve the founder keeps for support and surprises.
- The channels work actually arrives on (support inbox, payment alerts, monitoring, email, chat groups) and either read access or the founder's summary of each.
- From `.opc/` if present: open rows in `tasks.md` with their `due`; items in `calendar.md`; `active` decisions and their limits.
- Ask if missing: hours available today, fixed commitments, and the reserve. If the reserve stays unknown, show net capacity as conditional ("if you keep back N h").

Money facts used here, each on its own evidence: `paid` = the processor reports success; `entitled` = access granted in your own system; `settled` = the money reached the bank. A customer saying they were charged is not `paid` until the processor's record shows it.

## Steps

1. Set the covered period per channel: from the last `covered through` to now. A channel that was not checked is a gap and is listed as one, never as "nothing new".
2. Look for red flags before planning anything. Each gets its evidence and an owner:
   - possible data exposure or a security alert → the founder now, then `opc-ops`;
   - `paid` without `entitled`, or failing payments → `opc-support`;
   - money held, a payout not `settled` when expected, a dispute or chargeback → `opc-finance`;
   - a legal letter, platform notice or regulator message → `opc-legal`; a tax authority notice → `opc-finance`; a deadline either one states is a claim;
   - more than one account failing the same way → `opc-ops`, as an incident;
   - a calendar item inside the founder's warning window, or a `to-verify` date that has passed → its `owner skill`.
3. Net capacity = hours available − fixed commitments − the founder's reserve. Use the founder's numbers; never invent the reserve. Zero or less means today is red flags only.
4. Choose one main result that fits net capacity and is tied to a red flag, a due item, an `active` decision or a goal the founder names for today. Name what will exist or be verified by the end of the session ("order 1042 has access and the fix is deployed", not "work on billing"). If it does not fit, cut its scope, not the reserve.
5. Everything else is deferred to a named date or offered to the founder to drop. A carried-over list longer than capacity is a decision the founder has not made yet; say so.
6. At the end of the session, draft a closing note: `covered through` per channel, the reserve used, what is still open, and when the next check happens. It is a new note; the morning note is not edited.

## Output

```markdown
## Daily triage <yyyy-mm-dd>
- Covered: <channel>: <from> → <to> · gaps: <channels not checked>

### Red flags
| item | evidence (per fact) | owner | next step | deadline (source, or "claimed by sender") |
|---|---|---|---|---|

- Net capacity: <available h> − <fixed h> − <reserve h, or "unknown: conditional"> = <net h>
- Main result: <what will exist or be verified> · done when: <check someone else could do>
- Deferred: <item → date> · Offered to drop: <item>
- Needs the founder: <decision, with options>

### Closing note <yyyy-mm-dd>
- Covered through: <channel: timestamp> · Reserve (founder): <h> · Still open: <items> · Next check: <when>
```

Shown in the reply. With consent, save the plan as `.opc/docs/opc-hq-<yyyymmdd>-triage.md` and the closing note as `.opc/docs/opc-hq-<yyyymmdd>-triage-close.md` if `.opc/` exists; if the name is taken, add `-2` to the slug.

## Checks before you present it

- Planned hours do not exceed net capacity.
- Every red flag has evidence and an owner; unchecked channels appear as gaps.
- No money fact is inferred from another; a reported charge is not `paid`.
- The main result has a check someone else could perform.
- Any deadline taken from a letter or email is marked as claimed, not confirmed.

## Stop and hand off

- Red flags go to their owner in the same session; this workflow does not resolve them.
- Customer replies, refunds and deploys that the plan implies stay drafts until the founder approves each one.
- A due item with no source date: mark it `to-verify` and hand it to its owner skill through [due dates](./due-dates.md).

Sources: [Shape Up: Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03) · [Google SRE: Dealing with Interrupts](https://sre.google/sre-book/dealing-with-interrupts/)
