# Brand basics

Use when: the founder wants a minimal, repeatable brand identity — product name check, voice do/don't rules, and a small visual sheet (colors, typography, spacing) — so the product, docs and landing pages look coherent and trustworthy without building an enterprise design system. Not for: positioning and value messaging — use [positioning](./positioning.md) — in-product task flows and interface states (use `opc-usability`), or trademark and license clearance (use `opc-legal`).

## Inputs

- From `.opc/company.md`, an approved positioning card, or pasted facts (see [positioning](./positioning.md) if none exists): product one-liner, target buyer, market — `cn`, `global` or `both` — and existing brand/UI stack (e.g., Tailwind, shadcn/ui, WeChat Mini Program UI).
- Ask only if missing, at most three questions: do you already have a working name and domain, what 2–3 adjectives describe how the product should feel to its buyer and what clichés it must avoid, and which UI stack or script/language (Chinese, English, bilingual) must the typography support. Then proceed on stated assumptions.

## Steps

1. **Screen the product name for practical usability** (suggested check, not legal clearance):
   - Check spelling, pronunciation in target market languages, accidental negative meanings, visual confusion with major platforms, and practical domain/handle availability.
   - Flag trademark conflict checks as mandatory before committing to a name — route legal clearance to `opc-legal` and a trademark professional.
2. **Define brand voice using concrete "We are / We are not" pairs**:
   - Pick concise voice traits anchored to the target buyer (for example, direct not abrupt, technical not jargon-heavy, honest not self-deprecating).
   - Write concrete before/after copy pairs (empty state, error message, CTA button, changelog line, support reply) so every future skill (`opc-growth`, `opc-usability`, `opc-sales`, `opc-support`) can match the voice without guessing.
   - Add essential writing mechanics for the product's language(s): capitalization, date/currency format, Chinese/English spacing if bilingual.
3. **Build a minimal visual sheet (suggested starter structure, not a 50-page brand book)**:
   - **Palette**: as an example starter set, include a primary accent, a neutral surface scale (background, card, border, primary text, muted text), and semantic colors (success, warning, danger). Check foreground/background text contrast against WCAG 2.2 Quick Reference thresholds.
   - **Typography** (example starter set): readable UI font stack supporting the target script(s) (system stack or verified open-license web font) plus monospace stack if showing code/IDs, with a compact type scale.
   - **Layout & components**: base spacing unit, border radius, and consistent button hierarchy (primary / secondary / destructive).
4. **Flag asset and license hygiene**: list every font, icon pack, illustration or AI-generated visual used, and flag commercial license verification for `opc-legal` before launch (especially commercial Chinese fonts and stock imagery).
5. **Feed `.opc/company.md`**: summarize the approved voice do/don't rules ready to save under `brand voice` in `.opc/company.md` once the founder approves the exact diff; re-read `.opc/company.md` right before writing (re-preview if it changed), record the source and update the `opc:v1` header date (never overwrite a different schema version).

## Output

```markdown
## Minimal brand sheet — <product> (<date>)
- Working name: <name> · Legal trademark check: <pending `opc-legal` | verified by counsel>
- Markets & scripts: <cn / global / bilingual>

### Brand voice (proposed for `.opc/company.md`)
| Trait | We are… | We are not… |
|---|---|---|
| 1. <trait> | <concrete behavior> | <cliché to avoid> |

- Voice do: <3 concise rules>
- Voice don't: <3 concise rules>
- Concrete copy examples (do vs don't): <error, CTA, support line>

### Minimal visual tokens
- Colors (check WCAG contrast): Primary `<hex>` · Surfaces `<bg / card / border>` · Text `<primary / muted>` · Semantic `<success / warn / danger>`
- Typography: UI `<font stack + license ref>` · Code `<mono stack>` · Scale `<body / small / h3 / h2 / h1>`
- Component baseline: Radius `<px>` · Spacing base `<px>` · Buttons `<primary / secondary / destructive>`

### Asset & license checks to hand to `opc-legal`
- <Name trademark check · Commercial font/icon/image licenses>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-brand-basics.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Voice traits are paired with concrete "we are / we are not" boundaries and real UI copy examples, not vague adjectives.
- Text/accent color pairings are flagged for contrast verification rather than chosen on aesthetics alone.
- Trademark, font, icon and image rights are explicitly routed to `opc-legal` with zero legal clearance claims.
- Visual sheet stays minimal enough for a solo founder to apply in one afternoon.

## Stop and hand off

- Stop for founder approval before updating `brand voice` in `.opc/company.md`, buying domains or publishing rebranded pages or screens.
- Hand off trademark searches, font licenses and commercial asset rights to `opc-legal` (and qualified counsel).
- Apply approved `brand voice` in [landing page](./landing-page.md) and [content piece](./content-piece.md). Share it with `opc-usability` for interface states, `opc-sales` for outreach and proposals, and `opc-support` for replies and help docs.

Sources: [GitLab: Content Style Guide](https://handbook.gitlab.com/handbook/marketing/brand-experience/content-style-guide/) · [W3C: WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
