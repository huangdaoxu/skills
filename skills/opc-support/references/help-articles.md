# Turn repeated tickets into a help article

Use when: customers repeatedly get stuck at the same step and a safe answer may help them recover. Not for: deciding which feature to build, which goes to `opc-product`.

## Inputs

- Read the ticket source in `.opc/company.md` or the supplied cases, the current guide and the product version.
- Ask only if missing. Which task should the reader finish? Which versions or roles are affected? Where can the steps be checked safely?
- If there is no safe test, prepare an unverified draft and a test plan.

## Steps

1. Group cases by the step that failed, visible symptom and conditions. Count distinct accounts in the covered period.
2. Separate confirmed recoveries from unanswered threads and temporary workarounds. Keep a case where the usual advice failed.
3. Check whether readers can tell the cases apart. If the same symptom has different causes, start with a visible check that selects the right path.
4. Look for an existing article that answers this search. Propose an edit if the task and audience match.
5. Use the words customers search for in the title. Remove names, identifiers, private links and unique examples.
6. Give each step one action and its expected result. Put prerequisites before the first action and a stop warning before any risky step.
7. Try the draft from a clean, approved example with the reader's role. Record the version, date and last step reached.
8. Try the excluded case. If the reader could follow a harmful path, narrow the instructions or replace them with a private support route.
9. Record the likely cause and any evidence against it. Suggest a review when the affected flow changes or related cases reopen.

## Output

```markdown
## <task or visible symptom>

> Before you start, <check role, version and starting state>. Stop if <exclusion>.

1. <First action>. You should see <visible result>.
2. <Next action>. Check that <result showing the task is complete>.

If <result differs>, <safe next check or private support route and minimal redacted detail>.

### Internal verification
- Period: <dates> · distinct accounts: <count> · confirmed fixes: <count> · unconfirmed cases: <count>
- Existing page: <link or none> · proposal: <edit or new page>
- Example: <clean input> · tested as: <role and version> · date: <when or untested>
- Result: <last confirmed step> · counterexample: <excluded case and outcome>
- Suspected cause: <evidence and assumptions> · owner: <role> · review when: <trigger>
```

With consent, save as `.opc/docs/opc-support-<yyyymmdd>-help-<topic>.md` if `.opc/` exists. Otherwise give it in the reply.

## Checks before you present it

- Can a reader recognise the wrong version or missing permission before acting?
- The instructions work without staff-only controls, or the limitation is explicit.
- The test record describes what actually ran. Unanswered tickets never count as proof.

## Stop and hand off

- Obtain approval before publishing or sending a link. Keep internal verification out of the public copy.
- Give a reproducible defect to the maintainer with a clean example and the failed checkpoint.
- Give `opc-product` repeated confusion or an unmet need with account counts, period and contrary evidence.

Sources: [GitLab ticket lifecycle](https://handbook.gitlab.com/handbook/support/workflows/ticket_lifecycle/) · [Google procedure writing guide](https://developers.google.com/style/procedures)
