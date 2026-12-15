import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseItems } from "@/lib/newsletter/parse";
import { groupBySection, sectionBuckets } from "@/lib/newsletter/pdf";
import {
  DEFAULT_CATEGORY_LABELS, DEFAULT_SECTIONS, autoAddSections, categoryLabelFor, syncCategoryLabels, syncLabelPairs,
  type Item,
} from "@/lib/newsletter/types";

const mk = (category: string, subcategory?: string): Item => ({
  id: Math.random().toString(), category, subcategory, title: "t", organization: "", description: "", deadline: "", url: "", included: true,
});
const nl = [mk("Nieuws"), mk("Open calls", "Internationaal"), mk("Open calls", "NWO"), mk("Open calls"), mk("Prijzen"), mk("In voorbereiding")];
const en = [mk("News"), mk("Open calls", "International"), mk("Open calls", "NWO"), mk("Open calls"), mk("Awards"), mk("In preparation")];

function build() {
  const all = [...nl, ...en];
  const labels = syncCategoryLabels(syncLabelPairs(DEFAULT_CATEGORY_LABELS, nl, en), all.flatMap((i) => [i.category, i.subcategory ?? ""]));
  const sections = autoAddSections(DEFAULT_SECTIONS, labels, all);
  return { labels, sections };
}

describe("labels and sublabels", () => {
  it("adds navigator entries for new labels, paired with English", () => {
    const { sections } = build();
    expect(sections.some((s) => s.labelNl === "Prijzen" && s.labelEn === "Awards")).toBe(true);
    expect(sections.some((s) => s.labelNl === "In voorbereiding" && s.labelEn === "In preparation")).toBe(true);
  });
  it("groups Open calls by sublabel, miscellaneous last", () => {
    const { labels, sections } = build();
    const group = groupBySection(nl, sections, "nl", labels).find((g) => g.section.id === "sec-calls")!;
    const names = sectionBuckets(group, labels).map((b) => b.name && categoryLabelFor(labels, b.name, "en"));
    expect(names).toEqual(["International", "NWO", "Miscellaneous"]);
  });
  it("parses the subcategory field and ignores None", () => {
    const items = parseItems([{ categorie: "Open calls", titel: "a", subcategorie: "NWO" }, { categorie: "Nieuws", titel: "b", subcategorie: "None" }], "nl");
    expect(items[0].subcategory).toBe("NWO");
    expect(items[1].subcategory).toBeUndefined();
  });
});
