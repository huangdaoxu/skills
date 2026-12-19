# Prepare an app or mini program for review

Use when: the founder wants a submission pack, a pre-flight check or a response to a store rejection. Not for: building or signing the app, which goes to the authorised maintainer.

## Inputs

- Read the release record, store listing, existing rejection notes and [data map](./data-map.md) if available. Find markets, entity and support contacts in `.opc/company.md` or the project.
- Ask only if missing. Which store and territories? Which developer account type and registration date? Which build and restricted features will the reviewer see?
- If console evidence is unavailable, label account eligibility and review status unknown.

## Steps

1. Make one record per store, territory and build. Separate a first submission from an update or a rejected version.
2. Read [mainland distribution](./cn-app-distribution.md) or [global stores](./global-app-stores.md) for the chosen route. Verify current account, filing, category and testing requirements at the official pages.
3. Match the account holder, app identifier, version, signed artifact reference and intended release track. Treat an unresolved ownership mismatch as a hold.
4. Compare the listing, screenshots, age or content rating, support links and purchase descriptions with features available in this build and market.
   For digital goods, check the store's billing and external-link rules for the territory. Review an approved sandbox test that restores eligible purchases without a second charge or duplicate grant.
5. Check permissions, SDKs and actual data flows against privacy answers. Flag differences between fresh install, signed-in use and optional features.
   If users can create accounts, locate the deletion request in the app and any required web route. Verify the outcome from an approved disposable test account or mark it untested. Never delete a real account for review.
6. Draft review instructions from a fresh start to the core result. Identify restricted areas, required resources and an approved demo route. Keep credentials in the store's designated secure channel only.
7. Collect evidence for installation, launch, a declined permission and the main task on supported devices. Check required backend services are available to reviewers.
8. For a rejection, pair each cited rule with the affected screen, proposed correction, new build or metadata version and retest evidence. Leave disputed interpretations for review.
9. Mark each requirement ready, blocked, unverified or inapplicable with a reason. Show any setting that could publish the app automatically after approval.
10. Present the exact pack and release mode for approval. Record submission, review result and actual availability separately after authorised actions.

## Output

```markdown
## Store review <store, territory and build>
- Account: <type and verified status> · owner: <authorised role> · route: <first release, update or resubmission>
- Artifact: <app identifier, version and private pointer> · track: <test or production>
- Requirement: <current rule and dated link> · status: <state, evidence and missing item>
- Listing: <version, claims and links> · privacy: <SDK and permission differences>
- Account deletion: <app and web paths, test evidence or gap> · billing: <permitted route and basis>
- Purchase restoration: <eligible item, restored access and evidence of no duplicate charge or grant>
- Reviewer path: <steps, expected result and secure access location> · device checks: <results or unrun>
- Rejection: <rule, change and retest or none> · assumptions: <untested items>
- Publication mode: <manual or automatic and scope> · founder approval: <pending or exact version>
- Submitted: <receipt or pending> · review: <decision or pending> · available: <verified territories or unknown>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-store-<channel>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Could an external reviewer complete the task without an employee device or real customer data?
- Test whether a restricted feature or third-party library contradicts the listing or privacy answers.
- A previous approval provides no evidence for a changed build or a new territory.

## Stop and hand off

- Stop before account creation, payment, identity submission, granting reviewer access, upload, submission or release. Each needs explicit approval.
- Refer uncertain rights, filings, privacy claims and content classifications to `opc-legal` and counsel.
- Give the maintainer failed device checks. Use [release readiness](./release-readiness.md) before making the reviewed build available.

Sources: [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Google Play review preparation](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) · [Google Play release preparation](https://support.google.com/googleplay/android-developer/answer/9859348?hl=en)
