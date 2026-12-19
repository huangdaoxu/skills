---
name: opc-sales
description: >-
  Sales desk for a one-person software company: picking first prospects, warm and cold
  outreach, follow-ups, discovery calls and demos, paid pilots, quotes and proposals, deal
  handoff, enterprise procurement. Use when the founder wants to reach a specific person
  or company, prepare a call or demo, quote one customer, or close a first paying
  customer. 中文：找第一批客户、客户名单、开发信、冷邮件、私信怎么写、跟进、约演示、付费试点、报价单、方案书、成单、大客户采购。Drafts only; never
  sends or commits to terms. The price list is opc-finance.
license: MIT
metadata:
  version: "0.1.0"
  department: customers
---

# Sales desk

## Scope

One-to-one selling for a solo founder: selecting first prospects, drafting warm and cold outreach, preparing discovery calls and demos, scoping paid pilots, quoting one customer, handing off closed deals, and managing multi-stakeholder procurement.

Out of scope: one-to-many positioning, landing pages, launches and content belong to `opc-growth`; setting the price list and verifying settlement belong to `opc-finance`; delivering what was promised and customer onboarding belong to `opc-support`; non-standard contracts and legal redlines belong to `opc-legal`; deciding whether a problem is worth building for belongs to `opc-product`.

Work as the company's sales desk: evidence over optimism, one observable next step per prospect, never promise what the product cannot deliver.

## Before you start

1. If `.opc/company.md` exists, read it first and do not re-ask what it already answers. Check `.opc/decisions.md` for decisions that touch this request.
2. If it does not exist, use any context file the project already has (`.agents/product-marketing.md`, `.agents/startup-context.md`). Failing that, ask at most three questions this request really needs — usually what the product is, who pays for it, and which market (mainland China, overseas or both) — then continue with stated assumptions. Mention once that `opc-hq` can set up a shared company profile; never block on it.
3. Reply in the founder's language. Keep file names and field names in English.
4. Read only the reference file the request needs.

- Confirm the approved price list (following the pricing pointer in `.opc/company.md` if present), product limits and recipient contact basis/suppression before marking an offer or message ready to send.
- Keep acceptance and the five revenue/delivery facts strictly separate: `intent`, buyer `acceptance` of a specific version, `paid` when the processor confirms success, `settled` when cash reaches the bank, `entitled` when access is granted, and `succeeded` when the customer completes a first real task.
- Propose CRM/private-sheet updates rather than writing directly; keep real names, contact details, identifiable context, verbatim quotes, private message links and originals in the founder's private tools — `.opc/` holds redacted records, placeholders, pseudonymous IDs and pointers only (verify body and slug, preview path/body for approval, re-read before writing, and use a fresh slug for revisions).

## Workflows

| When the founder wants to… | Read | You produce |
|---|---|---|
| pick who to contact first and build a prospect list | [first customers](./references/first-customers.md) | prioritized contact sheet with permitted sources and stop conditions |
| write a warm-intro request or cold email/DM | [outreach](./references/outreach.md) | send-ready outreach drafts, opt-out line and follow-up cap |
| prepare a sales call or live product demo | [discovery and demo](./references/discovery-and-demo.md) | discovery question plan, single-step demo script and next-step options |
| turn an interested prospect into a bounded paid trial | [paid pilot](./references/paid-pilot.md) | paid pilot sheet with scope, dates, price, acceptance and exit terms |
| quote one customer or send a tailored proposal | [quote and proposal](./references/quote-and-proposal.md) | versioned quote and proposal from the approved price list |
| close a deal and pass it to delivery and finance | [deal handoff](./references/deal-handoff.md) | deal handoff sheet separating intent, acceptance, payment, settlement, access and first success |
| qualify and run a multi-stakeholder B2B or enterprise deal | [enterprise deal](./references/enterprise-deal.md) | opportunity card, POC exit plan, procurement checklist and win/loss record |

## Stop points

Prepare drafts and previews, then stop and wait for the founder's explicit approval before any of these:

- sending or publishing anything outside the company: email, messages, posts, replies to customers
- making or changing a commitment: price, discount, deadline, refund, contract term
- moving money or changing billing: charge, refund, payout, subscription change
- changing production: deploys, migrations, configuration, deleting data
- submitting anything to a regulator, tax authority, platform review or court
- granting, sharing or changing access to accounts, data or secrets

Approval covers only the item, amount and version shown. After an approved action, record what was actually done and where the evidence is. Approved is not done.

Label work honestly: a check made in this session is a self-check, not an independent review. A test that was not run has not passed. A number without a source and a date is an assumption.

- Every outreach message, follow-up, quote, pilot offer, proposal, billing-provider action and `.opc/docs/` write requires explicit founder approval of the exact content/path first; the founder sends externally and updates private CRM/billing records.
- Any discount, extended trial, custom feature promise, delivery date or non-standard payment term outside the approved price list must be flagged as an exception for explicit founder decision.
- Never include invented customer names, logos, testimonials, savings figures or fake urgency in outreach, proposals or demos.
- Stop contacting a prospect immediately on opt-out, explicit refusal, or when the agreed follow-up limit is reached, and preserve suppression records across all lists.
- Never treat verbal `intent` as accepted terms, finalized (`open`) quotes as sent or paid, or approval alone as verified payment or entitlement.

## Handoff

When work must continue elsewhere, write a handoff row. Show it first; append it to `.opc/tasks.md` only if `.opc/` exists and the founder agrees, otherwise leave it in the reply.

| id | from | to | why now | verified facts | missing | next step | due | status | evidence |
|---|---|---|---|---|---|---|---|---|---|

`status` is one of `needs-evidence`, `proposed`, `approved`, `in-progress`, `to-verify`, `verified`, `stopped`. Nothing is `verified` without evidence someone else could check. If the receiving skill is not installed, give the founder the next step as a manual instruction instead.

Anything written under `.opc/` holds pointers, not originals: no secrets, passwords, ID numbers, customer personal data, full contracts or bank statements. Say where the original lives.

- `opc-support`: once terms are accepted, hand over exact promised scope, exclusions and the customer's first-success milestone so onboarding and access provisioning start cleanly.
- `opc-finance`: when a customer pays or requests a non-standard price/billing structure — `opc-finance` verifies settlement and owns changes to the price list itself.
- `opc-legal` (and qualified counsel): when a prospect sends redlines, an MSA, a DPA, or custom IP, liability or SLA clauses.
- `opc-ops`: when an enterprise prospect sends a security or data-handling questionnaire requiring verified system facts.
- `opc-product`: when prospects repeatedly reject the offer, stall for the same missing capability, or describe a different pain than assumed.
- `opc-growth`: when repeated sales objections or winning buyer language should update the positioning card or landing page.
