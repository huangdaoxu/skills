# Problem discovery

Use when: the founder has an idea or a market in mind and wants to know whether the pain is real and what people use today, before talking to anyone. Not for: interviewing specific people, which is [customer interviews](./customer-interviews.md); how to describe the product to buyers is `opc-growth`.

## Inputs

- The idea in one sentence, the people who are supposed to have the problem, and the market (`cn`, `global`, `both`) from `.opc/company.md` or the founder.
- What the founder already knows first-hand, kept apart as their own experience.
- Ask if missing: who has the problem and in what situation; which decision this feeds (pursue, narrow, drop); how much time the founder will spend on this research.

## Steps

1. Write the problem as a situation, not a solution: "When <situation>, <who> struggles to <job> because <obstacle>." List the founder's beliefs about it separately, as assumptions to test.
2. Map what people do today, including non-software answers: a spreadsheet, a person they pay, an in-house script, a competitor, doing nothing. For each, note who uses it, what it costs them in money or time, and what goes wrong.
3. Search for unprompted complaints where these people already talk, by market:
   - `global`: low-star reviews of the alternatives in app stores and software review sites, Reddit, Hacker News, Stack Overflow, issues on open-source alternatives;
   - `cn`: 应用商店评论, 小红书, 知乎, V2EX, 即刻, B 站 comments, 公众号 articles and their comments.
   Many of these need a login or block automated reading. Read only what you can open. For the rest, give the founder exact search queries per platform and ask them to paste back what they find, with link and date. List every platform not searched under Unknown. Never fill a gap from memory or write "typical complaints".
4. For each find keep the link, the date and a short excerpt without the author's name, handle or other identifying details. Quote only public posts; material from closed groups is paraphrased and marked as a paraphrase.
5. Note the behaviour behind each find. A suggested order, strongest first (the founder may weigh it differently): already paying for a workaround → built their own workaround → switched tools because of it → complained → wished for a feature. Note whether the person complaining is the one who would pay.
6. Count independent people, not posts. One person posting in three places counts once; a thread of agreement counts as the people who add their own case. When you cannot tell whether two handles are the same person, show a range ("4–6 people").
7. Look for counter-evidence on purpose: people satisfied with an alternative, reasons people do not bother, a platform or legal blocker (pass that to `opc-legal`). Write down what finding would reverse the recommendation.
8. Write the opportunity note and recommend one next step: interviews, a [validation experiment](./validation-experiment.md), or dropping the idea.

## Output

```markdown
## Opportunity note: <problem> · <yyyy-mm-dd>
- Problem: When <situation>, <who> struggles to <job> because <obstacle>
- Decision it feeds: <pursue / narrow / drop> · Research time spent: <h of founder's limit>
- Founder's assumptions (untested): <…>

### What people use today
| alternative (incl. doing nothing) | who uses it | cost to them | what goes wrong | source |
|---|---|---|---|---|

### Evidence
| excerpt, identifiers removed (or "paraphrase") | behaviour | payer? | market | link | date |
|---|---|---|---|---|---|
- Independent people: <n or range> · Strongest behaviour seen: <…>

### Counter-evidence
- <…, link> · Would reverse the recommendation: <…>

### Unknown
- Not searched: <platform> → queries for the founder: <…>
- <segments not found, questions not answered>

### Next step
<interviews with whom / which assumption to test / drop, and why>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-opportunity-<slug>.md` if `.opc/` exists.

## Checks before you present it

- Every excerpt has a link and date, carries no name or handle, and nothing is invented, composited or recalled from memory.
- Counts are of independent people; repeated posts are merged and uncertain overlaps shown as a range.
- Platforms not searched are listed under Unknown.
- Doing nothing appears among the alternatives.
- Assumptions are listed as assumptions, not findings; no market size, revenue or growth figure appears without a source and date.

## Stop and hand off

- Posting questions, replying in threads or messaging people: drafts only; the founder posts.
- Collect only links and public words; no personal data beyond the public post.
- A legal or platform blocker: `opc-legal`. How much time and money to put in next: `opc-hq`.

Sources: [GOV.UK Service Manual: how the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) · [GOV.UK Service Manual: learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)
