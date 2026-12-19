# Launch plan

Use when: the founder wants a realistic cold-start launch plan by market with channel-fit drafts ready for personal review and posting. Not for: one-to-one prospect outreach (use `opc-sales`) or pre-launch regulatory filings and app-store compliance (use `opc-legal` and `opc-ops`).

## Inputs

- From `.opc/company.md` and an approved positioning card or pasted facts (see [positioning](./positioning.md) if none exists): market (`cn`, `global`, `both`), product stage, positioning details, weekly founder hours.
- Read the matching channel rule file before drafting: [mainland China channels](./cn-channels.md) and/or [overseas channels](./global-channels.md).
- Ask only if missing (at most three questions): which market(s) are you launching in, is the product live for someone to try without heavy barriers today, and which communities or accounts do you already participate in authentically. Then proceed on stated assumptions.

## Steps

1. **Right-size launch expectations**: treat a launch as a way to reach a first core of real users and collect feedback — not a one-day "big bang" that substitutes for direct recruiting (`opc-sales`) or steady content.
2. **Verify launch readiness before picking dates**:
   - Landing page matches [landing page](./landing-page.md) and explains what the product does honestly.
   - Users can try the product or reach checkout end to end (matching the target community's entry conditions in `./cn-channels.md` or `./global-channels.md`).
   - Founder has blocked live reply hours on launch day to answer comments, fix urgent bugs and log feedback.
3. **Rank and select only eligible channels that fit founder hours (no fixed minimum or cap — zero is valid)**:
   - Rank candidate channels by proven audience overlap, existing participation, rule eligibility and available reply time.
   - Apply the matching dated item in `./cn-channels.md` or `./global-channels.md` for every channel — record rule URL, date checked, verification evidence, permitted format/link rule and next review date, and drop channels where the product does not meet the market file's verified entry conditions.
   - **Hard hold on unresolved rules**: where a platform's rules are browser-only or unverified (including pointer-only entries), output only a manual rule check for the founder and hold any finished post draft or tracking link until rules are verified.
4. **Optionally stagger waves when launching on multiple channels (suggested option)**: if running more than one eligible channel, spacing them over days lets the founder fix onboarding bugs and unclear wording between launches (optional when launching on a single channel).
5. **Prepare founder-ready drafts (or outlines where the market file restricts AI text/substance)**:
   - Where assisted drafts are permitted per the matching market file, write channel-native copy anchored to the problem solved, how it works, honest limits and one genuine feedback question.
   - Where the matching entry in `./cn-channels.md` or `./global-channels.md` prohibits AI-generated text or restricts AI-generated substance (e.g., if an adaptation would supply most of an article's substance), give the founder an outline and the disclosure/verification checklist required by that entry instead of copy-paste prose.
6. **Plan capture and follow-up**: tag referral links cleanly only for verified channels (`opc-analytics`), log every bug/objection, and route named buying inquiries to `opc-sales`.

## Output

```markdown
## Cold-start launch plan — <product> (<date>)
- Market: <cn | global | both> · Live try-it URL: <url> · Founder reply capacity: <hours>
- Launch goal (learning + action, not vanity views): <founder goal>
- Pre-launch readiness: <landing page / working signup or checkout / reply window / compliance check>

### Eligible channels & rule log (founder posts manually; zero eligible channels is valid)
| Priority / optional wave | Channel | Rule URL & date checked | Evidence & status (`verified` / `manual-check-needed`) | Permitted format & link rule | Next review date | Reply window |
|---|---|---|---|---|---|---|
| 1 | <channel> | <url · YYYY-MM-DD> | <verified or hold draft> | <draft / outline only / hold> | <YYYY-MM-DD> | <hours> |

### Channel packs (awaiting founder review; held for unresolved channels)
#### <Channel 1>
- Verified constraints or manual rule-check action: <details>
- Draft or founder-writing outline & disclosure checklist: <content or held until rules verified>
- Expected tough questions & honest answers: <items>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-launch-plan.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- No arbitrary channel minimum or cap was imposed; eligible channels fit stated founder hours.
- Unresolved or browser-only platforms receive a manual rule-check task only — no finished promotional copy or tracking link.
- Platforms whose `./cn-channels.md` / `./global-channels.md` entry restricts AI text or AI-generated substance receive outlines and required disclosure/verification checklists instead of copy-paste prose.
- No upvote solicitation, fake accounts, or link-dumping tactics appear anywhere in the plan.

## Stop and hand off

- Stop for founder approval before publishing any post, announcement or email.
- Hand off pre-launch legal/filing checks (ICP filing, AI labeling, privacy policy) to `opc-legal`, live release checks to `opc-ops`, attribution links to `opc-analytics`, and high-intent replies to `opc-sales`.

Sources: [Paul Graham: Do Things that Don't Scale](https://www.paulgraham.com/ds.html)
