# Content review

Use when: the founder wants to evaluate published articles, docs or posts over a complete window and decide whether to hold for evidence, keep, rewrite, merge or retire each piece. Not for: choosing brand-new topics from scratch (use [content plan](./content-plan.md)) or fixing underlying analytics tracking errors (use `opc-analytics`).

## Inputs

- List of published URLs/posts with publish and last-updated dates, target reader action, and product version they describe.
- Performance data over a complete, comparable window (from `opc-analytics` or Search Console/analytics): eligible visits, qualified reader actions (exact definition + evidence pointer), comparable baseline across sibling pages, and reader comments/objections.
- Ask only if missing (at most three questions): which complete time window has clean tracking, what exact action counts as a qualified action and what baseline are you comparing against, and whether any major product or pricing change happened during the window. Then proceed on stated assumptions.

## Steps

1. **Gate on data trustworthiness first (do not force a verdict on broken data)**:
   - Confirm tracking worked over the full window, exclude internal traffic and incomplete recent days, and check Search Console for indexing drops or manual actions before judging the writing.
   - If attribution is broken, the observation window is immature, or visit/action counts (`n`) are too small to compare cleanly against the baseline, assign `Hold for evidence` and list the missing check (`opc-analytics`) instead of recommending a rewrite or retirement.
2. **Evaluate reader-to-action fit against a comparable baseline (suggested heuristic)**:
   - Always report `qualified actions / eligible visits` alongside a comparable site/channel baseline, observation period and evidence pointer — never call 1 action on 1 visit "high".
   - Above-baseline visits + below-baseline action rate: check audience/intent mismatch, weak or broken CTA, or product/landing friction (`opc-usability`). Never answer low conversion by publishing more near-identical pages.
   - Below-baseline visits + above-baseline action rate (with meaningful `n`): check search eligibility ([search visibility](./search-visibility.md)), internal links, and verified distribution options.
   - Declining visits: check whether product steps, screenshots, pricing or platform rules are stale.
3. **Inspect content quality and competing explanations**: check whether pages overlap in intent, read as thin or generic summaries, lack verifiable first-hand evidence, or contain outdated steps/claims. Before proposing retirement, explicitly check at least one alternative explanation (tracking loss, seasonal/channel shift, broken link or stale product workflow).
4. **Assign one proposed disposition per piece (suggested heuristic)**:
   - **Hold for evidence**: broken attribution, immature window, or inconclusive sample size; fix measurement first.
   - **Keep**: accurate, healthy action rate vs baseline, no conflicting duplicate; set next review date.
   - **Rewrite**: strong buyer intent, but steps are outdated, proof is weak, or angle misses the real objection.
   - **Merge**: two or more pages target the same intent; propose consolidating into the stronger URL with a redirect plan and rollback note.
   - **Retire**: off-positioning, obsolete feature, or thin commodity page after alternative causes are ruled out; propose a redirect, `noindex` or removal plan with rollback steps.
5. **Draft correction notes and route insights**: draft a visible correction/update note for the founder to review and publish where facts changed, and send recurring objections or gaps to `opc-product` and `opc-sales`.

## Output

```markdown
## Content review — <period> (<date>)
- Complete window & baseline: <start–end · comparable baseline + evidence pointer> · Tracking status: <verified | broken/caveated>
- Qualified action definition: <exact definition from founder / `opc-analytics`>
- Dispositions below are suggested heuristics; founder approves any exact change before execution.

| Piece & version | URL / channel | Qualified actions / eligible visits (`n`) | vs baseline | Diagnosis & alternative checked | Disposition (`hold` / `keep` / `rewrite` / `merge` / `retire`) | Proposed change & rollback / next check |
|---|---|---|---|---|---|---|
| <title> | <url> | <a / v> | <above / near / below / inconclusive> | <cause + alt checked> | <disposition> | <drafted note / redirect plan / analytics check> |

### Draft correction notes (founder reviews & publishes) & routed feedback
- Draft update notes: <exact wording for founder to publish, or none>
- Route to `opc-product` / `opc-usability` / `opc-analytics`: <concrete findings>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-content-review.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Broken tracking, immature windows or inconclusive counts receive `Hold for evidence` rather than forced keep/rewrite/merge/retire verdicts.
- Every rate reports `qualified actions / eligible visits` alongside a comparable baseline, exact definition and evidence pointer.
- Every proposed merge or retirement rules out an alternative explanation and includes active-link preservation and rollback steps.
- Update notes, redirects, `noindex` tags and deletions are drafted/proposed only — never published or executed before founder approval of the exact change.

## Stop and hand off

- Stop for founder approval of the exact change (and rollback plan) before deleting, redirecting, adding `noindex`, unpublishing or republishing any page or correction note; the founder publishes or executes production changes.
- Hand off tracking gaps or attribution audits to `opc-analytics`, page/signup friction to `opc-usability`, technical redirects to engineering / `opc-ops`, and approved rewrites to [content piece](./content-piece.md).

Sources: [Google Search Central: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Search Central: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
