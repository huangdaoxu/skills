# Launch compliance check

Use when: before a launch, a new market, or a feature that adds personal data, payments, AI-generated content, recommendations, user content or marketing messages, the founder wants to know which rules apply and what must be done first. Not for: making the filings, which the founder or an appointed agent does; security controls and data flows in the systems are `opc-ops`.

## Inputs

- Product form (website, app, mini program, API), launch date, the exact countries or states of launch, and the entity for each, from `.opc/company.md` or the founder.
- Features at launch: accounts and personal data, payments, AI generation or chat, recommendations or ranking, user-generated content, marketing messages, users who may be minors.
- Vendors and where they run: hosting, model APIs, analytics, email, support tools.
- Ask if missing: which markets exactly; the launch date; which features ship on day one.

## Steps

1. Record the scope first: the exact launch jurisdictions; for each feature, the company's part in it (builds and provides an AI system, deploys someone else's, hosts content users post, processes data for business customers); and which jurisdictions or features the market files do not cover.
2. Answer every trigger with yes, no or unknown and a reason. Unknown opens research, not a verdict: look for the rule, and if the evidence or the classification is still missing, mark the item `unclear` with the source attempted, the question, its owner, the next check date and whether the launch depends on it.
3. For each yes, open the routed item in [China](./cn-launch-compliance.md) or [outside China](./global-launch-compliance.md), then its official link, and confirm it today. A page that will not open makes the item `unclear`, with the attempt recorded. The market files are dated leads, not the rule.
4. Give every applicable item a status: done (evidence pointer), in progress, not started, not applicable (reason), or unclear (as in step 2).
5. Work back from the launch date: what must exist before the service goes live, what is due within a period after launch, and the lead times the authority or provider states. If an item cannot be finished in time, the choices are a later launch, cutting the feature, or launching without that market; the founder chooses.
6. Documents: terms, privacy and refund policies for each market through [terms and privacy](./terms-and-privacy.md).
7. Product changes the rules require (consent screens, AI labels, cookie handling, deletion and export paths, unsubscribe links, displayed filing numbers): write one acceptance example per output and channel, for instance the label in the interface, in an exported file and in a shared post.
8. Marketing messages: before anything is drafted, record per country and channel the recipient type (individual or business), the purpose, the permission evidence, objections and opt-outs, and the suppression test proposed. A channel no market item covers, such as texts, calls or direct messages in the US, stays `unclear` until counsel answers. `opc-growth` or `opc-sales` drafts the messages for the founder's approval.
9. Gate: legal prerequisites (a filing, licence, registration or consent needed before the service runs) stay blockers until done with evidence, or until counsel or the authority confirms in writing that one does not apply. An open prerequisite is never moved into accepted risk. A payment provider's prohibition is separate: that payment route stays blocked until the product changes or the provider itself confirms in writing that the actual account and market are eligible; counsel or an authority cannot clear it. For a restricted category, record the review the provider requires and its result. Business risks the founder accepts, such as a pending trademark application, are listed separately with name and date.
10. Recurring items (renewals, filing changes, review dates): propose calendar rows, through `opc-hq` if it is installed, otherwise as a list in the reply for the founder's own calendar.

## Output

