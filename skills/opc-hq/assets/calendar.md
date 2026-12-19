<!-- opc:v1 updated: YYYY-MM-DD -->
# Due dates

One row per due item. For a recurring item, keep only the next occurrence and put the rule in `item`.

- `type`: `tax` | `filing` | `renewal` | `contract` | `review`
- `market`: `cn` | `global` | `—` for internal items
- `source link`: where the date can be re-checked (official page, vendor billing page, pointer to the signed document)
- `owner skill`: the skill that handles it
- `status`: `to-verify` | `upcoming` | `done` | `missed`

A date without a source, a contested date, or one stated only by the other side in a letter is `to-verify`, and stays `to-verify` after it passes. `missed` is only for a sourced date that passed without completion. `done` needs a pointer to the receipt or confirmation, added to `source link` after the date's source.

| date | item | type | market | source link | owner skill | status |
|---|---|---|---|---|---|---|
