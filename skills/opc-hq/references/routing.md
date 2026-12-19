# Routing: which skill takes a request

Match the founder's request by meaning, in any language, to one row. If two rows fit, use the boundaries below. Check whether the skill is installed (the agent's skill list, or the project's skills folder). If it is not, say which skill would cover the request and give the manual step for its intent from the second table.

## Request → skill

| The founder wants to… | Skill |
|---|---|
| know what to do first today; plan or review the week; decide do / don't / stop; track renewals and filing dates; prepare cover while away; buy work from a contractor | `opc-hq` |
| find out whether a problem is real; plan interviews; sort feedback; cut scope; write a PRD; plan a roadmap; retire a feature | `opc-product` |
| position the product; set a name, brand voice and visual basics; write a landing page; plan a launch; plan or write content; be found in search and AI answers; check a new market's language | `opc-growth` |
| find first customers; write outreach; prepare a discovery call or demo; scope a paid pilot; quote one customer; work an enterprise deal | `opc-sales` |
| answer tickets; fix "paid but no access"; handle a refund or cancellation; get a new customer to a first result; update customers during an outage; write help articles | `opc-support` |
| set or change prices; forecast cash; match payouts to the bank; explain a cost jump; prepare month-end for the accountant; read MRR; choose how to get paid; choose an entity; prepare for fundraising | `opc-finance` |
| draft terms, privacy or refund policy; review a contract; track contract dates; deal with a legal letter; brief a lawyer; check licences and asset rights; check launch compliance | `opc-legal` |
| choose build vs buy; decide whether a release is ready; set a reliability target; run an incident; write a postmortem; test a restore; review access and secrets; map data flows; cap cloud or model spend; submit to an app store | `opc-ops` |
| plan tracking; define a metric; find why two numbers disagree; read a funnel or retention; run an experiment; record weekly metrics; build an AI eval set; compare model versions; turn an AI failure into a regression case | `opc-analytics` |
| walk the main task flow; design empty, error and permission states; run a usability test; check accessibility | `opc-usability` |

## If the skill is not installed: the minimal manual step

Pick the row for the request's intent. A manual step is a stopgap, not the workflow: drafts and the founder's approval still apply.

| Skill | Intent | Minimal manual step |
|---|---|---|
| `opc-product` | is the problem real; what to build | Write the riskiest assumption and the behaviour that would prove it (a payment, a pre-order, repeated manual use). Ask people who had the problem recently about the last time it happened. Propose the smallest test and let the founder set, in advance, the result that justifies building. |
| `opc-product` | retire a feature | List who used it recently, what depends on it and the alternative. Draft the notice with a date; nothing is removed before the founder approves. |
| `opc-growth` | any | Write one sentence: for whom, instead of which alternative, with what result. Put it on the first screen with one action; the founder posts it where those people already ask about the problem. |
| `opc-sales` | first customers, outreach | List people who had the problem recently and whom you may contact. Draft each a personal note with one question and an easy way to say no; the founder sends. Record replies; stop after a no. |
| `opc-sales` | quote, pilot | Quote only from the approved price list. Any discount, custom term or date is the founder's decision. |
| `opc-support` | tickets | Order by current harm before age: money taken without access, possible data exposure, many users blocked. Check each fact on its own evidence before replying: `paid` (the processor reports success), `entitled` (access granted in your own system), `succeeded` (the customer completed a first real task). Promise no refund or fix you have not verified. |
| `opc-support` | refund or cancellation | Keep stopping a renewal apart from refunding money. Draft the reply and the amount for the founder's approval. |
| `opc-finance` | prices | Write the billing unit and what the heaviest user costs to serve, model and API costs included. The founder sets the price. |
| `opc-finance` | cash forecast | List cash in and out by the date the money actually moves, each line with its source. Mark the first date cash falls below the founder's safety line. |
| `opc-finance` | payouts, books, month-end | For one period and one currency, export orders, the processor's payouts and the bank lines. Keep `paid` (the processor reports success) apart from `settled` (the money reached the bank). Match by payout ID; give the unmatched list to the accountant. |
| `opc-finance` | entity, tax, payment setup | Write down the markets, expected revenue, who pays and how. Take these as questions to an accountant in that jurisdiction; choose nothing on general advice. |
| `opc-legal` | incoming letter or notice | Keep the original, note when and how it arrived, and copy out any deadline it states as a claim. Contact a lawyer in that jurisdiction; send no reply before that. |
| `opc-legal` | terms, privacy or refund policy | Map what personal data the product actually collects, where it goes, and how refunds actually work. Give that map to a lawyer to draft or review; publish nothing unreviewed. |
| `opc-legal` | contract, licences, launch compliance | List the clauses or obligations that touch money, liability, ownership, term and exit, and the markets involved. Take them as questions to a lawyer before signing or launching. |
| `opc-ops` | release | Before a release, write how to roll back, then check payment → access on one real account after it. |
| `opc-ops` | outage | One person changes one thing at a time and notes the time of each change. |
| `opc-ops` | leaked secret | The founder revokes or rotates it at the provider first; rewriting history comes later, if at all. |
| `opc-analytics` | any | Write the metric's definition (who is counted, which event, which window, how duplicates are removed) before comparing two numbers; compare only numbers with the same definition. |
| `opc-usability` | any | Ask someone who has not seen the product to do the main task without hints. Note where they stop and what they say. |

