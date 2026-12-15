import { expect, it } from "vitest";
import { categoryKeyOf, mergeCategoryLabel, syncCategoryLabels, type CategoryLabel, type NavSection } from "@/lib/newsletter/types";

it("merging a label makes both names resolve to one key and one entry", () => {
  const labels: CategoryLabel[] = [
    { key: "bijeenkomsten-evenementen", labelNl: "Bijeenkomsten/evenementen", labelEn: "Bijeenkomsten/evenementen" },
    { key: "meetings-events", labelNl: "Meetings/events", labelEn: "Meetings/events" },
  ];
  const sections: NavSection[] = [
    { id: "sec-auto-bijeenkomsten-evenementen", labelNl: "B", labelEn: "B", categories: ["Bijeenkomsten/evenementen"] },
    { id: "sec-auto-meetings-events", labelNl: "M", labelEn: "M", categories: ["Meetings/events"] },
  ];
  const r = mergeCategoryLabel(labels, sections, "meetings-events", "bijeenkomsten-evenementen");
  expect(categoryKeyOf(r.labels, "Meetings/events")).toBe("bijeenkomsten-evenementen");
  expect(r.sections).toHaveLength(1);
  expect(syncCategoryLabels(r.labels, ["Meetings/events"])).toHaveLength(1);
});
