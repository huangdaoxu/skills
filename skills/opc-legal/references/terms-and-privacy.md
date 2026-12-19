# Terms, privacy and refund policy drafts

Use when: the founder needs a first draft of terms of service, a privacy policy or a refund policy, or must update one after the product, vendors or prices changed. Not for: reviewing a contract someone else sent, which is [contract review](./contract-review.md); finding out what data the systems actually hold is the data map in `opc-ops`.

## Inputs

- From `.opc/company.md` if it exists: product, users and buyers, markets, entity name and jurisdiction, pricing pointer, tools and vendors.
- The real data flows: what personal data is collected, why, where it is stored, which vendors receive it, and whether any leaves the country. Use the `opc-ops` data map if there is one; otherwise ask for the vendor list.
- How billing works today: cycle, automatic renewal, cancellation, and what is actually refunded in practice (from support records, the payment provider's refund history, or the founder).
- Ask if missing: which markets; whether children could be users; whether AI generates content shown to users or makes decisions about them.

## Steps

1. Build a facts sheet before writing any clause. A fact nobody can confirm becomes a question, never a guess.
   - Data, per purpose: category, purpose, legal basis or consent (a question for counsel when unsure), sensitive data and whether separate consent may be needed, minors and every third party that collects or receives their data, retention and any legal duty to keep records, recipients by vendor, and cross-border transfers (sender, recipient, countries, the mechanism the vendor names).
   - Roles, per activity: the parties, who decides why and how the data is used, whose instructions apply, and whether anyone reuses it for their own purposes. Which legal role each party has is for counsel.
   - Money: billing cycle, renewal, cancellation, refunds in practice. AI: what is generated, how it is labelled, decisions about users. User content: who owns it and what may be posted.
2. Read the market file for every market in scope, [China](./cn-launch-compliance.md) and [outside China](./global-launch-compliance.md), and verify each item you rely on at its official link today.
3. Privacy policy: one section per required notice item for each market; recipients by category and by vendor; retention per data category; a working way to exercise each right (contact, how access, correction, deletion and export happen); transfers and the mechanism used. Draft the deletion and withdrawal sections from the facts sheet's legal bases, exceptions, retention duties and technical limits, and mark them for counsel. Consents that must be separate are interface work, not just text: list them for the product. Where children may be users, draft the notice to parents and list as product work a parental choice that separates collection and internal use from disclosure to third parties; mark both for counsel.
4. Terms of service: contracting entity; eligibility; accounts; acceptable use; user content and the licence needed to run the service; ownership of the product; AI output (labelling, accuracy); fees, renewal and cancellation; suspension and termination; warranty disclaimer and liability cap; governing law and disputes; how changes are notified.
5. Refund policy: what is refundable, by when and how to ask, matching what is actually refunded and what the payment provider allows. For consumers in the EU, counsel first classifies each paid product as a service or as digital content. Then test each path separately: how the consumer agrees to an early start and acknowledges what they lose; whether the service is fully performed or only started (a subscription can start without being complete); and the confirmation they receive. If counsel says an online withdrawal function applies, test that a consumer can find it, submit a withdrawal and keep a confirmation showing the date and time; counsel confirms what the function and the confirmation must contain.
6. Compare the drafts with the product as it is: data map, checkout, confirmation email, cookie banner, consent boxes, renewal, cancellation and withdrawal flow, deletion path. Each mismatch is a text fix or a product or operational change; list both and let the founder choose. A mismatch counts as fixed only after the change is approved, checked in the product, and reviewed by counsel where it touches the law.
7. Mark every clause that allocates risk or depends on local law as `[LAWYER: …]` with the specific question, in all three drafts: legal bases, sensitive data, minors and parental consent, retention, transfers and roles, liability cap, indemnity, governing law, arbitration, AI disclaimers, consumer withdrawal and refunds, automatic renewal.
8. Version each document (date, version, change summary). A material change for existing users needs a notice draft.

## Output

```markdown
## Policy pack v<version> · <yyyy-mm-dd> · markets: <cn | global | both>
### Facts sheet
| data category | purpose | basis / consent | sensitive or minors | retention (legal duty?) | recipients (vendor) | transfer: to whom, where, mechanism |
|---|---|---|---|---|---|---|

| activity | parties | who decides purposes and means | whose instructions | own reuse? | role: question for counsel |
|---|---|---|---|---|---|

- Billing: <cycle, renewal, cancellation, refunds in practice> · AI features: <…>

### Drafts (each with [LAWYER: …] markers)
- Terms of service: <draft>
- Privacy policy: <draft, one section per notice item>
- Refund policy: <draft>

### Product and operational changes needed
| change (consent box, label, withdrawal or deletion path) | why | acceptance example |
|---|---|---|

### Questions for the lawyer
1. <most consequential first>

### Change summary for existing users (if material)
<draft notice>
```

Give the pack in the reply. If `.opc/` exists, offer to save a summary as `.opc/docs/opc-legal-<yyyymmdd>-policies.md`: version and date, markets, where each draft is kept, the open `[LAWYER: …]` topics and the product changes list; never the full draft texts or any customer personal data. The save follows the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing. Drafts stay where the founder keeps them; published texts live in the product repository or CMS, not in `.opc/`.

## Checks before you present it

- Every data category and vendor in the facts sheet appears in the privacy policy.
- No sentence promises what the product does not do ("we never share data" while analytics runs).
- All three drafts carry `[LAWYER: …]` markers; no draft states a legal basis, role or classification as settled.
- No claim of being "compliant" with any law; each market item relied on was checked at its official link today.

## Stop and hand off

- Publishing or changing a policy is the founder's decision on the exact version; a lawyer reviews it before it binds paying customers.
- Data flows that differ from the policy: `opc-ops`. Refund amounts and processor rules: `opc-finance`. Consent, withdrawal and labelling changes: the coding agent, with acceptance examples.

Sources: [European Commission: principles of the GDPR, information to be given](https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr_en) · [Personal Information Protection Law of the PRC (CAC copy)](https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm) · [Your Europe: guarantees and returns](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm)
