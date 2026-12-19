# Paid pilot

Use when: a prospect wants proof on their own workflow before committing to a full subscription or contract, and the founder wants a bounded paid pilot instead of open-ended free work. Not for: formal multi-stakeholder enterprise POCs with procurement gates (use [enterprise deal](./enterprise-deal.md)) or setting standard list prices (use `opc-finance`).

## Inputs

- From [discovery and demo](./discovery-and-demo.md) or the founder: the prospect's exact pain, current baseline, and the single outcome they want proved.
- Follow the pricing pointer in `.opc/company.md` (if present) or request from the founder / `opc-finance`: approved price list, currency, billing trigger/terms, refund/cancellation policy version, and weekly founder capacity. Leave unknown commercial fields blank.
- Ask only if missing (at most three questions): what exact result proves the pilot worked, what pilot fee, currency, billing trigger and duration match your approved pricing and capacity, and what customer inputs (files, access, reviewer time) are required to start. Then proceed on stated assumptions.

## Steps

1. Restate the before-and-after in plain terms: what the customer does today, what the pilot covers, and what the measurable end state looks like.
2. Draw hard scope boundaries (suggested pilot practice):
   - **Included**: specific workflow, volume or seat cap, onboarding/setup help, and support channel/hours.
   - **Excluded**: custom feature builds, integrations not yet shipped, or unlimited revisions.
3. Copy commercial and billing terms strictly from the approved price list/agreement — never invent a default upfront payment requirement or conflate `paid` (processor confirms success) with `settled` (funds reached bank):
   - Record fixed pilot price, currency, credit rule (if any), and the approved billing trigger (for example, processor `paid` confirmation, or an approved invoice-on-terms trigger; leave blank for the founder to confirm if no policy exists). Flag any deviation as `EXCEPTION`.
   - Specify the exact start-clock evidence (suggested practice: written scope acceptance + approved billing trigger met + required customer inputs delivered).
4. Set explicit schedule checkpoints and a late-input rule (suggested practice):
   - Record `customer input deadline`, `pilot start date`, `pilot end date`, and `review date`.
   - State what happens if customer inputs arrive late (pause clock or re-agree new dates in writing) so late inputs neither silently consume a fixed end date nor contradict promised duration.
5. Define early stop/cancellation and separate acceptance of pilot results from buyer authorization of a full plan:
   - **Early stop / cancellation**: state who may end the pilot early, required notice, and what is refunded or kept under the approved policy version (leave blank if none).
   - Define the objective pass/fail check and customer sign-off role.
   - Passing the acceptance check does not authorize auto-converting or auto-billing a full subscription; state the separate buyer authorization step needed to convert, plus the non-conversion path (stop cleanly, export/delete pilot data, or apply any agreed refund rule strictly under the signed terms).
6. Flag any non-standard legal language (IP ownership of custom scripts, confidentiality, liability cap, DPA) for `opc-legal` before sending.

## Output

```markdown
## Paid pilot sheet (redacted) — <prospect ID> (<date>)
- Problem & baseline: <current workaround and cost> · Pilot goal: <observable result>
- Included scope & limits: <workflow, volume/seat cap, support hours> · Excluded scope: <boundaries>
- Commercial terms: <fee, currency, credit rule, approved list ref or EXCEPTION — leave blank if unknown>
- Approved billing trigger & clock-start evidence: <written scope acceptance + processor `paid` or approved invoice trigger + inputs received>
- Schedule & late-input rule: Input deadline `<date>` · Start `<when start evidence met>` · End `<date/duration>` · Review `<date>` · Late inputs: <pause clock / re-agree dates in writing>
- Early stop / cancellation: <who may end early, notice, and what is refunded or kept per approved policy version — blank if none>
- Acceptance check (results only): <objective pass/fail check> · Sign-off role: <customer role>
- Post-pilot authorization & exit (under agreed terms): Convert only upon <explicit buyer authorization to plan/price> · If not converting: <stop, data export/deletion & refund rule per policy version>
- Buyer's next action: <confirm scope/terms in writing and complete approved billing trigger by date>
```

With founder approval of the redacted draft and path (re-read before writing; use a fresh slug if the path exists), save as `.opc/docs/opc-sales-<yyyymmdd>-pilot-<slug>.md` if `.opc/` exists; otherwise put it in the reply.

## Checks before you present it

- Billing trigger and pricing match approved policy (or are left blank / flagged `EXCEPTION`), with `paid` kept distinct from `settled` and no assumed upfront rule.
- Clock-start evidence, input deadline, start, end, review date and late-input pause/re-agreement rule are all explicit.
- Pilot result acceptance is separated from buyer authorization to convert; no auto-conversion or unilateral billing/deletion is implied.
- No default duration, fee, refund rule or personal contact data is invented or written into `.opc/`.

## Stop and hand off

- Stop for founder approval before sending the pilot sheet, granting access, drafting conversion/export/deletion/refund actions, or accepting custom terms.
- Once the buyer accepts terms, track acceptance, billing trigger, `paid`, `settled`, `entitled` and `succeeded` separately in [deal handoff](./deal-handoff.md) and pass onboarding to `opc-support`.
- Route custom legal/IP/DPA terms to `opc-legal` (and qualified counsel), and non-standard pricing or credit rules to `opc-finance`.

Sources: [Stripe Atlas: Your first 10 customers](https://stripe.com/au/guides/atlas/starting-sales) · [GitLab: Customer Success Plan](https://handbook.gitlab.com/handbook/solutions-architects/processes/customer-success-plan/)
