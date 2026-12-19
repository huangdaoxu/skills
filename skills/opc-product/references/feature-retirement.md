# Feature retirement

Use when: the founder considers removing or replacing a feature, a plan, an API endpoint or an integration. Not for: changing what existing customers pay, which is `opc-finance`; closing the whole company needs a lawyer and an accountant.

## Inputs

- Usage by account over a window long enough to include monthly and yearly tasks, not just recent clicks.
- What was promised: plan descriptions, the terms of service, contracts and pilot terms that mention the feature.
- Integrations and API consumers that call it; data the feature stores; other features and jobs that depend on it.
- Ask if missing: why retire it (cost, risk, focus); which paying plans include it; any contract that names it.

Money facts used here: `paid` = the processor reported success for a plan that includes the feature; `entitled` = the account has access to it, and until when.

## Steps

1. Build the dependency list by account, not by event: active accounts, paying plans that include it, API consumers and integrations, rare but critical uses (month-end exports, annual reports), internal dependencies.
2. Low usage alone does not justify removal. Check rare critical uses and written promises, and draft a few questions for the founder to send to accounts that use it, asking how they would cope.
3. Compare four options: fix, freeze (keep it, no new work), replace, retire. For each: cost to keep, risk, customer impact, revenue at stake.
4. Check what was promised before anything is announced: `opc-legal` reviews the terms and contracts. If it is not installed, list every written promise with its pointer and the open questions, for the founder and a lawyer. The founder then approves or rejects the plan.
5. If the choice is to retire, plan:
   - the migration path: a replacement, or an export in a format the customer can use elsewhere, tested before it is offered;
   - the migration window, long enough for API consumers to ship their changes (ask them; do not assume);
   - the notice: who, through which channel, when, and a reminder before switch-off;
   - the data: what can be exported, how long it is kept, when and how it is deleted;
   - money: credits or refunds for accounts that `paid` and stay `entitled` past the switch-off, decided by the founder with `opc-finance`, or with the processor's records if it is not installed;
   - per account: last contact, migration or export check, what would pause the plan, and who acts;
   - rollback: how the feature is turned back on if a migration fails, and who does it.
6. For an API, propose response headers. `Deprecation` (a date such as `@1688169599`) says the resource is or will be deprecated without changing its behaviour. `Sunset` (an HTTP date such as `Sat, 31 Dec 2018 23:59:59 GMT`) is a hint of when it is likely to stop responding, not a guarantee. The Sunset date must not be earlier than the Deprecation date.
7. Each stage needs its own approval: the notice (drafted by you or `opc-support`, sent by the founder) → no new users → migration support → switch-off → data handled as announced. `opc-ops` prepares each production change, rollback first; without it, the founder makes the change by hand.
8. An account is resolved when it has migrated, with evidence, or when the founder has approved an exception for it (credit, extension, separate arrangement). Silence is not resolved: an unreachable paying account stays open. Recheck usage just before access is turned off and again just before data is deleted; new use pauses that step.
9. Close only when every dependent account is resolved and the data was handled as the notice said.

## Output

```markdown
## Retirement plan: <feature> · <yyyy-mm-dd>
- Why: <…> · Decision (founder): <option, date> · Promises checked by: <opc-legal or founder with lawyer, date>

### Dependencies
| account or consumer | plan (paid, entitled until) | how it uses the feature | rare but critical? | promised in writing? (pointer) | last contact | migration or export check | pause if | owner | status: resolved / exception approved / open |
|---|---|---|---|---|---|---|---|---|---|

### Options
| fix / freeze / replace / retire | cost | risk | customer impact | revenue at stake |
|---|---|---|---|---|

### Plan (each stage approved separately)
- Migration path: <…> · tested: <how> · Window: <from → to, based on …>
- Notice: <who, channel, dates> · drafts: <pointers> · sent by: founder
- Data: export <…> · kept until <…> · deleted on <…>
- Money: <credits / refunds, approved by founder>
- API signals (proposed): Deprecation <@epoch> · Sunset <HTTP date, not earlier>
- Rollback: <how> · by: <who>

### Close-out
- Accounts resolved: <n of n> · Exceptions approved: <list> · Usage rechecked before switch-off and before deletion: <dates> · Data handled as announced: <evidence>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-retire-<slug>.md` if `.opc/` exists.

## Checks before you present it

- Dependencies are counted by account and include rare critical uses.
- Written promises were checked and are cited, before any notice.
- The data plan says what is exported, kept and deleted, and when.
- No account is closed on silence; every exception has the founder's approval.
- If both API headers are proposed, Sunset is not earlier than Deprecation.

## Stop and hand off

- Notices to customers are external: drafts only; the founder sends them.
- Terms and contracts: `opc-legal`. Credits and refunds: `opc-finance`. Switch-off and data deletion: `opc-ops` prepares each change and the founder approves it. Without these skills, the founder does each step by hand from this plan.

Sources: [GOV.UK Service Manual: retiring your service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service) · [RFC 9745: the Deprecation HTTP response header field](https://www.rfc-editor.org/rfc/rfc9745) · [RFC 8594: the Sunset HTTP header field](https://www.rfc-editor.org/rfc/rfc8594)
