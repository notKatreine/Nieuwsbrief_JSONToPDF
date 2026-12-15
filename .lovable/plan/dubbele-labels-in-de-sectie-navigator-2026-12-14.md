# Dubbele labels in de sectie-navigator

## Oorzaak (gevonden)
De knoppen onder "Categories collected here" worden gemaakt uit alle labelnamen zoals ze letterlijk in de bestanden staan, Nederlands en Engels samen. "Internationaal" (NL-bestand) en "International" (EN-bestand) zijn dus twee aparte knoppen. Daarna vertaalt elke knop zijn naam via "Category labels", en beide worden "Internationaal / International". Zo zie je hetzelfde label twee keer.

De PDF klopt wel, omdat die per label-paar werkt en niet per losse spelling. Het is dus alleen een weergaveprobleem in punt 3.

## Aanpassing
- In de navigator één knop per label-paar tonen, in plaats van één per spelling.
- Klikken op die knop zet het label voor beide talen tegelijk aan of uit in die sectie (alle spellingen en samengevoegde namen).
- Een knop staat "aan" als een van de spellingen al in de sectie zit, zodat bestaande instellingen gewoon blijven werken.
- Er verandert niets aan de PDF of aan je opgeslagen labels.

## Technical details
- `SectionNavigatorEditor.tsx`: groepeer `allCategories` op `categoryKeyOf(categoryLabels, name)`; render één `Badge` per key; `active` = een naam in `section.categories` met dezelfde key; toggle voegt `labelNl` + `labelEn` toe, of verwijdert alle namen met die key.
- Kleine test in `src/test/` voor het groeperen/toggelen.
