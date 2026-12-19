# Continuity: when the founder is offline

Use when: the founder will be away (holiday, illness, travel, a day job crunch), wants a standing "if I am unreachable" card, or is back and must catch up. Not for: an outage happening now, which is `opc-ops`; changing who has access to what is `opc-ops` as well.

## Inputs

- The absence window, or "standing card" if there is none yet.
- From `.opc/` if present: `company.md` (tools and vendors, service hours and channels, professional contacts), `calendar.md` (items in the window), `tasks.md` (open commitments), and the latest continuity card in `.opc/docs/`.
- Ask if missing: whether anyone may act while the founder is away and what they may do; what customers have been promised (service hours, deliveries); how the founder can be reached in an emergency, if at all.

## Steps

1. List the accounts the company cannot run without: domain registrar and DNS, hosting or cloud, code host, payment processor, bank, email, app stores, model APIs. For each, note whether the founder is the only admin and whether two-factor recovery depends on a single phone. Record where recovery material is kept as a pointer; never the codes themselves.
2. List what expires or falls due inside the window plus a margin the founder chooses: domain and certificate renewals, subscriptions charged to a card that may expire, filings and contract dates from `calendar.md`. For each, propose one: the founder pays or files early, the date is moved with the other party (draft the request), or the risk is accepted.
3. List where alerts go: payment failures, downtime, support messages, legal or platform notices. An alert that only reaches the founder is a gap.
4. List obligations in the window: open customer commitments, deliveries, contract notices. For each, propose: finish before leaving, move (draft the message), or accept the risk explicitly.
5. Cover during the absence. A service counts as covered only when all three hold: a named person already has a role in the provider's own team or delegation feature (never a shared password); the service's alerts reach that person; and there is evidence they can do the task, for example they did it once while the founder watched. Anything less is a gap.
6. For each gap, or if nobody may act: write a pause plan. What keeps running, what stops, and the customer notice (draft) that says when replies resume.
7. Long-term incapacity or death is estate planning, not cover, and the provider features for it do not help during an absence. A GitHub successor can only archive or transfer the owner's public repositories, after presenting a death certificate or obituary and a waiting period, and cannot sign in to the account. Google's Inactive Account Manager acts only after the account has been inactive for the period the owner set, and then notifies chosen contacts or shares selected data with them. Note which are set up; the rest is a question for a lawyer.
8. Walk through one day unreachable: payment account frozen, site down, a customer demanding a refund. For each, can the card's plan handle it? List the gaps.
9. On return: check every channel from the last `covered through` point to now, merge duplicates and list what was missed. Each item stays open until its outcome is verified. If anything on the card changed, propose a new dated card; earlier cards are not edited.

## Output

```markdown
## Continuity card · <absence from → to, or standing> · <yyyy-mm-dd>
| system | what breaks without it | sole admin? | recovery path (pointer) | renews or expires | alerts go to | covered by (role, evidence) or gap |
|---|---|---|---|---|---|---|

### Due in the window
| item | date | source | proposal: pay or file early / move (draft) / accept risk | founder's yes |
|---|---|---|---|---|

### Who may act
- Role: <…> · may: <…> · may not: <…> · access via: <provider feature> · evidence they can: <…>
- Pause plan for the gaps: <what runs, what stops, customer notice draft>

### Estate tools (not cover)
- <provider feature>: set up / not set up

### Walk-through gaps
- <scenario> → <gap> → <fix or accepted risk>

### On return
- Covered through: <channel: timestamp> · Missed: <items> · Open until verified: <items>
```

Shown in the reply. With consent, save as `.opc/docs/opc-hq-<yyyymmdd>-continuity.md` if `.opc/` exists; a changed card is a new file.

## Checks before you present it

- No passwords, recovery codes, account numbers or personal contact details in the card.
- Every item due in the window has a date and a source, or is `to-verify`.
- Every sole-admin account has either a recovery path or is listed as a gap.
- No service is marked covered without a role, an alert route and evidence.
- The walk-through found at least the gaps the founder accepted knowingly.

## Stop and hand off

- Granting anyone access, setting up delegation, paying or filing early and sending customer notices each need the founder's approval of the exact change; the founder makes the change.
- Access review, backups and recovery tests: `opc-ops`.
- Powers of attorney, signing authority, estate planning or anything about the company acting without its owner: a lawyer.
- Dates added or moved: [due dates](./due-dates.md).

Sources: [GitHub Docs: personal repository access, about successors](https://docs.github.com/en/repositories/creating-and-managing-repositories/access-to-repositories) · [Google Account Help: Inactive Account Manager](https://support.google.com/accounts/answer/3036546)
