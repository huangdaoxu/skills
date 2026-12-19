# First customers

Use when: the founder wants to find where first prospects come from, decide who to contact first and assemble a small outreach list for manual selling. Not for: broad launches, landing pages or content channels, which belong to `opc-growth`.

## Inputs

- From `.opc/company.md` or pasted facts (if present): product one-liner, target user versus buyer, market (`cn`, `global`, `both`), weekly capacity.
- From `.opc/docs/` or the founder's private files (if present): approved positioning card, interview notes, waitlist/inbound inquiries, and the founder's private suppression (do-not-contact) list.
- Ask only if missing (at most three questions): who recently felt this pain and has a credible purchase path, which networks or communities you already participate in, and how many prospects you can follow up with this week. Then proceed on stated assumptions.

## Steps

1. **Pick one narrow beachhead segment**: recent pain, prior willingness to pay for fixes, and direct access to decision makers; exclude segments needing long procurement or unbuilt features.
2. **Source candidates in priority order until the founder's weekly cap is filled (suggested order)**:
   - (1) Inbound: people who already asked — inbound questions, waitlist signups, trial users, support tickets.
   - (2) Existing relationship: the founder's network and past colleagues or clients in the segment.
   - (3) Warm intro: introductions from people who serve the segment (connector asks first).
   - (4) Active communities: communities the founder already takes part in where people describe the pain — answer helpfully in the thread under community rules before any private message.
   - (5) Cold triggers: contacts at companies showing a concrete trigger (hiring for the manual role, complaining publicly about the alternative). Never recommend or promote purchased/scraped bulk lists.
3. **Classify contact basis and run suppression/rule checks before marking any row ready to send**:
   - Label each row's basis (`inbound`, `existing relationship`, `warm intro`, or `cold`), record purpose, channel, source, prior attempts, refusals, and cross-check the founder's private suppression list.
   - Reject suppressed contacts across all lists. Verify scope/date on `inbound` and `existing relationship` rows; use connector double opt-in for `warm intro`. For `cold` rows (even a single unsolicited message), record recipient country, business vs personal address, channel and whether the message advertises, and hand off to `opc-legal`/counsel while allowing drafts to proceed (`draft-only` until cleared).
4. **Rank eligible candidates by recent observable pain and credible purchase path** within founder capacity, recording buyer role (user, budget holder, introducer) and dropping anyone without a concrete fit signal.
5. **Set stop conditions and keep PII private**: record founder weekly cap, follow-up limit, immediate removal from active queues on opt-out/refusal while preserving the private suppression record, and review date. Propose updates for the founder's private CRM/suppression sheet without writing directly.

## Output

```markdown
## First-customer contact sheet (redacted) — <segment> (<date>)
- Beachhead segment: <role, company type, recent trigger> · Excluded: <segment and why>
- Weekly cap & follow-up stop rule: <founder limits + preserve private suppression> · Private CRM pointer: <outside `.opc/`>

| Prospect ID | Role | Source & basis (`inbound` / `relationship` / `warm intro` / `cold`) | Channel, purpose & permission/rule facts | Prior attempts & suppression | Fit category (redacted) | Status (`ready` / `draft-only-cold-check` / `suppressed`) | Stop after |
|---|---|---|---|---|---|---|---|
| P-01 | <role> | <source · basis> | <channel · purpose · date or cold facts> | <count · clear / suppressed> | <pain category> | <status> | <founder limit> |

### Proposed private CRM / suppression updates (founder applies privately)
- <Add/update entries or preserve suppression flags in private sheet>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-first-customers.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Candidates are sourced from concrete channels (inbound, network, warm intros, communities, triggers) with no purchased/scraped bulk lists.
- Every row records contact basis, purpose, channel, prior attempts and cross-list suppression; `cold` rows capture country, business/personal address, channel and advertising intent for `opc-legal` before sending.
- Opt-out/refusal preserves permanent private suppression; zero personal contact details or identifying context appear in `.opc/`.
- Weekly cap, stop rules and CRM updates are proposed for founder confirmation.

## Stop and hand off

- Stop before contacting anyone or updating private CRM/suppression files; move eligible rows to [outreach](./outreach.md) to draft messages (keeping `cold` rows gated before sending).
- If beachhead pain or purchase-path evidence is missing, hand off to `opc-product` (or ask a reachable buyer about their last real incident and purchase process before selling).
- Hand off `cold` commercial-messaging rule checks (with country, address type, channel and advertising facts) to `opc-legal` (and qualified counsel); route public launches or content to `opc-growth`.

Sources: [Paul Graham: Do Things that Don't Scale](https://www.paulgraham.com/ds.html) · [Stripe Atlas: Your first 10 customers](https://stripe.com/au/guides/atlas/starting-sales)
