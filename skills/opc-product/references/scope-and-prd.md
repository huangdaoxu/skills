# Scope and lightweight PRD

Use when: a problem has enough evidence and the founder wants a buildable scope: one path, a fixed time budget, acceptance examples, non-goals. Not for: deciding whether the problem is worth solving, which is [evidence synthesis](./evidence-synthesis.md) or a [validation experiment](./validation-experiment.md); technical design and the code itself belong to the coding agent, with build-or-buy choices in `opc-ops`.

## Inputs

- The evidence table or validation card, and the decision entry with its limit if `.opc/decisions.md` exists.
- Constraints: platforms, data the feature touches, anything `opc-legal` or `opc-ops` already flagged.
- Ask if missing: the time budget the founder will spend (the appetite); the first user and the trigger; what must not break for existing customers.

Money facts used here: `paid` = the processor reports success; `entitled` = access or delivery granted in your own system. They are checked separately.

## Steps

1. Problem: one paragraph naming the user, the trigger and the obstacle, with pointers to the evidence.
2. Appetite: the founder's fixed time budget. Time is fixed; scope is what moves.
3. One path from trigger to result: the steps the user takes and what they see at the end. Anything off this path is a candidate non-goal.
4. Non-goals: the features and cases deliberately left out, each with one line on why.
5. Rabbit holes: known unknowns (an integration, a data migration, an edge case) and how the scope avoids each, such as a manual fallback or a narrower first version.
6. Acceptance examples, each written as "It's done when …" with an outcome someone can observe:
   - the normal path;
   - a failure (bad input, a third party down) and what the user sees;
   - cancel or undo, and recovery after an interruption;
   - if money is involved: `paid` and `entitled` are separate checks, and access is granted once per payment even when the payment notice arrives twice.
7. Must not break: the existing customer flows this change touches, each with a check someone can run before and after release.
8. Requirements that cannot be cut: personal data handling, security, legal text, anything promised in a contract. List each with its source.
9. After release: the event or check that shows users got the result, who defines it (`opc-analytics`), and the date to look.
10. If the work will not fit the appetite, cut from the end of the path or move it to a non-goal. Never cut acceptance examples, must-not-break checks or the requirements in step 8.

## Output

```markdown
## PRD: <name> · <yyyy-mm-dd>
- Problem: <user, trigger, obstacle> · Evidence: <pointers>
- Appetite (founder): <time budget> · Decision: <D-id or none>

### Path
1. <trigger> → 2. <step> → … → <result the user sees>

### Non-goals
- <excluded> — <why>

### Rabbit holes
- <unknown> → <how scope avoids it>

### Acceptance examples
- It's done when <normal path outcome>
- It's done when <failure case outcome>
- It's done when <cancel / undo / recovery outcome>
- It's done when <paid → entitled outcome, once per payment, if money is involved>

### Must not break
- <existing flow> — check: <how, before and after release>

### Cannot be cut
- <requirement> — source: <…>

### After release
- Check: <event or observation> · defined by: <opc-analytics or founder> · on: <date>
```

Shown in the reply. With consent, save as `.opc/docs/opc-product-<yyyymmdd>-prd-<slug>.md` if `.opc/` exists.

## Checks before you present it

- There is exactly one path, and every step on it is needed for the result.
- The appetite is the founder's figure; no estimate has replaced it.
- Every acceptance example and must-not-break check is observable by someone other than the builder.
- Non-goals and the cannot-cut list are both present.

## Stop and hand off

- Building: the coding agent, against the acceptance examples. Release gates and rollback: `opc-ops`.
- Event definitions for the after-release check: `opc-analytics`. Whether a user can complete the path: `opc-usability`.
- Requirements about personal data, legal text or contract promises: `opc-legal`, or a lawyer if it is not installed.
- Anything in the scope that has been promised to a named customer: confirm with the founder before it is cut.

Sources: [Shape Up: Write the Pitch](https://basecamp.com/shapeup/1.5-chapter-06) · [GOV.UK Service Manual: writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) · [Stripe Docs: fulfil orders](https://docs.stripe.com/checkout/fulfillment)
