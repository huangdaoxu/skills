# Positioning

Use when: the founder needs to define who the product is for, what it replaces, and why a buyer should pick it so every landing page, launch post and sales pitch stays consistent. Not for: deciding whether the underlying problem is real (use `opc-product`) or writing channel posts before positioning is clear (use [content piece](./content-piece.md) after this).

## Inputs

- From `.opc/company.md` or `.opc/docs/` (if present): product one-liner, interview notes, customer tickets, win/loss notes, current alternatives.
- Ask only if missing (at most three questions): what do your target buyers do today if your product does not exist (including manual work or doing nothing), what can your product do that those alternatives cannot, and which specific buyers care enough to switch now. Then proceed on stated assumptions.

## Steps

1. Separate user (who runs the tool) from buyer (who pays) and note the trigger event that makes them look for a solution today.
2. List competitive alternatives in the buyer's own words — usually spreadsheets, manual steps, agencies, open-source scripts, or "do nothing", not just software rivals.
3. List differentiated capabilities that are live and demonstrable today, each paired with concrete proof (a workflow, benchmark run by the founder, or real limitation of the alternative). Drop unbuilt roadmap promises.
4. Translate each capability into customer value — the specific time, error, risk or cost change the buyer actually cares about.
5. Define the target segment (traits shared by people who care most about that value) and an explicit not-for group (who should not buy yet so copy does not dilute).
6. Pick one market category that sets the right frame of reference (expected features, pricing range and comparison set) without forcing the buyer to decode a made-up buzzword.
7. Write one suggested falsification signal: what observable buyer reaction (on calls, landing page or launches) would show this positioning is wrong and needs revision.

## Output

```markdown
## Positioning card — <product> (<date>)
- Status: <evidence-backed | hypothesis — needs buyer testing>
- User vs buyer: <user role> / <buyer role>
- Buying trigger: <recent event that forces action>
- Competitive alternatives: <what buyers use today, including manual/status quo>
- Differentiated capabilities (live today):
  1. <capability> — proof: <demo / verified fact>
- Customer value delivered: <concrete outcome tied to the alternatives>
- Target segment (best fit): <observable traits>
- Not for (explicit exclusions): <who should not buy now>
- Market category (frame of reference): <familiar category>
- Claim boundaries: <what copy must never claim>
- Revisit / falsification signal: <what response disproves this card>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-positioning.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Competitive alternatives reflect what real buyers do today, not a cherry-picked competitor list.
- Every differentiator is live today and backed by proof, or explicitly labeled `hypothesis`.
- Target segment is narrow enough to exclude obvious poor-fit buyers.
- No buzzword-only category or fill-in-the-blank tagline substitutes for the five components.

## Stop and hand off

- Stop for founder approval before treating the positioning card as active company guidance; keep the approved card in `.opc/docs/`, and propose updates only to the `product one-liner and stage` and `customers` (user vs buyer) fields of `.opc/company.md` (re-reading before writing, citing the card and updating the `opc:v1` header date).
- Once approved, use this card to constrain [landing page](./landing-page.md), [launch plan](./launch-plan.md) and [content piece](./content-piece.md).
- If competitive alternatives or buyer triggers are all guesswork, hand off to `opc-product` for customer interviews before rewriting copy.

Sources: [April Dunford: An Introduction to Positioning](https://www.aprildunford.com/post/an-introduction-to-positioning)
