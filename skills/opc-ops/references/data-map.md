# Map data and check a vendor

Use when: the founder needs to know what data leaves the product, how long copies last or what evidence supports a vendor questionnaire. Not for: legal grounds, contract interpretation or cross-border approval, which go to `opc-legal` and counsel.

## Inputs

- Read authorised architecture notes, retention settings, data inventories and vendor documents. Find supplier names in `.opc/company.md` or the project's configuration inventory.
- Ask only if missing. Which task or integration is changing? What categories of data are involved? Who can verify actual settings and destinations?
- Use categories and redacted evidence only. Leave unknown locations and retention periods unknown.

## Steps

1. Start with one real task. List each category collected, where it comes from, why it is needed and whether the task could run without it.
2. Follow the data from input to each store, processor and recipient. Add separate entries for analytics, model providers, support exports, logs and backups where present.
3. For each copy record who can read it, the region, what starts the retention period and what happens when it ends. Keep active data and backup expiry separate.
4. Compare the intended flow with current settings and dated operational evidence. Mark a policy promise without an observed control as unverified.
5. For a vendor, match the actual product and plan to its terms, processing locations, downstream recipients, retention, reuse and exit provisions.
6. Check what the product really sends against the fields the vendor needs. Suggest removing unnecessary fields or testing with synthetic input before sharing real data.
7. Trace a deletion or account closure through downstream copies. Record where return, deletion or expiry can be verified and which copies remain.
8. For each questionnaire answer, classify it as supported, partial, unknown or inapplicable. Cite the dated evidence or explain the missing test.
9. Rank unresolved flows by sensitivity, reach and difficulty of reversal. Name the owner and the change that should trigger another review.

## Output

```markdown
## Data map <journey and version>
- Scope: <task and systems> · evidence: <sources and dates> · assumptions: <limits>

### Flow <category>
- Source: <where collected> · purpose: <task> · minimum fields: <categories>
- Destination: <system, recipient and region> · readers: <roles> · copies: <logs, exports or backups>
- Retention: <start, duration and basis> · exit: <deletion, return or expiry evidence>
- Expected control: <policy> · observed: <setting or operation and date> · gap: <difference>

### Vendor <service and plan>
- Terms: <version and pointer> · recipients: <downstream services> · reuse: <evidence or unknown>
- Alternative: <smaller scope or no transfer> · open question: <who must confirm what>
- Draft answer: <claim, evidence status and limit> · revisit when: <change or date>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-data-<task>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Check whether error logs or vendor support retain data after the main record disappears.
- A supplier's assurance cannot prove the founder enabled the relevant setting.
- No personal sample, original agreement or restricted export appears in the map.

## Stop and hand off

- Pause before enabling a new transfer, exporting data, deleting a copy or submitting a questionnaire.
- Give counsel the observed flows, uncertain regions, recipient list and retention gaps. Never infer compliance from the map.
- Suspected unintended access goes immediately to the founder and security responder. Use [incident response](./incident-response.md).

Sources: [NIST Privacy Framework, Inventory and Mapping](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf#page=30) · [Irish Data Protection Commission on processor contracts](https://www.dataprotection.ie/en/faqs/responsibilities-data-controllers/what-should-be-contained-contract-between-data-controller-and-data-processor)
