import { useState } from "react";
import { ChevronDown, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { categoryKeyOf, sectionMatchesCategory, MISC_KEY, type CategoryLabel, type Item, type NavSection } from "@/lib/newsletter/types";

interface Props {
  labels: CategoryLabel[];
  sections: NavSection[];
  /** Category keys actually used by the loaded items, if any. */
  usedKeys: string[];
  /** Loaded items, used to place sublabels under their section. */
  items?: Item[];
  onChange: (labels: CategoryLabel[]) => void;
  /** Remove a label, optionally merging it into another one. */
  onMerge?: (fromKey: string, intoKey?: string) => void;
}

export function CategoryLabelEditor({ labels, sections, usedKeys, items = [], onChange, onMerge }: Props) {
  const [open, setOpen] = useState(false);
  const [removing, setRemoving] = useState<CategoryLabel | null>(null);
  const [target, setTarget] = useState("");
  const used = new Set(usedKeys);
  for (const item of items) if (item.subcategory) used.add(categoryKeyOf(labels, item.subcategory));
  if (items.some((i) => i.subcategory)) used.add(MISC_KEY);
  const visible = labels.filter((label) => used.size === 0 || used.has(label.key));

  const update = (key: string, patch: Partial<CategoryLabel>) =>
    onChange(labels.map((label) => (label.key === key ? { ...label, ...patch } : label)));

  const placed = new Set<string>();
  const groups = sections.map((section) => {
    const keys = new Set(section.categories.map((c) => categoryKeyOf(labels, c)));
    const inSection = items.filter((i) => sectionMatchesCategory(section, i.category, labels));
    for (const i of inSection) if (i.subcategory) keys.add(categoryKeyOf(labels, i.subcategory));
    if (inSection.some((i) => i.subcategory)) keys.add(MISC_KEY);
    const rows = visible.filter((l) => keys.has(l.key) && !placed.has(l.key));
    rows.forEach((r) => placed.add(r.key));
    return { id: section.id, title: `${section.labelNl} / ${section.labelEn}`, rows };
  });
  const rest = visible.filter((l) => !placed.has(l.key));
  if (rest.length) groups.push({ id: "none", title: "Not in navigator", rows: rest });

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="flex w-full items-center justify-between text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Category labels ({visible.length})
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-3 space-y-4">
        <p className="text-xs text-muted-foreground">
          Category names are printed as subtitles and as links on the cover. Give each one a Dutch
          and an English label so the English half never shows Dutch words.
        </p>
        {visible.length === 0 ? (
          <p className="text-xs text-muted-foreground">Load your JSON files to see categories.</p>
        ) : (
          groups
            .filter((g) => g.rows.length > 0)
            .map((group) => (
              <div key={group.id} className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground">{group.title}</h4>
                <div className="space-y-2 border-l-2 border-primary/40 pl-3">
                  {group.rows.map((label) => (
                    <div key={label.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
                    <div className="grid min-w-0 gap-2 sm:grid-cols-2">
                      <div>
                        <Label className="text-xs" htmlFor={`cat-${label.key}-nl`}>Dutch label</Label>
                        <Input
                          id={`cat-${label.key}-nl`}
                          value={label.labelNl}
                          maxLength={60}
                          onChange={(e) => update(label.key, { labelNl: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label className="text-xs" htmlFor={`cat-${label.key}-en`}>English label</Label>
                        <Input
                          id={`cat-${label.key}-en`}
                          value={label.labelEn}
                          maxLength={60}
                          onChange={(e) => update(label.key, { labelEn: e.target.value })}
                        />
                      </div>
                    </div>
                    {onMerge && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${label.labelNl}`}
                        onClick={() => {
                          if (used.has(label.key)) {
                            setTarget("");
                            setRemoving(label);
                          } else onMerge(label.key);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                    </div>
                  ))}
                </div>
              </div>
            ))
        )}
      </CollapsibleContent>
      <AlertDialog open={!!removing} onOpenChange={(o) => !o && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Merge "{removing?.labelNl} / {removing?.labelEn}"</AlertDialogTitle>
            <AlertDialogDescription>
              Some items still use this label. Pick the label they should belong to instead.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Select value={target} onValueChange={setTarget}>
            <SelectTrigger aria-label="Merge into"><SelectValue placeholder="Merge into…" /></SelectTrigger>
            <SelectContent>
              {labels
                .filter((l) => l.key !== removing?.key)
                .map((l) => (
                  <SelectItem key={l.key} value={l.key}>{l.labelNl} / {l.labelEn}</SelectItem>
                ))}
            </SelectContent>
          </Select>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={!target}
              onClick={() => {
                if (removing && target) onMerge?.(removing.key, target);
                setRemoving(null);
              }}
            >
              Merge and delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Collapsible>
  );
}
