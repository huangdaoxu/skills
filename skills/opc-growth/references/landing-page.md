# Landing page

Use when: the founder wants to draft or rework a product homepage or campaign landing page that explains the product clearly and drives one concrete action. Not for: in-app signup or checkout usability bugs (use `opc-usability`) or designing pricing tiers (use `opc-finance`).

## Inputs

- From an approved positioning card (see [positioning](./positioning.md) if none exists), pasted facts, or `.opc/company.md` if present: positioning details, approved price list pointer, brand voice do/don't rules, and target market (`cn`, `global`, `both`).
- Existing landing page text/URL (if reworking) and real buyer objections from `opc-sales` or `opc-support`.
- Ask only if missing, at most three questions: who is the single primary buyer for this page, what one action should a convinced visitor take (buy, try without signup, book a demo, join waitlist), and what real proof (demo, screenshots, verified outputs, limits) exists today. Then proceed on stated assumptions.

## Steps

1. **First screen (suggested structure)**: answer three questions in plain language without slogans — what the product is (category), who it is for + what job it completes, and what happens when they click the primary button.
2. **Concrete workflow and proof**: show the real before-and-after steps (using the product's actual number of steps), a live interactive demo, sample input/output, or real product screenshots. State explicit product limits (supported platforms, file sizes, manual steps, who it is not for) so poor-fit buyers self-filter instead of requesting refunds.
3. **Real objections and buying conditions (suggested section)**: address the actual blockers buyers raise — pricing and currency matching `opc-finance`, what happens to user data, how cancellation and refunds work per `opc-legal` and `opc-support`, and how the user can export or leave.
4. **Focused primary action (suggested layout)**: keep one clear primary CTA repeated cleanly across the page (only add a secondary link if genuinely needed by the buyer's workflow); remove distracting pop-ups and competing paths.
5. **Verify the end-to-end click path**: confirm the primary button leads to a working flow (checkout, live try-it state, or booking form) and define the single conversion event to measure (hand off event setup to `opc-analytics`).
6. **Strip unsupported claims and flag regulated wording**: delete unverified savings percentages, placeholder testimonials, fake logos, countdown timers or filler. Flag absolute or superlative wording (e.g., 最佳, 第一, 国家级, "best", "#1") and any comparison with a named competitor for `opc-legal` before publishing; do not judge legality here.

## Output

```markdown
## Landing page copy — <product / page> (<date>)
- Positioning ref: <positioning card or stated assumptions> · Market / language: <market>
- Primary CTA: <exact button label → destination URL/flow>
- Tracking event to confirm with `opc-analytics`: <visit → CTA click → completion>

### 1. Hero (first screen)
- Headline: <what it does for whom, tied to category>
- Subheadline: <how it beats the current alternative + concrete result>
- Primary CTA: <button text> · Reassurance line: <true fact only, e.g., no card needed / refund policy ref>
- Visual brief: <exact product screen or input→output to show>

### 2. Problem & how it works (real steps)
- Today's workaround: <specific pain>
- Actual workflow steps: <real product flow — as many steps as it takes>
- Honest limits & not-for: <explicit boundaries>

### 3. Proof & pricing summary
- Verifiable proof: <live demo / sample output / real consented quote — never invented>
- Pricing & conditions: <exact approved tiers or pointer to pricing page>

### 4. Real objections (FAQ)
- <Pricing / refund / data / lock-in / compatibility Q&A>

### 5. Final CTA
- <One-line restatement + same primary CTA>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-landing-page.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- A cold visitor can tell what the product is, who it is for, and what clicking the button does within the first screen.
- Every proof point is real and verifiable; zero placeholder testimonials, logos or invented numbers appear in the draft.
- Any absolute/superlative wording (e.g., 最佳, 第一, 国家级, "best", "#1") or comparison with a named competitor is flagged for `opc-legal` without making legal conclusions.
- Pricing, refund and capability statements match approved product and finance facts.
- There is only one primary action and its destination flow actually works.

## Stop and hand off

- Stop for founder approval before publishing page copy or deploying changes; flag absolute/superlative wording or named-competitor comparisons for `opc-legal` before publishing.
- Hand off layout, visual states and signup-flow friction to `opc-usability`, conversion event instrumentation to `opc-analytics`, and pricing/refund legal text checks to `opc-finance` and `opc-legal`.

Sources: [April Dunford: An Introduction to Positioning](https://www.aprildunford.com/post/an-introduction-to-positioning) · [Google Search Central: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
