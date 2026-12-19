# Evidence synthesis

Use when: interview cards, tickets, reviews or survey answers must be turned into an evidence table for a product decision. Not for: running the interviews, which is [customer interviews](./customer-interviews.md); ranking a period's requests and complaints is [feedback digest](./feedback-digest.md).

## Inputs

- The decision the evidence is for (build, change, stop) and the question behind it.
- The raw material with pointers: record cards, transcripts, tickets, reviews, survey exports. Read originals, not earlier summaries, where they exist.
- Use only material that may be used for product research: interviews within their consent scope; tickets and chats as the privacy policy allows. If unsure, ask `opc-legal` or a lawyer before using it.
- Ask if missing: the decision; which period and sources are in scope; which segments matter (for example paying vs free, solo vs team).

## Steps

1. One observation per row: what a person did or said, with a pseudonymous source id, the date and a pointer to the original. Use a short excerpt with identifying details removed, or a paraphrase marked as one; your reading of it goes in another column.
2. Choose the counting unit for the question and keep it: people for "who has this problem", buying accounts for "who would pay". Several users at one buyer are one buying account. The same person or account across channels is one source; list the channels it came through. Sources you cannot link (anonymous reviews, handles) are counted apart as unlinked; when an overlap is uncertain, show a range.
3. Group observations by situation, task and obstacle, not by requested feature. Name each group by the problem.
4. For each group record: independent sources in the chosen unit, as a count of the eligible total where one exists (for example 4 of 31 paying accounts); segments represented; the strongest behaviour seen (paid, built a workaround, switched, complained, wished); and the cost people described in their own terms.
5. Put counter-examples beside each group: people in the same situation without the problem, people who solved it well another way, people who left for reasons unrelated to it. Write what observation would reverse the finding.
6. Mark what is unknown: segments you have not heard from, questions nobody could answer, groups resting on one account. When a share is shown, show the raw count beside it.
7. Rate confidence, not by how often one person repeated something:
   - high: several independent sources with behaviour (paid, built a workaround, switched) and no unexplained counter-evidence;
   - medium: several sources, but mostly statements, or behaviour from one segment only;
   - low: one source, statements only, or unresolved counter-evidence.
   A single large customer driving a group is a custom-work signal, flagged as such.
8. State what the evidence supports for the decision, what it does not, and the next test if confidence is low.

## Output

```markdown
## Evidence table: <decision> · <yyyy-mm-dd>
Scope: <sources, period, segments> · Unit: <people / buying accounts> · Not covered: <…>

| finding (problem) | sources (n of eligible) | unlinked | segments | strongest behaviour | cost described | counter-evidence | would reverse it | confidence |
|---|---|---|---|---|---|---|---|---|

### Observations behind each finding
| finding | source id | date | excerpt, identifiers removed (or "paraphrase") | pointer | our reading |
|---|---|---|---|---|---|

### Unknown
- <segment or question> → <how to find out>

### For the decision
- Supports: <…> · Does not support: <…> · Next test: <…>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-evidence-<slug>.md` if `.opc/` exists.

## Checks before you present it

- Every finding traces to original observations with ids, dates and pointers.
- One counting unit per finding; no account is counted twice; one loud account does not carry a finding alone.
- Each finding shows counter-evidence, or says none was found after looking.
- Excerpts carry no identifying details and are kept apart from interpretation.

## Stop and hand off

- The decision is the founder's; use `opc-hq` for the do / don't / stop memo and its limit.
- Low confidence on the riskiest assumption: [validation experiment](./validation-experiment.md).
- Findings that are bugs or outages: whoever maintains the code, or `opc-ops` when several accounts are affected.
- A participant withdraws: remove their rows from every table and tell the founder which files changed.

Sources: [GOV.UK Service Manual: analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session) · [GOV.UK Service Manual: learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)