```markdown
## Launch compliance · <product> · launch <date> · jurisdictions <list>
- Our part per feature: <…> · Not covered by the market files: <jurisdictions or features>

### Triggers
| trigger | yes / no / unknown | reason | routes to |
|---|---|---|---|
| website or app served in mainland China | | | CN: website filing, public-security filing |
| paid information service in mainland China | | | CN: paid information services |
| app or mini program in mainland China | | | CN: app filing; store rules via `opc-ops` |
| recommendation, ranking or push to users | | | CN: algorithm filing |
| AI generates text, images, audio or video, with your own model or a model API | | | CN: generative AI, AI content labels · EU AI Act transparency |
| people talk or chat with an AI system, even if nothing is published | | | EU AI Act transparency · CN: generative AI |
| emotion recognition, or sorting people by biometric data | | | EU AI Act transparency · CN: personal information · counsel before building |
| users post, upload or share content that others see, AI-generated or not | | | CN: AI content labels (platform part) · US copyright notices · other markets: research, then counsel |
| personal data, including sensitive data | | | CN: personal information · privacy notice |
| users who may be children | | | CN: personal information · US children's privacy · California |
| personal data leaving its country (vendors, model APIs) | | | CN: data export · EU transfers |
| people in the EU targeted or monitored | | | GDPR scope, EU representative, privacy notice |
| cookies or similar identifiers on EU users' devices | | | cookie consent |
| vendors or business customers handle personal data | | | who decides and who acts for whom |
| users in California or elsewhere in the US | | | California · US children's privacy · US email · US accessibility |
| selling online to consumers in the EU | | | EU withdrawal · EU accessibility |
| marketing emails, texts or direct messages | | | step 8 record · CN: commercial electronic messages · US email (email only) · EU marketing messages |
| accessibility of the website or app | | | CN: accessibility · EU accessibility · US accessibility; testing via `opc-usability` |
| payments through a processor | | | payment processors' prohibited and restricted businesses; eligibility only from the provider |
| open-source code, fonts, images, datasets, AI assets, brand name or logo | | | licences and assets workflow · CN: trademarks |
| code written by contractors or outsourced | | | CN: software copyright · contract review workflow |
| a jurisdiction or feature not covered above | | | research, then counsel; `unclear` until answered |

### Items
| item (market file) | verified at official link on | status | evidence, or unclear: source tried · question · owner · next check · launch depends? | must be done by |
|---|---|---|---|---|

### Product changes required
| change | rule it comes from | output and channel | acceptance example |
|---|---|---|---|

### Marketing channels (recorded before any draft)
| country | channel | recipient type | purpose | permission evidence | objections, opt-outs | suppression test | status |
|---|---|---|---|---|---|---|---|

### Gate
- Legal prerequisites still open (blockers): <item, owner, date>
- Payment routes blocked by a provider's rule: <route, provider, what unblocks it: product change or the provider's written confirmation for this account and market>
- Restricted categories: <provider, review required, result>
- Business risks accepted by the founder: <risk, date>
- Proposed calendar rows: <…>
```

Give it in the reply. If `.opc/` exists, offer to save it as `.opc/docs/opc-legal-<yyyymmdd>-launch-check.md`, under the `.opc/` write rule in this skill's stop points: free name first, exact preview, the founder's yes, re-read just before writing.

## Checks before you present it

- Every trigger is answered; every unknown has research recorded or an `unclear` entry with an owner and a next check.
- Every applicable item has evidence dated today from its official link, or an `unclear` entry with the failed attempt, owner, launch dependency and next check.
- No line says the product "is compliant"; done items point to evidence.
- No legal prerequisite appears under accepted risk; every blocker has an owner and a date; no provider prohibition is shown as cleared without the provider's written confirmation.
- Every marketing channel was recorded before any draft; channels no item covers are `unclear`.

## Stop and hand off

- Filings and registrations to regulators or platforms: the founder or an appointed agent submits them.
- Classification questions (filing or licence, which AI route, whether the GDPR applies, which role the company has): a lawyer or the authority itself. Eligibility under a payment provider's rules: only the provider; the founder asks, with `opc-finance`.
- Technical changes: the coding agent. Release gates and data flows: `opc-ops`. Accessibility testing: `opc-usability`. Drafts of marketing messages (exact text, audience, channel) for the founder's approval: `opc-growth` or `opc-sales`; counsel's view alone never authorizes a send.

Sources: [MIIT: Measures for the Administration of Non-commercial Internet Information Service Filing](https://www.miit.gov.cn/zcfg/xxtxl/art/2024/art_7c8cc677bfb7433e93e31bbad81142ef.html) · [European Commission: application of the GDPR](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/application-gdpr_en) · [AI Act Service Desk: implementation timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act)
