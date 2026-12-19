# `.opc/` state schema (v1)

The one definition of the shared company records. Every `opc-*` skill uses these file names and field names exactly. Field names stay in English; values may be in the founder's language. Dates are `YYYY-MM-DD`; amounts always carry a currency.

## Where it lives

- Default: `.opc/` at the project root.
- Public repository: add `.opc/` to `.gitignore`, or keep `.opc/` in a separate private repository. A private company repository is also the better home when one company runs several products; each product's index block then says the records live elsewhere, and names the location only if that product's repository is private (see [agents-md-block](./agents-md-block.md)).
- `.opc/` is optional. Every workflow in every skill works without it and without any sibling skill installed.

## Files

| File | Purpose | Fields |
|---|---|---|
| `.opc/company.md` | Company profile | product one-liner and stage; customers; markets; entity; pricing pointer; capacity; service hours and channels; brand voice; tools and vendors; professional contacts; sources of truth |
| `.opc/decisions.md` | Append-only decision log | `id`, `date`, `decision`, `options considered`, `why`, `limit (time/money)`, `revisit when`, `status`, `supersedes` |
| `.opc/tasks.md` | Work and handoffs | `id`, `from`, `to`, `why now`, `verified facts`, `missing`, `next step`, `due`, `status`, `evidence` |
| `.opc/calendar.md` | Due dates | `date`, `item`, `type`, `market`, `source link`, `owner skill`, `status` |
| `.opc/docs/` | Outputs of every skill | one file per output: `<skill>-<yyyymmdd>-<slug>.md` |
| `.opc/metrics.md` | Weekly metric snapshot | maintained by `opc-analytics` |

`company.md`, `decisions.md`, `tasks.md` and `calendar.md` start with `<!-- opc:v1 updated: YYYY-MM-DD -->`; change the date on every write. Blank templates are in [assets](../assets/company.md). A file with a different version marker is read, never rewritten: tell the founder.

## `company.md`

| Field | What goes in |
|---|---|
| product one-liner and stage | one sentence; stage is `idea`, `pre-revenue`, `first-customers` or `growing` |
| customers | the user (who uses it) and the buyer (who pays), separately |
| markets | `cn`, `global` or `both` |
| entity | type and jurisdiction, names only; no registration or tax numbers |
| pricing pointer | where the current price list lives (page or `.opc/docs/` file); not the prices |
| capacity | hours per week; monthly budget with currency |
| service hours and channels | hours with time zone; where customers can reach the company |
| brand voice | do / don't, a few lines each |
| tools and vendors | names, what each is used for, links; never credentials or account numbers |
| professional contacts | roles only (accountant, lawyer, agent) and what each handles |
| sources of truth | which system holds orders, bank records and tickets, as links or names |

Each value records where it came from (a file, a page, or "founder, <date>"). An empty field is valid; a guessed one is not.

## `decisions.md`

| Field | Rule |
|---|---|
| `id` | `D-001`, `D-002`, … never reused |
| `date` | the day the founder decided |
| `decision` | one line starting with Do, Don't or Stop |
| `options considered` | always includes doing nothing |
| `why` | evidence with pointers; assumptions marked as such |
| `limit (time/money)` | the founder's cap, for example "20 h and 300 USD until 2027-02-28" |
| `revisit when` | an observable signal or a date |
| `status` | `active`, `done` or `superseded` |
| `supersedes` | the `id` this entry replaces, or `—` |

Append only. To change a decision, append a new entry with `supersedes`, then set the old entry's `status` to `superseded`; that is the only edit allowed to a past entry. To close an `active` entry whose result was reached or whose stop is complete, the new entry has status `done`, the evidence in `why`, and `supersedes` set to the closed `id`. Skills propose entries; only a decision the founder actually made is recorded.

## `tasks.md`

The handoff row every skill writes:

| id | from | to | why now | verified facts | missing | next step | due | status | evidence |
|---|---|---|---|---|---|---|---|---|---|

- `id`: `T-001`, … · `from` / `to`: a skill name, `founder`, or a professional role.
- `status`: `needs-evidence`, `proposed`, `approved`, `in-progress`, `to-verify`, `verified`, `stopped`.
- `approved` covers only the item, amount and version shown. Nothing is `verified` without `evidence` someone else could check. A `stopped` row says why in `next step`.
- The receiving skill updates the row it received. If the receiving skill is not installed, the row's `next step` is a manual instruction for the founder.

## `calendar.md`

| Field | Rule |
|---|---|
| `date` | the due date; for a recurring item, the next occurrence only, with the rule in `item` |
| `item` | what is due, specific enough to act on ("renew example.com at registrar X") |
| `type` | `tax`, `filing`, `renewal`, `contract` or `review` |
| `market` | `cn`, `global`, or `—` for internal items |
| `source link` | where the date can be re-checked: official page, vendor billing page, or a pointer to the signed document |
| `owner skill` | the skill that handles it, for example `opc-finance`, `opc-legal`, `opc-ops`, `opc-hq` |
| `status` | `to-verify`, `upcoming`, `done` or `missed` |

A date without a source, a contested date, or one stated only by the other side in a letter is `to-verify`, and stays `to-verify` after it passes. `missed` is only for a sourced date that passed without completion. `done` needs a pointer to a receipt or confirmation, added to `source link` after the date's source; a notice that something is coming due is not completion.

## `docs/` and `metrics.md`

- Output files: `<skill>-<yyyymmdd>-<slug>.md`, for example `opc-hq-<yyyymmdd>-weekly-review.md`. `<skill>` is the full skill name, the date is the day written, the slug is lowercase-kebab-case. If the name is already taken (a second note on the same day), add `-2`, `-3` to the slug. A later version is a new file; earlier files are not edited.
- `metrics.md` is defined and maintained by `opc-analytics`. Other skills read it and never change a definition in place.

## Rules every skill follows

- Propose, then write: show what you intend to write and get a yes first. Re-read the file just before writing; if it changed since you read it, show the new difference again.
- Pointers, not originals: no secrets, passwords, ID numbers, customer personal data, full contracts or bank statements. Say where the original lives.
- When two records disagree, keep both with their dates and sources and ask whoever owns the fact. The most recent write does not win by default.
- Money has five separate facts. Each needs its own evidence; never infer one from another.

| Fact | Means | Typical evidence |
|---|---|---|
| `intent` | the customer said they want it | message, call note, signed order form |
| `paid` | the processor reports success | the processor's transaction record |
| `settled` | the money reached the bank | payout report and bank line |
| `entitled` | access or delivery granted | plan, licence or delivery record in your own system |
| `succeeded` | the customer completed a first real task | product event or the customer's confirmation |
