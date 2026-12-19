# AI regression

Use when: a production AI feature starts producing wrong answers, broken tool calls, missed refusals or unexpected cost or latency jumps, and the founder needs to isolate what changed safely and propose a permanent regression case. Not for: building an initial eval suite (use [AI eval set](./ai-eval-set.md)) or executing a production rollback itself (hand off to `opc-ops`).

## Inputs

- Incident details: timestamp(s), affected feature, support ticket pointer (`opc-support`), current vs last known-good pinned model snapshot ID, prompt/config hash, retrieval index version and tool/API versions.
- Redacted failure transcript or trace pointer (keep raw customer payloads outside `.opc/`), plus dated unit prices in one common currency for planned reproduction or diagnostic runs.
- Ask only if missing, at most three questions: what bad outcome happened versus expected outcome, is the last known-good version reproducible in isolation, and what common-currency spend cap and data destination you approve before live calls. Then proceed on stated assumptions.

## Steps

1. **Assess live customer impact and contain first**:
   - If severe production errors are active — wrong external mutations, billing or state corruption, data exposure, or unsafe responses — hand off containment immediately to `opc-ops` (rollback, pin prior model snapshot or disable feature flag) and `opc-support` (customer outreach).
   - If `opc-ops` is not installed, give the founder the exact affected model/prompt/release version and a proposed pause, flag-disable or rollback action for immediate founder approval before debugging.
2. **Capture the failure factually without leaking PII**: log the exact failing stack (pinned model ID, prompt hash, params, retrieval version, tool schemas, environment), observed vs expected outcome, and pointer to the full trace in your secure log store with zero PII in `.opc/`.
3. **Configure an isolated reproduction environment and bound spend before any live run**: never replay a failed external action against production; configure an isolated resettable sandbox with simulated side effects and redacted trigger input. Sum the maximum cost of every billable call (model tokens, tool fees, retries and judge calls) in one common currency with dated prices across separate subtotals for failing runs, known-good runs, diagnostic runs, retries and judges, counting reused runs once. Unknown call limits or prices mean plan-only with zero live calls; get explicit founder approval for cases, trials, data destination and spend cap, and check `spent + committed + next batch max <= approved cap` before each batch.
4. **Isolate the changed layer one variable at a time (proposed five-layer check)**: test independently across model/provider, prompt/instructions, retrieved context/data, tools/environment, and grader/harness.
5. **Distill a minimal case, record matched counts, and classify frequency or severity changes honestly**:
   - Strip unrelated context and PII while preserving the trigger. Run matched isolated trials (`k`) on the current version and (when available) the last known-good version, recording attempts, failures, missing/errored runs, and severe outcomes for each version.
   - Classify honestly across four outcomes so rate jumps such as 1/100 to 90/100 are never hidden as pre-existing bugs. Use `new regression` when known-good had zero failures and the current build reproduces the failure; `frequency or severity regression` when a pre-existing failure mode materially worsened in rate or severity; `unchanged pre-existing failure` when rate and severity match on both versions; and `inconclusive` when the prior snapshot is unavailable or runs are mixed, non-reproducing or missing too much evidence even with both snapshots present.
6. **Propose adding the case to `dev` in `ai-eval-set` and verify fixes with evidence**: propose adding the minimal case with `bucket = historical failure`, `suite = regression`, and `split = dev` (keep any inspected or tuned-on incident family in `dev`, never `holdout`). Keep status `unverified` until a candidate fix passes both this case and the full regression suite under [AI version comparison](./ai-version-comparison.md) with recorded run ref, matched trials and zero severe errors.

## Output

```markdown
## AI regression triage & case — <incident slug> (<date>)
- Severity & containment: <severe — rollback routed to `opc-ops` or founder | contained | non-blocking>
- Ticket / trace pointers (originals outside `.opc/`): <support ID / secure trace URL>
- Failing stack: <model ID, prompt hash, data/index ver, tool ver> · Last known-good: <version or unavailable>
- Spend cap (`<ISO currency>`, price source & date `<ref>`): Subtotals `failing <amt> + known-good <amt> + diagnostics <amt> + retries <amt> + judge <amt> = <max bound>` · Approved cap `<amt>` · Destination `<provider>` (`plan-only` if unapproved/unbounded)

### Matched version reproduction & isolation matrix (isolated, simulated side effects)
| Stack / layer checked | Changed? | Attempts | Failures | Missing / errored | Severe outcomes | Status (`ruled in` / `ruled out` / `inconclusive`) |
|---|---|---|---|---|---|---|
| Last known-good baseline | — | `<n or n/a>` | `<f>` | `<m>` | `<s>` | baseline |
| Current failing stack | — | `<n>` | `<f>` | `<m>` | `<s>` | `<classification>` |
| Model / prompt / data / tool / grader | `<y/n/unk>` | `<n>` | `<f>` | `<m>` | `<s>` | `<status>` |

### Proposed minimal regression case (for approval to add to `ai-eval-set`)
- Case ID: `<R-xxx>` · `origin_group`: `<group>` · `bucket`: `historical failure` · `suite`: `regression` · `split`: `dev` (inspected/tuned family stays out of `holdout`)
- Classification: `<new regression | frequency or severity regression | unchanged pre-existing failure | inconclusive>`
- `initial_state` & redacted minimal input: <isolated state + trigger>
- Expected verified outcome & severe error rule: <deterministic check + forbidden behavior>
- Verification status & evidence: `<unfixed | fix proposed | verified (compare report ref + matched trials + 0 severe errors)>`
```

With founder approval of the redacted note and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-ai-regression-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Live severe impact triggers immediate containment handoff to `opc-ops` (or an explicit pause/rollback proposal for the founder if standalone).
- Reproduction runs in an isolated simulated-side-effect sandbox only after the Step 3 spend-bound, approval and pre-batch cap checks pass.
- Matched attempts, failures, missing/errored runs and severe outcomes distinguish `new regression`, `frequency or severity regression`, `unchanged pre-existing failure` and `inconclusive`.
- Inspected or tuned incident cases stay in `split = dev` (never `holdout`), suite addition is proposed, and fixes require recorded verification evidence and zero severe errors.

## Stop and hand off

- Stop for founder approval before running paid reproduction batches, changing production prompts or models, adding cases to the eval suite, or notifying affected customers.
- Hand off emergency rollback, model pinning, guardrails and release gates to `opc-ops`, customer replies to `opc-support`, proposed suite additions to [AI eval set](./ai-eval-set.md), and fix verification to [AI version comparison](./ai-version-comparison.md).

Sources: [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
