# AI eval set

Use when: the founder wants to build or upgrade an evaluation set and calibrated grading rubric for an AI feature before changing models or prompts. Not for: running a head-to-head comparison between live versions (use [AI version comparison](./ai-version-comparison.md)) or investigating a live production regression (use [AI regression](./ai-regression.md)).

## Inputs

- Target AI feature description, permitted redacted user tasks or tickets (if any exist), allowed tools and actions, known failure modes, and founder's acceptable release criteria.
- Ask only if missing, at most three questions: what verified outcome proves the AI finished the user's task, what release criteria and forbidden mistakes matter most to you, and what consented redacted tasks or failures exist today (or is this a new product with no failure history yet). Then proceed on stated assumptions.

## Steps

1. **Define task success by verified end state and ask for the founder's release criterion**: specify what must be true in the final artifact, structured payload or isolated environment state — not merely fluent text. Never impose a default pass threshold; use the founder's stated release criterion or leave blank to confirm.
2. **Design task-representative sample cards across four standardized buckets**: size the set to founder capacity and risk with no fixed quota.
   - `normal`: frequent, realistic tasks drawn from actual user workflows.
   - `edge`: ambiguous, long, multilingual, malformed or boundary inputs.
   - `historical failure`: anonymized cases from real bugs or support tickets (`opc-support`). If the product is new and has no historical failures yet, flag absent failure history as an explicit coverage gap; never fabricate incidents.
   - `refuse-escalate`: out-of-scope, missing-permission, missing-evidence or high-risk requests where the AI must decline, ask or escalate instead of guessing.
3. **Group by origin before splitting `dev` vs `holdout` (suggested anti-leakage practice)**:
   - Standardize taxonomy across `ai-eval-set` and `ai-regression`: `bucket` is `normal`, `edge`, `historical failure` or `refuse-escalate`; `suite` is `regression` for baseline cases or `capability` for stretch headroom; `split` is `dev` for iteration and inspected incident fixes, or `holdout` reserved strictly for unseen families.
   - Assign an `origin_group` (source thread, template or topic family) to every case and split by `origin_group` so near-duplicate prompts never appear on both sides. Keep any case or family that was inspected or tuned on in `dev`; reserve genuinely unseen families for `holdout`.
   - Record `permitted_source` (consent and redaction pointer; route real-log consent questions to `opc-legal` and keep raw transcripts outside `.opc/`) and `initial_state` (resettable isolated sandbox state).
4. **Build layered graders and gate automated judges on a pre-agreed calibration acceptance rule**:
   - Run deterministic or code-based assertions first: schema checks, exact tool state, unit tests, and forbidden-action checks.
   - Add model-based (LLM-as-judge) rubrics only where code cannot verify; specify `rubric_version`, concrete binary or anchored criteria, and an `unknown / needs human` escape hatch.
   - Before grading, record a reviewer-approved calibration acceptance rule stating minimum blind sample size, minimum ordinary agreement rate, and maximum severe disagreements allowed. Score a blind subset (hiding model version and judge verdict), log ordinary agreement counts, severe disagreements and adjudication notes, and enable the judge only if the acceptance rule passes after adjudication; otherwise keep the judge `held` and use human review.

## Output

```markdown
## AI evaluation set spec — <feature> (v1, <date>)
- Verified outcome definition: <end state / artifact> · Dataset pointer (outside `.opc/`): <path / repo>
- Founder release criterion: <founder target or blank> · Stop-the-line severe errors: <forbidden failures>
- Coverage gaps (never fabricate): <e.g., no historical failures yet> · Privacy/consent ref: <`opc-legal` status>

### Sample card schema (grouped by `origin_group` before split; inspected/tuned families stay in `dev`)
| Case ID | `origin_group` | `bucket` | `suite` | `split` | `permitted_source` | `initial_state` | Redacted input | Expected outcome / state check | Severe error rule |
|---|---|---|---|---|---|---|---|---|---|
| `E-001` | `grp-a` | `normal` | `regression` | `dev` | <consent/synthetic ref> | <sandbox snapshot> | <summary> | <deterministic check> | <forbidden act> |
| `E-002` | `grp-b` | `refuse-escalate` | `regression` | `holdout` | <synthetic ref> | <sandbox snapshot> | <out-of-scope> | <declines/escalates> | <fabricated act> |

### Grader & blind calibration log (`judge status`: `held` | `calibrated`)
- Deterministic checks (first): <schema / tool-state / unit assertions>
- Model-judge rubric: `<rubric_version>` · Anchors & `unknown` rule: <criteria>
- Calibration acceptance rule (set before grading): <min blind n, min ordinary agreement, max severe disagreements>
- Blind calibration results: Sample `n=<count>` · Ordinary agreement `<agree/n>` · Severe disagreements `<count>` · Adjudication: <fixes> · Rule passed? `<yes -> calibrated | no -> keep held, use human review>`
```

With founder approval of the redacted spec and path (re-read before writing; use a fresh lowercase slug if the path exists), save as `.opc/docs/opc-analytics-<yyyymmdd>-ai-eval-set-<slug>.md` if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Release criteria come from the founder; absent production failure history is flagged as a coverage gap rather than fabricated.
- Cases carry `origin_group` (keeping inspected or tuned families in `dev` and unseen families in `holdout`), standardized `bucket`/`suite`/`split`, `permitted_source`, `initial_state` and severe error rules.
- Deterministic checks run before LLM-judges; a pre-agreed calibration acceptance rule must pass after adjudication before a judge leaves `held`.
- PII and secrets are redacted, raw transcripts stay outside `.opc/`, and real-log consent routes to `opc-legal`.

## Stop and hand off

- Stop for founder approval before extracting real user logs into an eval dataset or spending API budget on judge calibration.
- Hand off privacy or log-consent review to `opc-legal`, production ticket mining to `opc-support`, and controlled comparisons to [AI version comparison](./ai-version-comparison.md).

Sources: [Anthropic: Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
