# Content plan

Use when: the founder wants to decide which tutorials, teardowns, comparison guides or posts to write next and keep a sustainable solo publishing calendar. Not for: writing the full article itself (use [content piece](./content-piece.md)) or auditing already-published posts (use [content review](./content-review.md)).

## Inputs

- From `.opc/company.md` and an approved positioning card or pasted facts (see [positioning](./positioning.md) if none exists): target buyer, competitive alternatives, market (`cn`, `global`, `both`), weekly hours available for content.
- Whatever real evidence inputs exist: repeated support tickets (`opc-support`), sales objections and win/loss notes (`opc-sales`), search queries from Search Console, and existing published posts.
- Ask only if missing (at most three questions): what questions have real users or prospects asked recently, how many hours per week can you sustain on content, and which primary channel(s) are you focusing on first. Then proceed on stated assumptions.

## Steps

1. **Collect real demand signals before brainstorming**: pull topics from three grounded sources — support questions that block adoption, sales objections that slow deals, and specific search/community queries where buyers compare alternatives.
2. **Deduplicate against existing pages**: check whether an existing post or help article already covers the same reader intent. Prefer updating or merging an existing page over publishing a near-duplicate.
3. **Filter out commodity topics**: drop generic "tips" ideas that any generic summary could answer. Keep only topics where the founder has first-hand experience, reproducible steps, real data, or a clear product workflow.
4. **Rank candidates with a clear tie-breaker (suggested heuristic)**:
   - **Filter first**: keep only evidence-backed topics with available first-hand proof that fit inside the founder's stated weekly hours (mark unbacked ideas `hypothesis` and defer them below evidence-backed work).
   - **Primary sort**: prefer repeated buyer blockers (unresolved sales objections or recurring adoption/support friction tied to the positioning card).
   - **Tie-breaker**: pick the lower-effort topic with faster verifiable proof and a clearer observable reader action.
5. **Size the calendar to one sustainable cadence**: fit only what the founder's weekly hours support (including one master piece on one primary channel) rather than imposing a fixed publishing quota.
6. **Check permission and disclosure early**: if a topic references a real customer or third-party data, mark consent needed before drafting; if consent does not exist, plan an explicitly labeled synthetic example.

## Output

```markdown
## Content plan — <period> (<date>)
- Positioning ref: <approved card or pasted facts> · Market: <cn | global | both>
- Weekly capacity: <founder hours or blank to confirm> · Primary channel: <channel>
- Existing pages to update/merge instead of duplicating: <list or none>
- Prioritization rule (suggested heuristic): filter by evidence & weekly hours -> sort by repeated buyer blocker -> break ties by lower effort.

### Prioritized topic briefs
| Priority | Topic & reader task | Demand source & count (ticket / objection / search) | Unique first-hand material | Target reader action | Est. effort | Consent / review flags |
|---|---|---|---|---|---|---|
| 1 | <specific task solved> | <evidence pointer> | <steps / data / demo> | <one observable action> | <hours> | <none / needs consent> |

### Minimal publishing calendar
| Target date | Master piece | Primary channel | Secondary adaptation (optional) | Review date (after full window) |
|---|---|---|---|---|
| <date> | <topic #1> | <channel> | <channel or none> | <date> |
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-content-plan.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- Every ranked topic traces to a real demand signal (ticket, objection, search/community question) or is deferred/marked `hypothesis`.
- Ranking applies the explicit filter, buyer-blocker priority and effort tie-breaker (labeled as a suggested heuristic).
- Existing posts with overlapping intent were checked for update/merge first.
- Calendar fits the founder's stated weekly hours with no imposed publishing quota.

## Stop and hand off

- Stop for founder selection of which topic brief(s) to draft next; move approved briefs to [content piece](./content-piece.md).
- Pull recurring customer questions from `opc-support` and buyer objections from `opc-sales` whenever refreshing the plan.
- Pass planned landing URLs and conversion events to `opc-analytics` so performance can be reviewed later in [content review](./content-review.md).

Sources: [Google Search Central: Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
