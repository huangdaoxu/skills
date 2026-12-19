# Overseas growth channels and platform rules

> last_verified: 2026-12-19 · review_by: 2027-03-19 · scope: outside mainland China
> A checklist, not professional advice. Rules and numbers change: verify at the linked official pages before quoting anything here.

## Hacker News and Show HN

- Applies when: launching a working technical product, open-source project or substantial tool to developers and founders, or sharing an original technical post.
- Check:
  - For Show HN, confirm users can actually run or play with the product right away, ideally without signup or email walls (blog posts, waitlist landing pages, newsletters and minor point releases are off-topic).
  - Confirm the founder is personally available to answer questions.
  - Never solicit upvotes or comments, never delete and repost, and never use hype punctuation or site-name padding in titles.
  - Never automate posting and never submit AI-generated or AI-edited text in posts or comments; the founder must write HN posts and replies personally.
- Verify at: [Show HN Guidelines](https://news.ycombinator.com/showhn.html) · [Hacker News Guidelines](https://news.ycombinator.com/newsguidelines.html)
- As of 2026-12-19: HN guidelines explicitly prohibit AI-generated text in posts, AI-generated or AI-edited text in comments, automated posting, and quickly generated one-off Show HN submissions.
- Ask a professional: not needed; this is a community rule check.

## Product Hunt

- Applies when: launching a software product or major release to early adopters, makers and startup builders overseas.
- Check:
  - Launch eligibility, maker vs hunter account roles and repeat-launch cadence rules.
  - Promotion, community outreach, off-platform links/sharing and voting-integrity rules.
- Verify at: [Product Hunt Help Center](https://help.producthunt.com/en/) · [Product Hunt Launch](https://www.producthunt.com/launch)
- Open the official page in a browser; its content is not restated here.
- Ask a professional: not needed; this is a platform rule check.

## Reddit

- Applies when: participating in niche communities where target buyers discuss real problems, workarounds and alternatives.
- Check:
  - Read both site-wide Reddit Rules and each target subreddit's sidebar rules before posting or commenting.
  - Participate authentically in communities where you have a genuine interest rather than dropping promotional links.
  - Avoid spam, vote or content manipulation, misleading claims, or impersonating an unrelated user to plug your product.
  - Open Reddit Help's spam policy directly in a browser before posting links.
- Verify at: [Reddit Rules](https://redditinc.com/policies/reddit-rules)
- As of 2026-12-19: Reddit Rule 2 requires abiding by community rules, authentic participation and no spam or content manipulation; Rule 5 prohibits intentionally misleading others or deceptive impersonation; enforcement ranges from warnings to permanent account suspension.
- Ask a professional: not needed; this is a platform and subreddit rule check.

## X

- Applies when: sharing build-in-public progress, product demos, technical threads or founder updates with an international audience.
- Check:
  - Use only X's published interfaces and follow X's Terms of Service.
  - Avoid spamming, flooding, deceptive headers or attribution, and scripted content creation that interferes with or burdens the service.
  - Never crawl or scrape X in any form without prior written consent.
  - Open [X Authenticity](https://help.x.com/en/rules-and-policies/authenticity) directly in a browser before running any automation or cross-posting tool (its content is not restated here).
- Verify at: [X Terms of Service](https://x.com/en/tos) · [X Authenticity](https://help.x.com/en/rules-and-policies/authenticity)
- As of 2026-12-19: the X Terms of Service in force (effective 2026-10-09) expressly prohibit crawling or scraping in any form without prior written consent, spamming, flooding and abusive scripted content creation, and incorporate X's Rules and Policies by reference. X has announced updated terms effective 2027-01-17, with the Section 3 changes from 2027-01-01; re-read the page after those dates.
- Ask a professional: not needed unless running regulated promotions or sweepstakes.

## Newsletters and email

- Applies when: sending product newsletters, onboarding digests or marketing emails to subscribers who opted in.
- Check:
  - Configure domain email authentication (SPF, DKIM and DMARC alignment) before sending.
  - Send only to people who opted in and keep spam complaint rates low.
  - Include a visible unsubscribe link in the message body (without requiring login) plus one-click unsubscribe headers for marketing or subscribed bulk mail.
  - Honor opt-out requests promptly and never impersonate Gmail `From:` headers.
- Verify at: [Google: Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en) · [Google: Email sender FAQ](https://support.google.com/mail/answer/14229414?hl=en) · [Yahoo: Sender Best Practices](https://senders.yahooinc.com/best-practices/)
- As of 2026-12-19: Gmail requires SPF or DKIM — and a DKIM key of 1024 bits or longer — from anyone sending to personal Gmail accounts; Google counts traffic from the same primary domain to personal Gmail accounts over 24 hours, around 5,000 or more, and bulk status is permanent once assigned, requiring SPF, DKIM and DMARC with `From:` alignment for direct mail, plus one-click and visible unsubscribe for marketing/subscribed mail. Separately, Yahoo requires bulk senders to implement SPF, DKIM and aligned DMARC (at least `p=none`), support one-click unsubscribe for marketing/subscribed mail, and honor unsubscribes within 2 days.
- Ask a professional: consult qualified counsel (via `opc-legal`) for commercial-email consent law (such as GDPR/PECR/CAN-SPAM) in your target jurisdictions.

## Google Search and AI features

- Applies when: relying on organic web search, documentation, product pages or generative AI search answers (such as AI Overviews and AI Mode) for ongoing discovery.
- Check:
  - Confirm pages meet technical crawl and index requirements so Search can access and render main content cleanly.
  - Publish original, non-commodity value written for people rather than thin summaries.
  - Avoid spam practices: cloaking, doorway abuse, scraped or scaled low-value content, thin affiliate pages, and scam or impersonation pages.
  - Monitor clicks, impressions and generative AI visibility in Search Console instead of spending time on unproven hacks (`llms.txt`, artificial chunking or inauthentic forum mentions).
- Verify at: [Google Search Central: Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google Search Central: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- As of 2026-12-19: Google Search confirms foundational SEO and people-first non-commodity content drive generative AI search visibility, notes that Google Search ignores `llms.txt`, and provides a Generative AI performance report in Search Console.
- Ask a professional: not needed; technical crawl fixes belong to engineering or `opc-ops`.
