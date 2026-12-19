# AI version comparison

Use when: the founder wants to compare two models, prompts, retrieval pipelines or agent configurations fairly on quality and true production cost before switching live traffic. Not for: building an eval dataset from scratch (use [AI eval set](./ai-eval-set.md)) or chasing a single production incident (use [AI regression](./ai-regression.md)).

## Inputs

- From [AI eval set](./ai-eval-set.md), if present: pinned eval set version with frozen case IDs and split, calibrated grader/rubric version, and stop-the-line severe error definitions.
- Version A (baseline) and Version B (candidate): pinned model snapshot IDs, prompt/config hashes, sampling params, tool/retrieval config, dated unit prices in one common currency with source, and the product's actual user retry policy.
- Ask only if missing, at most three questions: which single change differs between Version A and Version B, what actual user retry policy runs in production, and what frozen cases, trial count (`k`), data destination and common-currency spend cap you approve before any live call. Then proceed on stated assumptions without running live calls.

## Steps

1. **Configure the isolated harness only — execute zero live calls in Step 1**: freeze identical case IDs, trial counts (`k`), grader version, and isolated resettable evaluation conditions with simulated side effects across Version A and Version B. Record exact pinned model snapshot IDs and prompt hashes; never hit live external sends, billing or production writes.
2. **Bound spend and obtain explicit approval before any live call**: sum the maximum cost of every billable call (model input/output tokens, tool fees, retries and calibrated judge calls) in one common currency with dated unit prices, showing separate subtotals for Version A offline trials, Version B offline trials, any extra live production-policy simulation calls (counting reused offline runs once), and judge calls. Unknown call limits or prices mean plan-only with zero live calls. Get explicit founder approval for cases, trials, data destination and spend cap (`opc-ops`), and check `spent + committed + next batch max <= approved cap` before each batch.
3. **Compare quality on paired complete cases and separate product failures from missing evidence**:
   - Run `k` independent clean-state trials per task. Separate actual product failures (wrong output, failed assertion, product error) from missing evidence (harness outage, ungraded run, aborted batch).
   - For each bucket — `normal`, `edge`, `historical failure`, and `refuse-escalate` — compute any-success `pass@k` and all-success `pass^k` on the same paired, fully graded cases on both versions, alongside per-trial `successes / graded trials`. List excluded cases and unpaired coverage per version (`graded trials / planned trials`).
   - If missing or ungraded outcomes could flip which version wins, mark the comparison `inconclusive` — never promote a candidate that looks better only because hard cases went missing.
4. **Compute production cost per succeeded job under the actual user retry policy**: never charge `k` independent offline trials as production retries. Simulate each production job under the product's actual retry policy (reusing compatible offline runs once if valid), stopping per that policy. Sum spend across all simulated jobs including failed jobs and policy retries, divide by completed succeeded jobs, report `no estimate (0 succeeded)` if none succeed, and keep offline eval and judge spend on a separate line.
5. **Enforce severe-error blocking and audit transcripts**: any stop-the-line severe error in candidate Version B blocks `promote` regardless of average gains. Read failure and disagreement transcripts before recommending `promote`, `keep baseline`, `iterate`, or `inconclusive`.

## Output

```markdown
## AI version comparison — <Version A vs Version B> (<date>)
- Frozen harness (isolated, simulated side effects): Eval set `<ver + split + frozen n>` · Grader `<ver; calibrated?>` · Sandbox `<ver>`
- Version A: `<pinned model ID, prompt hash, params>` · Version B: `<pinned model ID, prompt hash, params>`
- Spend cap (`<ISO currency>`, price source & date `<ref>`): Subtotals `A <amt> + B <amt> + extra sims <amt> + judge <amt> = <max bound>` · Approved cap `<amt>` · Destination `<provider>` · Actual offline + judge spend `<amt>` (`plan-only` if unapproved/unbounded)

### Stratified quality on paired fully graded cases (`k=<k>` clean-state trials)
- Unpaired coverage & exclusions: A `<graded/planned>` · B `<graded/planned>` · Excluded case IDs & cause (product failure vs missing evidence): `<list or none>` · Could missing runs flip verdict? `<yes -> inconclusive | no>`

| Bucket (paired complete / planned) | Version | Successes / graded trials | Any (`pass@k`, paired) | All (`pass^k`, paired) | Missing / ungraded | Severe errors (`>0` blocks promote) |
|---|---|---|---|---|---|---|
| `normal` (`p/n`) | A / B | `<s/t (%)>` | `<a/p (%)>` | `<all/p (%)>` | `<count>` | `<count>` |
| `edge` (`p/n`) | A / B | `<s/t (%)>` | `<a/p (%)>` | `<all/p (%)>` | `<count>` | `<count>` |
| `historical failure` (`p/n`) | A / B | `<s/t (%)>` | `<a/p (%)>` | `<all/p (%)>` | `<count>` | `<count>` |
| `refuse-escalate` (`p/n`) | A / B | `<s/t (%)>` | `<a/p (%)>` | `<all/p (%)>` | `<count>` | `<count>` |

### Projected production cost per succeeded job (policy: `<user retry policy>`; separate from offline eval spend)
| Version | Simulated jobs | Succeeded jobs | Total job spend (incl. failed & policy retries) | Cost per succeeded job (`no estimate` if 0) | Latency (`p50` / `p95`) |
|---|---|---|---|---|---|
| Version A | `<n>` | `<count>` | `<amt + currency>` | `<amt or no estimate>` | `<ms / ms>` |
| Version B | `<n>` | `<count>` | `<amt + currency>` | `<amt or no estimate>` | `<ms / ms>` |

### Transcript audit & recommendation
- Disagreements, missing runs & severe errors reviewed: `<case IDs + model vs grader vs harness cause>`
- Recommendation (`promote` [blocked if B severe > 0 or missing runs could flip] / `keep baseline` / `iterate` / `inconclusive`): `<decision>`
```

With founder approval of the redacted report and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-ai-compare-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Step 1 configures isolated simulated-side-effect conditions only; the spend-bound, approval and pre-batch cap rules from Step 2 passed before any live call ran.
- Product failures stay separate from missing evidence; `pass@k` and `pass^k` use identical paired fully graded cases with unpaired coverage shown, marking `inconclusive` if missing runs could flip the verdict.
- Production cost follows the actual user retry policy with failed spend included, reports `no estimate` if 0 succeed, separates offline spend, and blocks promotion on any candidate severe error.

## Stop and hand off

- Stop for founder approval before running any live API evaluation batch or switching production models or prompts.
- Hand off approved rollout, canary gates and runtime spend caps to `opc-ops`, unit-economics impact to `opc-finance`, and new failure modes to [AI regression](./ai-regression.md).

Sources: [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
