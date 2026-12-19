# Contract review

Use when: the founder receives a contract or a redline (customer agreement, order form, data processing agreement, vendor terms, contractor agreement or NDA) and wants to know what changed and what it means for the business. Not for: an incoming claim or demand, which is [notice triage](./notice-triage.md); drafting your own public terms is [terms and privacy](./terms-and-privacy.md).

## Inputs

- The complete document: every schedule, order form, policy and document incorporated by reference, and the version history if this is a redline.
- The baseline to compare with: your standard terms, the previous version, or the founder's must-haves and deal-breakers.
- Deal context from the founder or `opc-sales`: price, term, what was promised, who signs.
- Ask if missing: the baseline; when the other side wants an answer (record it as their claim); what the founder will not accept.

## Steps

1. Lock the version: file name, date, version, who sent it and how; the parties exactly as written (your contracting entity, the right counterparty); every attachment and incorporated document. List anything missing first, and do not review an incomplete set as if it were complete.
2. Compare clause by clause with the baseline: added, deleted, changed. Check definitions and cross-references; a changed definition changes every clause that uses it.
3. For each change, write the business effect in plain words:
   - money: price, payment terms, late fees, credits, refunds, most-favoured pricing;
   - delivery: scope, service levels, acceptance, support hours;
   - term: renewal, notice periods, termination for convenience, what survives;
   - data: processing terms, security duties, breach-notice timing, audit rights, data location;
   - IP: deliverables, licences granted, feedback, open-source components;
   - risk: liability cap, exclusions, uncapped items, indemnities, insurance;
   - law: governing law, courts or arbitration, assignment and change of control, exclusivity, non-solicitation.
4. Split every item into a business question for the founder (can we deliver this, can we afford this) or a legal question for counsel (what it means, whether it holds). Do not answer legal questions.
5. Contractor, outsourcing and licence-in agreements: record facts, not ownership.
   - What the text says about the work product: assignment or licence wording, its scope and exclusions, when it is said to take effect (signature, payment, delivery), and whether both sides signed.
   - Facts counsel needs to classify the relationship: who directed the work, contractor or employee status, where each party is based, and what was delivered before any written agreement existed.
   - Third-party and open-source parts the contractor included; handover items (source, credentials, documentation).
   - Questions for counsel: how each relevant jurisdiction classifies the relationship, whether the wording is express and signed in the form that law requires, what the assignment covers and excludes, and what to do about work delivered before signature. Jurisdiction-specific rules are in the market files. No line states who owns the work.
6. Dates and duties: list each in the review with its clause. While the document is a draft, they stay here. Once the founder confirms which version was actually signed or accepted, pass that version's dates to the [obligations tracker](./obligations-tracker.md).
7. Draft suggested redlines with a one-line reason each. Sending, accepting and signing are the founder's actions.

## Output

```markdown
## Contract review: <counterparty alias> · <document, version> · <yyyy-mm-dd>
- Status: <draft | redline | signed version confirmed by founder on date>
- Parties as written: <…> · Our entity correct: <yes/no> · Missing documents: <…>
- Other side's requested response date: <date> (their claim)

| clause / page | baseline | proposed | business effect | question for founder | question for counsel |
|---|---|---|---|---|---|

### Work product and IP (contractor, outsourcing, licence-in)
- What the text says: <clause pointers> · Signed by both: <yes / no / unknown>
- Facts for classification: <…> · Open-source and third-party parts: <…> · Questions for counsel: <…>

### Suggested redlines (drafts for the founder)
| clause | change | reason |
|---|---|---|

### Dates and duties found (not tracked until a signed version is confirmed)
| what | when or trigger | clause |
|---|---|---|
```

Give the review in the reply; the contract itself stays where it is kept. If `.opc/` exists, offer a shared-record version holding the matter ID, counterparty alias, clause and page pointers, the kind of change and a one-line business effect, without clause text, personal names or confidential figures, as `.opc/docs/opc-legal-<yyyymmdd>-contract-<slug>.md`, under the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing.

## Checks before you present it

- The document set is complete, or the gaps are listed at the top.
- Every change in the redline appears in the table; definitions were checked.
- No row says a clause is legally fine or states who owns the work; legal points are questions.
- Draft dates stay in the review; only a founder-confirmed signed version feeds the obligations tracker.

## Stop and hand off

- Sending redlines, accepting terms and signing are the founder's actions.
- The founder takes anything in the counsel column to a lawyer before replying; uncapped liability, exclusivity, ownership of work product and data-processing terms always need that. This workflow sends nothing to anyone.
- Price or payment-term exceptions: `opc-finance`, with `opc-sales` for the customer conversation.

Sources: [business.gov.au: prepare a contract with a contractor](https://business.gov.au/people/contractors/prepare-a-contract) · [U.S. Copyright Office: Works Made for Hire](https://www.copyright.gov/circs/circ30.pdf) · [Computer Software Protection Regulations (gov.cn)](https://www.gov.cn/zhengce/2013-02/08/content_2602615.htm)