## When two skills seem to fit

| Pair | Left owns | Right owns |
|---|---|---|
| `opc-hq` / `opc-product` | how much time and money, and when to stop | which problem is worth solving, with evidence |
| `opc-product` / `opc-growth` | whether the problem is real and what to build | how to say it and where: positioning, pages, launches, content |
| `opc-growth` / `opc-sales` | one-to-many | one-to-one: a named prospect, a pilot, a quote |
| `opc-sales` / `opc-finance` | a quote for one customer from the approved list | the price list itself, and whether the money arrived |
| `opc-sales` / `opc-support` | everything up to accepted terms | delivering what was promised and the customer's first success |
| `opc-support` / `opc-finance` | the customer's case and the refund pack | amounts, settlement, the books |
| `opc-finance` / `opc-legal` | numbers, tax calendar, accountant handoff | documents, rights, filings and compliance |
| `opc-legal` / `opc-ops` | what the law and contracts require | what the systems actually do: data map, access, backups |
| `opc-ops` / `opc-analytics` | reliability targets, release gates, spend caps | product metrics, experiments, model evaluation |
| `opc-ops` / `opc-finance` | technical caps and alerts on spend | explaining a bill and unit cost |
| `opc-usability` / `opc-growth` | whether a user can complete the task | what the page says to a buyer |
| any `opc-*` / coding | decisions, checklists and gates | writing the code |

A request that spans two skills goes to the one that owns its first step; that skill writes a handoff row for the second.

## Straight to a human, now

Route these to the founder at once, with the owning skill preparing the pack. Do not wait for a planning cycle.

| Signal | Who the founder needs | Skill that prepares the pack |
|---|---|---|
| a legal letter, claim, takedown, or a regulator notice other than tax | a lawyer in that jurisdiction | `opc-legal` |
| personal data may have reached the wrong person or been exposed | a security professional and a lawyer | `opc-ops`, then `opc-legal` |
| a tax authority notice or a missed tax filing | the accountant or tax adviser | `opc-finance` |
| a missed non-tax filing (company register, licence) | the professional who handles that filing | `opc-legal` |
| the payment account is frozen or funds are held | the processor's support | `opc-finance` |
| hiring an employee | an employment lawyer or accountant in that jurisdiction | none; give the founder the questions |

## Not routed

Writing, fixing or reviewing code is the coding agent's own work. The `opc-*` skills supply the decision, checklist or gate around it; the gate is `opc-ops`.
