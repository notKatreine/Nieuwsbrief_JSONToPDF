import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface PanelProps {
  step?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  /** When set, the header strip toggles the body so the panel can start folded. */
  collapsible?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Short hint shown next to the title while the panel is folded. */
  summary?: ReactNode;
}

function Badge({ step }: { step: string }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
      {step}
    </span>
  );
}

/** Editor panel with a tinted header strip so section boundaries are obvious. */
export function Panel({
  step,
  title,
  action,
  children,
  collapsible,
  open,
  onOpenChange,
  summary,
}: PanelProps) {
  if (!collapsible) {
    return (
      <section className="overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b-2 border-border bg-muted/60 px-4 py-2.5">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-foreground">
            {step && <Badge step={step} />}
            {title}
          </h2>
          {action}
        </div>
        <div className="p-4">{children}</div>
      </section>
    );
  }

  return (
    <Collapsible
      open={open}
      onOpenChange={onOpenChange}
      className="overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 border-b-2 border-border bg-muted/60 px-4 py-2.5">
        <h2 className="flex min-w-0 flex-1">
          <CollapsibleTrigger className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-semibold uppercase tracking-wide text-foreground hover:text-foreground/80">
            {step && <Badge step={step} />}
            <span className="truncate">{title}</span>
            {summary && (
              <span className="truncate text-xs font-normal normal-case tracking-normal text-muted-foreground">
                {summary}
              </span>
            )}
            <ChevronDown
              className={`ml-auto h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </CollapsibleTrigger>
        </h2>
        {action}
      </div>
      <CollapsibleContent>
        <div className="p-4">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
