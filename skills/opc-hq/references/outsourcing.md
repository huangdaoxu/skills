# Outsourcing: buy work from a contractor

Use when: the founder considers paying a freelancer or agency for a piece of work (design, development, content, translation), or is ending such an engagement. Not for: hiring an employee, which needs an employment professional; choosing a software service is `opc-ops`.

## Inputs

- The work, why now, the deadline, and the budget ceiling.
- From `.opc/` if present: `company.md` (capacity, tools and vendors), `decisions.md` (anything already decided about this work).
- Ask if missing: who accepts the work; what data, systems and accounts the contractor would need; what the founder will do with the hours saved.

## Steps

1. Buy or do. Compare, in one table: founder hours to do it, versus founder hours to brief, review and fix it; cash cost; lead time; what the company depends on afterwards; cost of switching away. Use [decide](./decide.md) if the answer is not obvious.
2. If buying, draft the statement of work before talking price:
   - the result, with examples of acceptable output and the format of each deliverable;
   - what is excluded; how many review rounds; how a change is requested and who approves it;
   - milestones, each with its deliverable, the person who accepts it and its payment trigger. For new work, propose paying on acceptance of each milestone rather than in full up front; a schedule already signed is recorded as agreed;
   - ownership of the work, of pre-existing material the contractor keeps, and of any third-party assets (fonts, images, libraries) they bring in;
   - confidentiality, which data they may see, and handover and termination.
3. Start with a small first milestone and accept it before committing to the rest.
4. Ownership must be written down, never assumed. Where checked, the default favours the creator: in Australia a contractor owns the IP they create unless the contract says otherwise; in mainland China, copyright in commissioned software follows the written contract and, without one, stays with the developer ([Computer Software Protection Regulations, art. 11](https://www.gov.cn/zhengce/2013-02/08/content_2602615.htm)); in the US, a commissioned work is "made for hire" only if it falls in one of nine listed categories and both parties signed a written agreement saying so. Do not classify a deliverable yourself. Ask a lawyer in each market involved, through `opc-legal`, who owns each deliverable, which assignment or licence is needed and what pre-existing material is excluded.
5. Propose access per person through their own accounts (collaborator, team member, limited role), never a shared login; the founder grants it. Log each grant with its date and scope; this log is the exit checklist.
6. The named acceptor checks each milestone against its examples and records the evidence. "Done" in a message is not acceptance. Payment follows the agreed trigger, once the founder approves it.
7. Exit: collect source files, editable originals and licences; confirm the ownership document is signed; propose removing every access in the log, rotating any secret the contractor could read, and the final payment. A removed collaborator keeps local clones made earlier, so rotation matters even after access removal.

## Output

```markdown
## Outsourcing: <work> · <yyyy-mm-dd>
### Buy or do
| | do it | buy it |
|---|---|---|
| founder hours (incl. brief, review, fixes) | | |
| cash | | |
| lead time | | |
| dependency and switching cost | | |

### Statement of work (draft)
- Result and acceptance examples: <…>
- Deliverables and formats: <…> · Excluded: <…> · Review rounds: <…>
- Changes: requested by <…> · approved by <founder>
| milestone | deliverable | accepted by | acceptance check | payment trigger | amount (currency) | due | evidence |
|---|---|---|---|---|---|---|---|
- Ownership, pre-existing material, third-party assets: <questions for `opc-legal` and a lawyer>
- Confidentiality and data they may see: <…> · Termination and handover: <…>

### Access log
| system | person | role / scope | granted (date, by founder) | removed | evidence |
|---|---|---|---|---|---|

### Exit checklist (each item proposed for the founder's approval)
- [ ] originals and licences received · [ ] ownership document signed · [ ] access removed · [ ] secrets rotated · [ ] final payment approved
```

Shown in the reply. With consent, save as `.opc/docs/opc-hq-<yyyymmdd>-outsourcing-<slug>.md` if `.opc/` exists.

## Checks before you present it

- Founder review and fix time is counted on the "buy" side.
- Every milestone has an acceptor, a check and a payment trigger; nothing is paid on elapsed time alone unless the signed terms say so.
- Ownership is a written clause marked for review, not an assumption.
- Every access grant has a matching removal line.

## Stop and hand off

- Choosing the contractor, agreeing the price, signing, granting access, accepting work and paying are the founder's actions.
- Contract text and ownership clauses: `opc-legal` and a lawyer in each market involved; whether the arrangement could count as employment: an employment professional.
- Granting and removing access, rotating secrets: `opc-ops`.

Sources: [business.gov.au: prepare a contract with a contractor](https://business.gov.au/people/contractors/prepare-a-contract) · [U.S. Copyright Office: Works Made for Hire (Circular 30)](https://www.copyright.gov/circs/circ30.pdf) · [GitHub Docs: permission levels for a personal account repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository)
