<!-- opc:v1 updated: YYYY-MM-DD -->
# Tasks and handoffs

One row per piece of work handed from one skill, the founder or a professional to another. The receiving side updates its own row.

- `id`: `T-001`, `T-002`, …
- `from` / `to`: a skill name, `founder`, or a professional role
- `evidence`: a pointer someone else could check (receipt, link, commit, document location)
- `status`: `needs-evidence` | `proposed` | `approved` | `in-progress` | `to-verify` | `verified` | `stopped`

Approval covers only the item, amount and version shown; approved is not done. Nothing is `verified` without evidence. A `stopped` row says why in `next step`.

| id | from | to | why now | verified facts | missing | next step | due | status | evidence |
|---|---|---|---|---|---|---|---|---|---|
