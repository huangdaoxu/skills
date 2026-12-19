# Experiment

Use when: the founder wants to test whether a change worked — starting by checking if traffic is high enough for an A/B test or needs a low-traffic fallback instead. Not for: auditing broken analytics (use [data health](./data-health.md)) or offline AI model comparisons (use [AI version comparison](./ai-version-comparison.md)).

## Inputs

- Proposed change, target outcome metric (additive count or ratio) and baseline rate or mean, founder's minimum worthwhile effect (MDE) with explicit units, eligible distinct traffic per week, exposure/trigger share, and decision horizon.
- Ask only if missing, at most three questions: what outcome metric and baseline apply, what minimum worthwhile effect with units would change your decision, and how many distinct eligible units enter per week within your horizon. Treat missing inputs as `unknown`; never guess.

## Steps

1. **Check traffic feasibility first and take the low-traffic fallback when infeasible**:
   - Most solo products end here. Record traffic split, exposure/trigger share, significance level (alpha) and statistical power assumptions, power method or calculator, required mature units per arm, available mature units per arm after ramp, and the decision interval or rule. If required inputs are missing, mark feasibility `unknown` and list what is needed.
   - If required mature units exceed available mature traffic in the horizon, stop and do not run an underpowered A/B test. Propose a manual task test (`opc-usability`), buyer interviews (`opc-product`), or a descriptive rollout that preserves uncertainty and defers causal claims.
   - Check the stable unit treatment value assumption (SUTVA — one user's outcome must not depend on another's assignment): if people in one workspace share the feature, randomize by workspace and size power on workspaces.
2. **Pre-register and freeze the plan before launch**: save the plan as its own file recording hypothesis, randomization unit, pre-declared equivalent counterfactual trigger in both arms, primary metric (additive count or ratio), guardrails with auto-shutdown triggers, fixed mature runtime covering full weekly cycles (or documented sequential adjustment, never peeking to stop early on positive lift), and decision rule.
3. **Monitor during the run**: check overall sample ratio mismatch (SRM — when observed variant counts diverge from the expected traffic split), telemetry continuity, day-by-day shifts, and guardrails early and often (`opc-ops`).
4. **Read out the all-assigned result first as the primary result**: report every randomized unit by assigned arm, checking overall SRM, telemetry continuity, and denominator movement (metric-level SRM) for rate or ratio metrics. Set the final verdict to `ship`, `iterate`, `revert`, `inconclusive`, or `invalid`. Recommend `ship` only when every validity check passes, the primary metric meets the decision rule, and guardrails pass; reproduce surprising effects before irreversible rollouts.
5. **Optional triggered analysis (only if you analyze the subset who reached the change)**:
   - Run three validity checks first: the trigger used the pre-declared equivalent counterfactual condition in both arms, the triggered subset has no SRM, and the non-triggered complement shows no detected effect (A/A behavior). If any check fails, quarantine the triggered estimate, set the verdict to `invalid`, and do not recommend `ship`.
   - For an additive per-user count metric when all three checks pass, project overall impact per [Deng and Hu, section 3.2, formula (1)](https://alexdeng.github.io/public/files/wsdm2015-dilution.pdf): `overall absolute effect = trigger share × absolute triggered mean difference`, and `overall relative lift = overall absolute effect / overall control mean` only if nonzero (else report the absolute effect only); never multiply trigger share by a triggered percentage lift. The relative-delta shortcut in the Microsoft post-experiment article is exact only when triggered and overall control means are equal.
   - For ratio metrics, keep the valid all-assigned estimate or refer to a specialist for covariate variance reduction.

## Output

```markdown
## Experiment plan / readout — <change name> (<date>)
- Role: <frozen pre-registration plan | readout linked to frozen plan `<path>`>
- Feasibility & power: Outcome & baseline `<val>` · MDE `<val + units>` · Split `<50/50>` · Exposure `<%>` · Alpha / power `<alpha / power>` · Method `<ref>` · Required vs available mature units/arm after ramp `<req vs avail>` · Workspace/SUTVA: `<user_id ok | randomize by workspace>` -> Verdict: `<feasible | infeasible (fallback) | unknown>`
- Low-traffic fallback (if infeasible): <`opc-usability` task test | `opc-product` interviews | descriptive non-causal rollout preserving uncertainty>

### Frozen pre-registration (complete before launch)
- Hypothesis & primary metric: <metric + version; `additive count` | `ratio`> · Decision rule: <rule>
- Randomization unit: <unit/workspace> · Pre-declared equivalent trigger (both arms): <boolean condition>
- Guardrails & shutdown trigger: <errors, latency, refunds> · Horizon/peeking rule: <fixed mature horizon / sequential method>

### Post-experiment readout (save under a new slug; link frozen plan)
- Validity checks: Overall SRM `<pass/fail>` · Telemetry `<pass/fail>` · Denominator/metric SRM `<pass/fail/n/a>`
- All-assigned result (primary): Control `<mean/rate, n>` vs Treatment `<mean/rate, n>` · Interval & rule: `<result>`
- Optional triggered check: Triggered SRM `<pass/fail/n/a>` · Complement A/A `<flat / effect -> quarantine>` · Triggered means `<ctrl vs treat, n>` · Additive count projection: `abs = trigger share × (tr_treat - tr_ctrl)`, `rel = abs / overall_ctrl_mean` (if nonzero; else abs only) · Ratios: `<all-assigned estimate>`
- Guardrails: `<pass | tradeoff>` · Verdict (`ship` / `iterate` / `revert` / `inconclusive` / `invalid`): `<verdict>`
```

With founder approval of the redacted draft and path (re-read before writing), save frozen plans as `.opc/docs/opc-analytics-<yyyymmdd>-exp-plan-<slug>.md` and later readouts under a new slug `.opc/docs/opc-analytics-<yyyymmdd>-exp-readout-<slug>.md` linking the plan if `.opc/` exists; otherwise return inline.

## Checks before you present it

- Feasibility and low-traffic fallback come first with auditable power inputs, workspace/SUTVA check, and `unknown` for missing data.
- All-assigned results stay primary; optional triggered estimates pass counterfactual equivalence, triggered SRM and flat complement checks or are quarantined (`invalid`, no `ship`).
- Additive count projection multiplies trigger share by the absolute triggered mean difference and divides by the nonzero overall control mean; ratio metrics use the all-assigned estimate.
- Readouts support `inconclusive` and `invalid` and never overwrite the frozen plan.

## Stop and hand off

- Stop for founder approval before launching a live experiment, shipping a winning variant, or triggering a guardrail rollback.
- Hand off feature flags, gradual rollout and error/latency alerts to `opc-ops`, low-traffic task tests to `opc-usability`, interviews to `opc-product`, and pricing or checkout reviews to `opc-finance`.

Sources: [Microsoft Research: Pre-Experiment Stage](https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/) · [Microsoft Research: During-Experiment Stage](https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/) · [Microsoft Research: Post-Experiment Stage](https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/articles/patterns-of-trustworthy-experimentation-post-experiment-stage/) · [Deng and Hu: Dilution in Triggered Analysis (WSDM 2015)](https://alexdeng.github.io/public/files/wsdm2015-dilution.pdf)
