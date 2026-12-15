# Delete or merge category labels

## What you will see
- Each row in "Category labels" gets a small bin button.
- If no item uses the label, clicking it removes the row right away.
- If items still use it (like "Meetings/events"), a small dialog asks which label to merge it into, for example "Bijeenkomsten/evenementen / Meetings/events". The items then count as that label, so the row stays gone and is not added back when you reload your files.
- Navigator entries that pointed to the removed label now point to the label you picked. An automatically added entry that ends up empty is removed.
- Your choice is remembered for future uploads: the next time a file says "Meetings/events", it lands under the merged label.

## Technical notes
- `types.ts`: `mergeCategoryLabel(labels, sections, fromKey, intoKey)` adds the removed label's NL/EN names as aliases on the target (new optional `aliases: string[]` on `CategoryLabel`) and drops the source row. `categoryKeyOf` also matches `aliases`, so `syncCategoryLabels` won't re-create it. Sections whose `categories` mention the old names get the target names; `sec-auto-<fromKey>` is removed.
- `removeCategoryLabel` for unused labels just filters the row.
- `CategoryLabelEditor`: bin button per row; shadcn `AlertDialog` with a `Select` of other labels when the key is in `usedKeys`.
- `use-newsletter-state.ts`: expose `mergeCategoryLabel`, persisting both labels and sections.
- Test: merging "meetings-events" into "bijeenkomsten-evenementen" makes both item names resolve to one key and one navigator entry.
