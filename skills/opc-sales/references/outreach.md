# Outreach

Use when: the founder wants warm-introduction requests, follow-ups, cold emails, or direct messages to named prospects with suppression checked and send-readiness gated by contact basis. Not for: public posts, newsletters or launch announcements, which belong to `opc-growth`.

## Inputs

- From [first customers](./first-customers.md) or the founder: target prospect role, channel, outreach purpose, contact basis (`inbound`, `existing relationship`, `warm intro`, `cold`), prior attempts/refusals, suppression status, non-identifying fit signal, and the single next step wanted.
- From `.opc/company.md` or pasted facts, if present: product one-liner, market (`cn`, `global`, `both`), and brand voice do/don't rules.
- Ask only if missing (at most three questions): what contact basis (`inbound`, `existing relationship`, `warm intro`, `cold`) and prior history apply, what factual fit context connects you, and what single next step and follow-up cap do you want. Then proceed on stated assumptions.

## Steps

1. **Check suppression immediately and gate send-readiness by contact basis (gate sending, not drafting)**:
   - **Suppressed contacts**: reject across all lists immediately — never draft or send to a suppressed contact.
   - **`inbound` / `existing relationship` / `warm intro`**: verify request/relationship date or connector double opt-in, purpose, channel and prior attempts; once checked, drafts can be marked `ready-for-founder-review`.
   - **`cold`** (applies even to the first unsolicited message): keep drafting so the founder can review copy, but mark send status `hold-send-pending-rule-check`. Record the four facts needed to check applicable rules — recipient country, business vs personal address, channel (email/SMS/platform DM), and whether the message advertises — in one handoff row for `opc-legal` or qualified counsel, and offer a permission-seeking warm intro where available.
   - Note that email sender guidelines recommend SPF/DKIM/DMARC authentication and honest headers, and advise against emailing people who did not sign up — technical authentication alone does not authorize unsolicited commercial email.
2. **Draft the message to fit the path**:
   - **Warm intro**: short note to the connector plus a self-contained forwardable blurb (3–4 sentences) so the connector asks the prospect for double opt-in without rewriting.
   - **Direct email / DM**: one short paragraph (3–4 sentences) with accurate salutation, one factual context detail (never flattery), honest intent, one low-friction ask, and a plain opt-out sentence.
3. **Apply the founder's follow-up cap**: use the founder's cap; if none is given, draft one short follow-up that adds new relevance or checks timing, and ask the founder to confirm their cap and stop condition before sending.
4. **Keep PII private and preserve suppression**: keep real names, salutations, identifying context, raw message links and send-ready copy in the founder's private email/CRM tool (propose CRM updates without writing directly). Use placeholders (`<recipient_name>`, `<connector_name>`, `<context_placeholder>`) in `.opc/` drafts and slugs; preserve private suppression permanently on opt-out or refusal.

## Output

```markdown
## Outreach pack (redacted for `.opc/`; fill placeholders privately before sending) — <prospect ID> (<date>)
- Basis & channel: <inbound | relationship | warm intro | cold> · <channel> · Send status: <ready-for-founder | hold-send-pending-rule-check>
- Suppression & prior attempts: <clear / suppressed (stop) · count> · Auth/channel check: <SPF/DKIM/DMARC or DM rules>
- Cold-message rule facts (if `cold` -> handoff to `opc-legal`/counsel): Country `<country>` · Address `<business/personal>` · Channel `<channel>` · Advertises? `<y/n>`
- Follow-up cap: <founder limit or blank to confirm>

### Draft 1 — Initial message (placeholders only if saved to `.opc/`)
- To: `<recipient_name / connector_name>` · Subject (if email): <plain, truthful subject>

<3–4 sentence draft with `<verified_context_placeholder>`, honest intent, one ask, and plain opt-out>

### Forwardable blurb (warm intro only; placeholders only if saved to `.opc/`)
<3–4 sentences with `<recipient_name>` and non-identifying summary>

### Follow-up draft (only if no reply, no opt-out/suppression, and within founder cap)
<2–3 sentences; confirm founder's cap before sending>

### Proposed private CRM / suppression update (founder applies privately)
- <Status, date, and preserve suppression flag if declined or opted out>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-outreach-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Cross-list suppression and contact basis (`inbound`, `existing relationship`, `warm intro`, `cold`) were checked; `cold` drafts remain gated before sending with country, address type, channel and advertising facts logged for `opc-legal`/counsel.
- No personal names, emails, identifying context or private links appear in any `.opc/` draft, forwardable blurb or slug.
- Exactly one clear ask and an explicit opt-out appear, with no invented proof, fake urgency or deceptive subject lines.
- Follow-up cap and private CRM updates are proposed for founder confirmation, and suppression is preserved on opt-out.

## Stop and hand off

- Stop before sending any message, updating private CRM/suppression logs, scheduling a sequence or adding anyone to a mailing list; the founder edits and sends personally.
- Immediately stop all follow-ups and preserve private suppression if a recipient opts out or declines.
- Route `cold` commercial-messaging rule checks (with the four recorded facts) to `opc-legal` (and qualified counsel) before sending.
- When a prospect replies and agrees to talk, move to [discovery and demo](./discovery-and-demo.md).

Sources: [Stripe Atlas: Your first 10 customers](https://stripe.com/au/guides/atlas/starting-sales) · [Google: Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en)
