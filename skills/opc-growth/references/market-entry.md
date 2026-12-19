# Market entry

Use when: the founder is considering expanding an existing product into a new country, region or language and wants to compare candidate markets and verify whether a customer can complete a full localized transaction before spending time on promotion. Not for: day-to-day copywriting in an existing market (use [launch plan](./launch-plan.md)) or formal legal/tax advice for a new jurisdiction (use `opc-legal` and `opc-finance`).

## Inputs

- From `.opc/company.md` or pasted facts (if present): current market, product one-liner, payment methods, support language/hours, weekly founder capacity.
- Candidate target market(s), existing demand signals (inbound users, organic traffic, paid inquiries), and any sandbox test environment or redacted real transaction traces.
- Ask only if missing (at most three questions): which candidate market(s) and language(s) are you comparing, what verified demand evidence exists in each today, and what payment method, sandbox/trace evidence and support language can you operate. Then proceed on stated assumptions.

## Steps

1. **Compare candidate markets before translating anything**: as a suggested screening check, record one row per candidate market with demand evidence, payment/tax feasibility for `opc-finance`, open regulatory/legal questions for `opc-legal`, support capacity for `opc-support`, evidence pointer, and explicit selection or elimination reason. Defer expansion if blockers outweigh solo capacity.
2. **Audit localization beyond literal translation**: review product and marketing surfaces for locale-specific needs:
   - Terminology, tone and idioms reviewed by a native reader (small glossary of approved terms and forbidden literal mistakes).
   - Numeric, date, time, currency, address, phone and name-ordering formats, text expansion/layout, script readability, and keeping localizable strings separate from code.
   - Cultural fit of examples, icons, invoicing/receipt norms and privacy expectations.
3. **Walk a sandbox or redacted existing trace across independent money and delivery facts (suggested verification drill — no live charges, refunds or customer notifications)**:
   - Define and verify each fact separately with evidence or mark `unknown` (never infer one from another):
     - `intent`: user initiated checkout or order (tracked separately if used).
     - `paid`: payment processor reported success in local currency/method (sandbox or redacted trace).
     - `settled`: payout reached bank (tracked separately with `opc-finance` if used).
     - `entitled`: access, plan or license actually granted in your own system (not merely a localized receipt).
     - `succeeded`: the paid customer completed a real core task after entitlement (post-checkout value, not only pre-checkout demo).
   - Also check localized landing/signup, receipt/invoice, error states, refund/cancellation path, and help/support reply in the target locale.
   - **Launch gate**: require verified evidence for critical stages (`paid`, `entitled`, post-checkout `succeeded`, refund/support path) before recommending `proceed`; for every `unknown`, list the exact next manual check for the founder or receiving skill and hold launch recommendation (`fix blockers / verify unknowns first`).
4. **Scope a bounded market-entry test only after critical stages are verified**: use the founder's time/budget cap and only rule-verified channels from `./cn-channels.md` or `./global-channels.md` (fit count to capacity; zero channels if rules are unresolved, returning manual checks only) plus an explicit pause/exit condition.

## Output

```markdown
## Market entry readiness — <target market(s)> (<date>)
- Decision gate: <proceed to bounded test (all critical stages verified) | fix blockers / verify unknowns first | defer>
- Time/budget cap & pause trigger: <founder limit or blank to confirm> · Verified channels (no fixed cap): <list or manual checks pending>

### Candidate market comparison (suggested screen)
| Candidate market / locale | Demand evidence | Payment / tax feasibility | Regulatory / legal questions | Support capacity | Evidence pointer | Decision & elimination reason |
|---|---|---|---|---|---|---|
| <market> | <verified signal or none> | <feasible / blocker (`opc-finance`)> | <open questions (`opc-legal`)> | <language + hours> | <pointer> | <select / defer — why> |

### Locale glossary & format check
| Source term / format | Context | Approved local rendering | Pitfall to avoid | Native check |
|---|---|---|---|---|
| <term / date / currency> | <UI / billing / docs> | <localized form> | <literal mistake> | <verified / unknown> |

### End-to-end sandbox / redacted-trace check (no live payment, refund or notification)
| Stage / fact | Definition checked | Localized? | Evidence (`verified` + pointer, or `unknown`) | Blocker / next manual check | Owner |
|---|---|---|---|---|---|
| Landing, signup & `intent` | Checkout initiated | <y/n/unknown> | <sandbox/trace or unknown> | <exact manual check> | `opc-growth` / `opc-usability` |
| `paid` | Processor reports success | <y/n/unknown> | <sandbox/trace or unknown> | <exact manual check> | `opc-finance` |
| `entitled` | Access granted in own system | <y/n/unknown> | <sandbox/trace or unknown> | <exact manual check> | `opc-ops` / `opc-finance` |
| `succeeded` (post-checkout) | Paid user finishes real task | <y/n/unknown> | <sandbox/trace or unknown> | <exact manual check> | `opc-usability` / `opc-analytics` |
| Refund, `settled` & support | Refund/payout & local reply | <y/n/unknown> | <sandbox/trace or unknown> | <exact manual check> | `opc-support` / `opc-finance` |
| Legal, privacy & filings | Local compliance gates | <y/n/unknown> | <pointer or unknown> | <exact manual check> | `opc-legal` / local counsel |
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-market-entry-<slug>.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Candidate market comparison table is populated with evidence pointers and explicit elimination reasons.
- `paid`, `entitled` and post-checkout `succeeded` (plus `intent`/`settled` if used) are checked independently from sandbox or redacted traces — never inferred from a translated UI or receipt, and never using live charges/refunds/notifications.
- Launch (`proceed`) is never recommended while any critical stage is `unknown`; every `unknown` carries a concrete next manual check.
- Unresolved channel rules, legal questions or tax requirements are held for manual/professional checks rather than guessed.

## Stop and hand off

- Stop for founder approval before running live charges/refunds, spending on translation/ads, launching locally, or accepting payments in a new jurisdiction.
- Hand off local entity, tax, `settled` payout and payment setup to `opc-finance`, local privacy/filings/consumer law checks to `opc-legal` (and qualified local counsel), local support workflows to `opc-support`, and rule-verified launch planning to [launch plan](./launch-plan.md).

Sources: [W3C: Localization vs. Internationalization](https://www.w3.org/International/questions/qa-i18n)
