# Prepare the month for an accountant

Use when: the founder needs source records, balance checks and unresolved questions for month-end. Not for: closing the official books or filing a return, which requires the authorised professional.

## Inputs

- Read the entity and record locations in `.opc/company.md` or the project. Collect last period's closing figures, open items and authorised summaries for the current month.
- Ask only if missing. Which entities and accounts are in scope? What is the cutoff and zone? Who may receive which material?
- Without a prior close, mark the opening unverified. If a due date may be near, surface it for professional confirmation now.

## Steps

1. List expected sources by entity. Include sales, cancellations, subscription changes, processor activity, refunds, disputes, bank records, supplier bills, invoices and relevant agreement versions.
2. Record each source's location, covered dates, version, currency and missing intervals. Keep the originals with their custodian.
3. Compare each opening balance with the previous close on the same basis. Record later edits and the evidence for each difference.
4. For each account, compute opening plus inflows less outflows. Compare with the recorded close. Reconcile processor and bank accounts separately using [reconciliation](./reconciliation.md).
5. Pair transfers by reference. Flag conversions, reserves, prepayments, annual subscriptions and refunds crossing the cutoff for the accountant.
   List business expenses the founder paid personally, including cloud, model and domain charges. Match any reimbursement to the original item. Mark missing receipts separately and keep personal payments out of company bank movements.
6. Carry forward every unresolved item with its original date, age, amount and next check. Do not reset the age when the month changes.
7. Turn uncertain classifications and filing issues into questions with an evidence pointer and the decision affected. Check the [mainland](./cn-entity-and-tax.md) or [overseas](./global-entity-and-tax.md) checklist for the relevant authority.
8. Propose the next calendar entry. Use `to-verify` without a checkable source, `upcoming` for a confirmed future date and `missed` for an unmet deadline. Mark `done` only with a receipt or confirmation. Write to `.opc/calendar.md` only if `.opc/` exists and the founder approves. Otherwise keep the table in the reply.
9. After the authorised professional responds, record their answer, the founder's decision and where proof lives. Verify a filing receipt and payment evidence separately.

## Output

```markdown
## Month-end pack <entity and period>
- Cutoff: <time and zone> · recipient: <authorised role> · disclosure: <scope or pending>
- Source: <type and pointer> · version: <date> · coverage: <period and currency> · missing: <items>

### Balance <account alias and currency>
- Opening: <amount and prior close> · movement: <inflows less outflows>
- Computed close: <amount> · recorded close: <amount> · difference: <amount and evidence>
- Prior corrections: <reason and version> · assumptions: <limits>
- Owner-paid expense: <purpose, amount and currency> · receipt: <pointer or missing> · reimbursement: <reference or outstanding>

### Open item <alias>
- First seen: <date and age> · amount: <currency and value> · evidence: <location>
- Question: <decision for adviser> · next check: <owner and date> · response: <pending or pointer>
- Decision: <what the founder agreed> · filing receipt: <pointer or open> · payment: <separate evidence>
- Calendar proposal: <next occurrence or none>

| date | item | type | market | source link | owner skill | status |
|---|---|---|---|---|---|---|
| <YYYY-MM-DD> | <obligation and recurrence> | <tax or filing> | <cn or global> | <authority or missing> | <responsible skill> | <state> |
```

With consent, save as `.opc/docs/opc-finance-<yyyymmdd>-month-end.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Every prior exception has evidence of closure or remains visible.
- Check for an omitted account, a transfer counted as income or a refund deducted twice.
- An approved disclosure covers only the listed recipient and versions. The pack contains no originals.

## Stop and hand off

- The founder approves each disclosure. An accountant or tax adviser confirms treatment, forms and dates.
- Leave filing, signing and payments to authorised people. Keep any missing receipt open.
- Pass confirmed dates to `opc-hq` and cash effects to the [cash forecast](./cash-forecast.md).

Sources: [Stripe balance report](https://docs.stripe.com/reports/balance) · [Australian Government cash flow guide](https://business.gov.au/finance/cash-flow/set-up-a-cash-flow-statement) · [IRS recordkeeping](https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping)
