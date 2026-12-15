# Navigator labels, collapsible category labels, automatic month

## 1. Navigator uses the category labels
- In "Section navigator", the category chips show the translated label pair (for example "Internationaal / International") rather than the raw name from the file.
- The "Category labels" list is grouped by navigator entry: each section ("Nieuws", "Bijeenkomsten", "Open calls") is a header, with its categories listed under it as sub-labels. Categories that belong to no section appear under "Not in navigator".

## 2. "Category labels" opens and closes on click
- The "Category labels" heading becomes a button with an arrow. It starts closed and shows how many categories it holds, so the navigator stays short.

## 3. Month and year filled in from today's date
- When the app opens, the month and year in "2. Header" are set to the current month (in Dutch, for example "december") and year, even if an older newsletter was saved.
- You can still change them by hand; your change is kept until the next time you open the app.

## Technical notes
- `CategoryLabelEditor`: wrap in shadcn `Collapsible` and group rows by `state.sections` using `categoryKeyOf`; pass sections in from `src/routes/index.tsx`.
- `SectionNavigatorEditor`: chip text via `categoryLabelFor(..., "nl")` plus the EN label.
- `use-newsletter-state.ts`: on hydration, override stored `month`/`year` with `new Date()`.
