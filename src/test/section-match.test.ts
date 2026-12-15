import { describe, expect, it } from "vitest";
import { DEFAULT_CATEGORY_LABELS, DEFAULT_SECTIONS, sectionMatchesCategory } from "@/lib/newsletter/types";

const calls = DEFAULT_SECTIONS.find((s) => s.id === "sec-calls")!;
describe("sectionMatchesCategory", () => {
  it("matches a category equal to the section name", () => {
    expect(sectionMatchesCategory(calls, "Open calls", DEFAULT_CATEGORY_LABELS)).toBe(true);
  });
  it("matches no section for an unknown category", () => {
    expect(DEFAULT_SECTIONS.some((s) => sectionMatchesCategory(s, "Onbekend", DEFAULT_CATEGORY_LABELS))).toBe(false);
  });
});
