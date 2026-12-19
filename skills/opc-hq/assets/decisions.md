<!-- opc:v1 updated: YYYY-MM-DD -->
# Decision log

Append only. Record only decisions the founder made. To change one, append a new entry whose `supersedes` names the old `id`, then set the old entry's `status` to `superseded`; nothing else in a past entry changes. To close an `active` entry (result reached, or the stop carried out), the new entry has status `done` and the evidence in `why`.

- `id`: `D-001`, `D-002`, … never reused
- `decision`: one line starting with Do, Don't or Stop
- `options considered`: always includes doing nothing
- `limit (time/money)`: the founder's cap, with a date
- `revisit when`: an observable signal or a date
- `status`: `active` | `done` | `superseded`
- `supersedes`: an earlier `id`, or `—`

| id | date | decision | options considered | why | limit (time/money) | revisit when | status | supersedes |
|---|---|---|---|---|---|---|---|---|
