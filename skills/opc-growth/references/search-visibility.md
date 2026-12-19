# Search visibility

Use when: the founder wants to make a product site, documentation or comparison pages discoverable in search engines (Google overseas, or Baidu and buyer-relevant engines in mainland China) and Google's generative AI search features without wasting time on unproven hacks. Not for: writing individual articles (use [content piece](./content-piece.md)) or paid search advertising.

## Inputs

- Product domain, key URLs (homepage, docs, pricing, comparison/use-case pages), target market (`cn`, `global`, `both`) and languages.
- Access to Google Search Console for `global` or [百度搜索资源平台](https://ziyuan.baidu.com/) for `cn`, plus an approved positioning card or pasted facts (see [positioning](./positioning.md) if none exists).
- Ask only if missing (at most three questions): which market(s) and search engines matter to your buyers, do you have webmaster-tool access (Search Console / 百度搜索资源平台), and which concrete buyer questions and review window fit your cadence. Then proceed on stated assumptions.

## Steps

1. **Verify per-URL crawlability, indexing and eligibility for your target market first** (skip optimization until technical eligibility is known):
   - **For `global` (Google Search)**: treat [`site:` search](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) strictly as a rough hint — it does not list all indexed URLs. In Google Search Console, run per-URL inspection for each critical page: record indexing status, Google-selected canonical, rendered main content (not an empty JS shell or accidental `noindex`/`robots.txt` block), and the property's effective or inherited [Search generative AI control](https://support.google.com/webmasters/answer/16908024) (a crawlable site can still be excluded if a parent property opted out).
   - **For `cn` (mainland China)**: check indexing in the engines target buyers actually use, such as Baidu via [百度搜索资源平台](https://ziyuan.baidu.com/). Verify the site loads cleanly from mainland China networks without blocked scripts or CDNs, and send ICP filing status (if using mainland hosting or required by local rules) to `opc-legal`.
   - If you do not have webmaster-tool access, mark those checks `unknown` and list the exact owner inspection steps instead of guessing.
   - Ensure crawlers see the same core content users see (never cloak), reduce duplicate URLs, check basic mobile/page experience, and — if a sitemap helps — draft a sitemap submission plan for the founder to review and submit.
2. **Build non-commodity, answer-ready pages anchored in positioning**:
   - Prioritize pages buyers search before switching (no fixed page cap; fit to founder capacity): clear product/category explanation, honest comparisons against real alternatives, reproducible how-to guides, and transparent pricing/docs.
   - Include first-hand details AI systems and readers cannot synthesize from generic summaries (exact workflows, constraints, tested outputs, clear authorship and update dates).
   - Add valid structured data where it matches visible page content without treating schema as a magic ranking lever.
3. **Avoid spam traps and wasted "AI-SEO hack" busywork**:
   - Never mass-generate thin doorway or scaled AI pages for keyword variations (violates Google spam policies and risks demotion or removal).
   - Skip busywork Google states is not required for generative AI search: `llms.txt` is ignored by Google Search (optional only if another tool you care about reads it), artificial micro-"chunking" is unnecessary, and inauthentic forum mention spam backfires.
4. **Measure on the founder's chosen review window**:
   - Google notes search changes can take anywhere from hours to months; let the founder choose a practical review window rather than tweaking daily.
   - In Search Console, monitor clicks, impressions, high-CTR pages, trending query groups and the Generative AI performance report (where available).

## Output

```markdown
## Search & AI-answer visibility audit — <domain> (<date>)
- Market & search engines: <cn / global / both> · Webmaster tool access (Search Console / 百度搜索资源平台): <yes | no — owner checks listed>
- Buyer questions targeted (tied to positioning): <list>

### Per-URL technical & eligibility checks (`global` Google and/or `cn` mainland China)
| Critical URL / scope | Indexing check (Console / 百度搜索资源平台) | Selected canonical | Rendered content / CN load check | Effective / inherited Google AI control (or CN ICP pointer -> `opc-legal`) | `site:` hint | Status / owner check |
|---|---|---|---|---|---|---|
| `<global URL>` | <indexed / not / unknown> | <canonical / unknown> | <clean / blocked / unknown> | <included / excluded / inherited / unknown> | <hint only> | <exact fix or owner step> |
| `<cn scope / URL>` | <Baidu/engine status / unknown> | <canonical / unknown> | <loads in mainland CN? y/n/unknown> | <ICP filing status -> `opc-legal`> | <hint only> | <exact fix or owner step> |

### Priority pages to create or improve (sized to founder capacity)
| Page / URL | Buyer query & intent | Unique first-hand proof to include | Action (new / rewrite / consolidate) | Priority |
|---|---|---|---|---|
| <url> | <query> | <workflow / honest comparison / docs> | <action> | <rank> |

### Proposed technical actions (awaiting founder approval) & skipped hacks
- Proposed edits / sitemap submission draft: <exact file or Search Console action for founder to approve and execute>
- Explicitly skipped: <scaled thin pages, spam backlinks, unproven GEO hacks>
- Measurement plan & founder review window: <Search Console reports · founder-chosen revisit date>
```

Propose saving to `.opc/docs/opc-growth-<yyyymmdd>-search-visibility.md` only if `.opc/` exists and the founder approves the path and body; re-read before writing (re-preview if changed) and use a fresh slug if the path exists. Without consent or `.opc/`, return the draft inline.

## Checks before you present it

- `site:` is used only as a rough hint. For `global`, per-URL indexing, canonical, rendered content and effective/inherited Search generative AI control are recorded; for `cn`, target-engine indexing (e.g., 百度搜索资源平台), mainland loading and ICP filing handoff to `opc-legal` are included, or marked `unknown` with owner checks.
- Scope clearly matches target market (`cn` / `global`), with no ranking guarantee or fixed timeline (Google notes hours to months; founder picks review window).
- Recommendations avoid scaled thin content, doorway pages and spammy third-party mentions, with no arbitrary page-count caps.
- Any sitemap submission, Search Console control change, `robots.txt`/canonical edit or new page is drafted/proposed only — never submitted or changed before founder approval of the exact change.

## Stop and hand off

- Stop for founder approval of the exact change before editing `robots.txt`, canonicals, sitemaps or Search Console AI controls, submitting a sitemap or URL, or publishing pages; the founder executes submissions and production changes.
- Hand off technical rendering, mainland CDN/loading or server-config fixes to engineering / `opc-ops`, ICP filing checks to `opc-legal`, approved page drafts to [content piece](./content-piece.md), and conversion tracking to `opc-analytics`.

Sources: [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Google Search Central: Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google Search Central: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
