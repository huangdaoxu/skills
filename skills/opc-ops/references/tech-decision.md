# Build, buy or use a hosted service

Use when: a choice affects stored data, a public interface, recurring cost or the founder's ability to operate the product. Not for: writing the implementation, which goes to the maintainer.

## Inputs

- Read the accepted user task, existing design records, vendor terms and capacity in the project or `.opc/company.md`. Check `.opc/decisions.md` for earlier constraints.
- Ask only if missing. What must keep working? What load and budget should the choice handle? What must be recoverable if the supplier disappears?
- Use labelled scenarios for unknown demand. Leave an unverified vendor capability open.

## Steps

1. Define the decision in one sentence. Give a user-visible result and a failure the product cannot accept.
2. Identify the decision deadline and the cost of keeping the current approach until then.
3. Compare keeping it, buying a component to run yourself, using a hosted service and building only the missing part. Use the same workload and time horizon.
4. For each option name who handles upgrades, incidents, backups and support when the founder is unavailable. Include setup time, ongoing work and migration cost.
5. Check where the data goes, how to get it back and whether another system could read the export. Use [data map](./data-map.md) if a new party would receive it.
6. Trace the worst credible failure for each viable option. Include loss of access, a sudden bill or a supplier outage when relevant.
7. Remove options that break a stated constraint. For an unverified requirement, propose the cheapest reversible check that could rule the option out.
8. Recommend one option conditionally. Record the cost accepted, the alternative it beats and the observation that would reverse the decision.
9. Keep the record proposed until the founder decides. Link the prior decision if the new one replaces it. Preserve its history.

## Output

```markdown
## Technical decision <subject>
- Status: <proposed or founder decision with date> · prior record: <pointer or none>
- Need: <task and failure to avoid> · constraints: <load, hours, budget and horizon>
- Evidence: <dated sources> · assumptions: <unverified inputs>

### Option <keep / buy / host / build>
- Cost: <setup, running and exit costs with currency> · work: <hours and owner>
- Dependencies: <data recipients and operator> · failure: <impact and recovery>
- Exit: <export, replacement and untested steps> · disqualifier: <constraint or none>

### Proposal
- Choice: <recommendation and reason> · downside: <cost or limitation accepted>
- Next check: <test and result that changes the choice> · revisit when: <condition>
```

With consent, save as `.opc/docs/opc-ops-<yyyymmdd>-decision-<topic>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Compare the same availability, load and support coverage for every option.
- Check whether doing nothing or reducing scope still meets the need.
- Distinguish a documented export feature from a successful migration test.

## Stop and hand off

- Stop before signing up, accepting terms, buying, uploading data or starting a trial that could incur charges.
- Give `opc-finance` uncertain running costs, counsel the proposed terms and the maintainer the smallest proof needed.
- If the founder decides, give `opc-hq` the decision, alternatives, limits and revisit condition for the decision log.

Sources: [Michael Nygard on architecture decision records](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) · [UK Government purchasing strategy](https://www.gov.uk/guidance/define-your-purchasing-strategy)
