# Items whose category is a section name are recognised

## What is going on
- The item has category "Open calls". The "Open calls" section collects NWO, ZonMW, Internationaal, Overige and Intern, but not "Open calls" itself.
- The check looks only at that raw list, so it reports the item as missing.
- The PDF matches in a slightly different way, through the category labels. It also misses "Open calls" and drops the item into a separate "Overige" group at the end. So the check and the PDF disagree, and both get it wrong.

## The fix
- An item whose category equals a section's own name (Dutch or English, for example "Open calls", "Nieuws", "News") goes into that section.
- The check and the PDF use exactly the same matching rule, so a warning only appears when the item really would be left out.
- Such items appear at the top of their section without an extra subtitle, because the subtitle would just repeat the section title.

## Technical notes
- Add `sectionMatchesCategory(section, category, labels)` to `src/lib/newsletter/types.ts`: true when the category equals `labelNl`/`labelEn` (case-insensitive), or a raw or label-key match with `section.categories`.
- Use it in `groupBySection` (`pdf.ts`) and in `sectionFor` in `validate.ts` (pass `state.categoryLabels` through `checkList`).
- Add a small test: "Open calls" matches the default calls section; an unknown category matches none.
