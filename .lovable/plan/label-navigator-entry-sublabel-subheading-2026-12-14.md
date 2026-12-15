# Label = navigator entry, sublabel = subheading

## What the new files show
- Every item has a label (`categorie` / `category`), such as Nieuws, Bijeenkomsten/evenementen, Open calls, Prijzen or In voorbereiding.
- Eight of the items also have a sublabel (`subcategorie` / `subcategory`): Internationaal (4), NWO (3) and Overige (1), all under Open calls. The other twelve have none.
- At the moment the app reads only the label and ignores the sublabel, so the PDF shows no subheadings.

## How it will work
1. **The label picks the navigator entry.**
   - Each label maps to one navigator entry.
   - When a label has no entry yet, one is added automatically when you load the files, for example "Prijzen / Awards", "In voorbereiding / In preparation" and "Bijeenkomsten/evenementen / Meetings/events".
   - The English name comes from the matching item in the English file.
   - Existing entries such as "Nieuws / News" and "Open calls" are matched by their Dutch or English name.
   - You can still rename, reorder or remove entries.
2. **The sublabel becomes a red subheading inside its section.**
   - Inside "Open calls", the items are grouped as Internationaal, NWO and Overige, each under its own subheading.
   - Items with a sublabel come first, directly under the section heading.
   - Items without a sublabel follow at the end, under a "Diversen / Miscellaneous" subheading. That name can be changed in the Category labels panel.
   - Sections where no item has a sublabel, such as Nieuws, keep the plain list without an extra subheading.
3. **Cover navigator:** each entry lists its sublabels as links, for example "Open calls | Internationaal | NWO | Overige". Each link jumps to its subheading.
4. **Category labels panel:** sublabels are listed under their navigator entry, each with a Dutch and an English name. For example, Overige / Other.
5. **Checks:** an item is flagged only if its label really matches no navigator entry, which should no longer happen after the automatic adding.
6. **Older files:** files without a sublabel field keep working as they do now.

## Technical notes
- `Item` gets an optional `subcategory`. `parse.ts` reads `subcategorie`, `subcategory` and `sublabel` case-insensitively, and treats empty or "None" as no value.
- `types.ts` gets `autoAddSections(sections, labels, nl, en)`. It pairs NL and EN labels by item index and appends a `NavSection` (categories = [labelNl, labelEn]) for each label that `sectionMatchesCategory` doesn't cover. Call it from `use-newsletter-state.ts` on upload. Sublabels are synced into `categoryLabels` as well.
- `pdf.ts`: `groupBySection` still uses `category`. `toBlocks` and the cover navigator build subtitles and anchors from `subcategory` when any item in the section has one, and fall back to the current category-based logic otherwise. In a section with sublabels, items without one go last under a `diversen` label pair (default Diversen / Miscellaneous).
- `CategoryLabelEditor` groups the sublabels found in each section's items.
- Tests: the uploaded files produce entries for Prijzen and In voorbereiding, and Open calls items group under Internationaal, NWO and Overige.
