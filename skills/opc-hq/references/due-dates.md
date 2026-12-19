# Due dates

Use when: the founder asks what is coming due, another skill hands over a date (a contract renewal, a filing, a domain), or `.opc/calendar.md` needs adding to or cleaning up. Not for: working out what a legal or tax deadline actually is; that is `opc-legal` or `opc-finance`, and in the end a professional.

## Inputs

- `.opc/calendar.md` if it exists; otherwise build the list in the reply.
- Dates handed over by other skills: `opc-legal` obligations (renewal, notice and delivery dates from signed documents), `opc-finance` tax calendar, `opc-ops` certificates, app store memberships and service renewals, and `revisit when` dates from `decisions.md`.
- `company.md` tools and vendors, to find renewals nobody has recorded.
- The founder's warning windows (days before each `type`) from the latest due-dates review in `.opc/docs/`. Ask if there is none, and which markets apply.

## Steps

1. Collect candidates from every input above. For vendors, read the renewal date and payment method on the vendor's billing page. An expiring card is a risk to flag, not proof of a lapse (a processor may update a replaced card automatically): check the vendor's renewal status, receipt and any scheduled retry before proposing another payment.
2. Give every row a `source link` where the date can be re-checked: the authority's own calendar or notice, a vendor billing page, or a pointer to the signed document. Official dates move for weekends and holidays, so link the page rather than copy the date once. Without a source, `status` is `to-verify` and the row goes to its owner skill.
3. A date stated by the other side (in a letter, an invoice, an email) is a claim: record it as `to-verify` with `opc-legal` or `opc-finance` as owner, never as the legal deadline.
4. Merge duplicates. If two sources give different dates for the same item, keep both rows, mark the conflict in `item`, and ask the owner skill; do not pick one.
5. Recurring items: keep only the next occurrence and write the rule in `item` ("annual report, due each year in <month>, per <source>"). When it is `done`, propose the next occurrence.
6. Each row names an `owner skill` and an action specific enough to start ("renew example.com at <registrar>; card on file expires <month>").
7. Set `status` in this order before sorting:
   - `done` only with a pointer to a receipt, a filing confirmation or the vendor's confirmation that the renewal went through, added to `source link` after the date's source. A notice that a charge or deadline is coming is not completion.
   - Unsourced, contested or sender-only dates stay `to-verify`, even after they pass.
   - A sourced date that passed without completion evidence: ask the founder whether it was done and where the evidence is; `missed` only when it was not.
   - Everything else is `upcoming`.
8. Build the due-soon list from rows that are not `done`: first `missed` rows and passed `to-verify` rows, flagged urgent with owner and claimed date; then rows inside each type's warning window, earliest first, with the next step.

## Output

```markdown
## Due dates review <yyyy-mm-dd>
- Warning windows (founder, <date>): tax <days> · filing <days> · renewal <days> · contract <days> · review <days>

### Urgent: missed, or passed and still unverified
| date | item | owner skill | source or "claimed by <sender>" | next step |
|---|---|---|---|---|

### Due soon (inside the warning windows)
| date | item | type | owner skill | next step | status |
|---|---|---|---|---|---|

### Proposed rows for `.opc/calendar.md`
| date | item | type | market | source link | owner skill | status |
|---|---|---|---|---|---|---|

### Conflicts and unsourced dates
- <item>: <date A from source A> vs <date B from source B> → <owner skill>
```

Shown in the reply. With consent, save as `.opc/docs/opc-hq-<yyyymmdd>-due-dates.md` if `.opc/` exists; calendar rows are written only after a yes on them.

## Checks before you present it

- Every date has a source link or is `to-verify`.
- No date from a counterparty's letter is presented as a legal deadline.
- No row is `missed` without a sourced date and the founder's word that it was not done; none is `done` without a pointer to its evidence.
- Warning windows are the founder's numbers, not defaults.

## Stop and hand off

- Writing rows to `.opc/calendar.md` needs the founder's yes.
- Paying a renewal, filing a return or sending a notice is the founder's action; prepare the draft or the link only.
- Tax dates: `opc-finance`, confirmed by the accountant. Other filings, contract and legal dates: `opc-legal`, confirmed by a lawyer when they matter.

Sources: [IRS Publication 509: Tax Calendars](https://www.irs.gov/publications/p509) · [国家税务总局办公厅：关于明确 2026 年度申报纳税期限的通知](https://fgk.chinatax.gov.cn/zcfgk/c102424/c5245729/content.html) · [Stripe Docs: automatic card updates](https://docs.stripe.com/payments/cards/overview#automatic-card-updates)
