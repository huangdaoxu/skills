# Discovery and demo

Use when: the founder has a booked call, chat or demo with a named prospect and wants to qualify real pain, show the product clearly, and reach a clear next step. Not for: unbiased product research interviews with no sales pitch, which belong to `opc-product`.

## Inputs

- From `.opc/company.md` or project files (if present): product scope and known limits, user versus buyer profile, and the pricing pointer (follow the pointer or request the approved price list if not present; leave unknown prices blank).
- From the prospect interaction: what brought them to the call, their role, and any context from [outreach](./outreach.md).
- Ask only if missing (at most three questions): what is the single strongest workflow you can demo live today, what approved pricing/terms apply if asked, and what is your preferred next step if the prospect fits (direct checkout, paid pilot, or proposal). Then proceed on stated assumptions.

## Steps

1. Set a brief agenda upfront: confirm time available, explain you will ask a few questions about their current workflow first, show the relevant part live, and decide together whether a next step makes sense.
2. Run discovery on recent behavior before opening slides or screens:
   - **Last real instance**: when did this problem last happen, and what did they actually do?
   - **Current workaround and cost**: what tool, spreadsheet or manual step do they use today, and what happens if they do nothing?
   - **Roles and timing**: who uses the tool daily, who approves spending, and is there a real deadline or event driving action?
3. Decide whether to demo now:
   - If the prospect has no active pain or needs features you do not have and will not build, state the mismatch honestly and stop instead of forcing a pitch.
   - If they fit, demo only the single most valuable step tied to the pain they just described (suggested format), using realistic sample data. Skip feature tours.
4. State current limits and what is manual versus automated plainly; never promise unbuilt roadmap items to win the call.
5. Handle objections by separating facts from gaps:
   - Price objection: anchor to their current workaround cost and check whether scope or budget holder is the real issue.
   - "Let me try a free trial first": for early low-touch deals where free trials stall, propose hands-on onboarding or a bounded paid pilot with clear exit terms instead of passive free access.
   - Missing feature or custom term: note it as an open gap; never commit on the call.
6. End with one observable next step and date: immediate self-serve purchase, a scoped [paid pilot](./paid-pilot.md), a formal [quote and proposal](./quote-and-proposal.md), a multi-stakeholder review in [enterprise deal](./enterprise-deal.md), or a clean disqualify. Keep personal names, raw call recordings and verbatim notes in private CRM/notes; use redacted summaries in `.opc/`.

## Output

```markdown
## Discovery and demo plan (redacted) — <prospect ID> (<date>)
- Call goal & timebox: <duration> · Roles attending: <user / buyer / unknown>
- Known context (non-identifying): <verified trigger category> · Private call notes pointer: <CRM/notes ref>
- Product limits to state honestly: <known gaps>

### Discovery questions (ask before screen-sharing)
1. <recent instance & workaround>
2. <consequence of status quo>
3. <buyer, decision process & timing>

### Single-step demo flow (suggested format)
- Starting state: <sample input> · Step shown: <one workflow tied to their pain>
- Visible result: <exact output they see> · Do not show / do not promise: <out-of-scope items>

### Post-call record (redacted summary; fill after call)
- Verified pain & workaround category: <facts> · Buyer vs user confirmed: <yes / no / unknown>
- Objections raised (redacted): <list> · Agreed next step, owner & date: <observable action | disqualified>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-discovery-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Discovery asks about past real instances and current workarounds, not hypothetical "would you buy" questions.
- Demo focuses on one workflow rather than a full product tour, and product limits are stated honestly.
- Post-call outcome requires a concrete action and date rather than "they seemed interested".
- No personal names, private contact details or raw recordings are written into `.opc/`.

## Stop and hand off

- Stop before committing to discounts, custom features, SLAs or delivery dates; confirm any exception after the call.
- Next steps: move to [paid pilot](./paid-pilot.md) for a bounded trial, [quote and proposal](./quote-and-proposal.md) for formal pricing, [enterprise deal](./enterprise-deal.md) when budget and procurement involve multiple people, or `opc-product` if discovery uncovers recurring unmet needs.

Sources: [Stripe Atlas: Your first 10 customers](https://stripe.com/au/guides/atlas/starting-sales) · [GitLab: MEDDPPICC](https://handbook.gitlab.com/handbook/sales/meddppicc/)
