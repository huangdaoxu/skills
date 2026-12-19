# Content piece

Use when: the founder wants to turn one approved topic brief into a reproducible, evidence-backed master draft and adapt it for eligible channels without breaking platform rules or positioning. Not for: choosing topics (use [content plan](./content-plan.md)) or writing one-to-one outreach (use `opc-sales`).

## Inputs

- An approved topic brief from [content plan](./content-plan.md) (or a concrete product workflow, migration story or tutorial the founder actually ran).
- From `.opc/company.md` and an approved positioning card or pasted facts (see [positioning](./positioning.md) if none exists): brand voice (do / don't), positioning details, target channels.
- Matching channel rules from [mainland China channels](./cn-channels.md) or [overseas channels](./global-channels.md).
- Ask only if missing (at most three questions): what exact steps/versions/results did you personally verify, are any customer details or third-party assets cleared for public use, and which target channel(s) fit your reply capacity. Then proceed on stated assumptions.

## Steps

1. **Draft one canonical master piece first** (owned by the founder, e.g., company blog or docs):
   - Open with the concrete task, who it helps, and the exact product/tool version it applies to.
   - List prerequisites and reproducible steps with real inputs, expected outputs, failure modes and recovery steps.
   - State limits, trade-offs and sources plainly; answer "Who wrote this, How it was tested, and Why it exists" honestly.
   - End with one natural, relevant next action tied to the task (never hard-sell padding).
2. **Verify every claim, regulated wording and asset**:
   - Mark any step or result not yet run by the founder as `[verify before publishing]`; never present untested steps as first-hand experience.
   - Confirm rights for every screenshot, diagram, quote or third-party benchmark; replace uncleared customer examples with explicitly labeled synthetic samples.
   - Flag absolute or superlative wording (e.g., 最佳, 第一, 国家级, "best", "#1") and any comparison with a named competitor for `opc-legal` before publishing; do not judge legality here.
3. **Adapt only for channels with verified rules (keep facts identical, change framing and format)**:
   - Apply the matching dated item in `./cn-channels.md` or `./global-channels.md` for each channel and log rule URL, date checked, verification evidence, permitted format/link rule and next review date. Do not restate undated platform rules from memory.
   - **Hard hold on unresolved rules**: if a platform's rules are browser-only or unverified (including pointer-only entries), output only a manual rule-check task and hold the finished adaptation and tracking link until the founder verifies the rules.
   - **Respect AI-content and disclosure rules per the market file**: whenever the matching entry in `./cn-channels.md` or `./global-channels.md` prohibits AI prose or restricts AI-generated substance (e.g., if an adaptation would supply most of an article's substance), hand the founder an outline and the disclosure/verification checklist required by that entry instead of copy-paste prose.
   - Adjust hook, length, terminology and native formatting only for permitted channels, placing any link/CTA within that platform's verified link rules.
4. **Prepare the distribution sheet**: record destination URL and tracking tag (`opc-analytics`) only for verified channels, asset permissions, live reply owner, and a review date.

## Output

```markdown
## Master draft — <title> (<date>)
- Applies to version: <version> · Target reader & task: <from brief>
- Positioning & voice check: <aligned / notes> · Author & disclosure note: <who / how tested / AI disclosure if needed>
- Items founder must verify before publishing: <list or none>

### Article body
<Summary & prerequisites · Reproducible steps with sample input/output · Failure & recovery · Honest limits & sources · One reader action>

## Channel adaptation sheet (founder approves & posts)
| Channel | Rule URL & date checked | Evidence (`verified` / `manual-check-needed`) | Permitted format & link rule | Disclosure & asset check | Destination link & tag | Next review date |
|---|---|---|---|---|---|---|
| <channel> | <url · YYYY-MM-DD> | <status> | <native draft / outline only / held> | <rights + AI/promo disclosure> | <url or held> | <YYYY-MM-DD> |

### Adapted draft(s) (held for unresolved channels)
#### <Channel>
<Native post draft, founder-writing outline & disclosure checklist, or held pending manual rule verification>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-piece-<slug>.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Every technical step, number and claim is verified or explicitly tagged `[verify before publishing]`.
- No unconsented customer names/data or third-party assets without cleared rights; any absolute/superlative wording or named-competitor comparison is flagged for `opc-legal`.
- Unresolved/browser-only channels receive a manual rule-check task only — no finished adaptation or tracking link.
- Channels whose `./cn-channels.md` / `./global-channels.md` entry restricts AI prose or AI-generated substance receive outlines and required disclosure/verification checklists rather than copy-paste text.

## Stop and hand off

- Stop for founder review and manual publishing; never auto-post or schedule externally.
- Flag absolute/superlative wording, any comparison with a named competitor, or regulatory/compliance claims for `opc-legal` before publishing.
- After publishing over a complete observation window, evaluate results in [content review](./content-review.md).

Sources: [Google Search Central: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
