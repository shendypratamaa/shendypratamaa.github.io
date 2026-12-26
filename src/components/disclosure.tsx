"use client";

import { ChevronsDownUpIcon, ChevronsUpDownIcon } from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function Disclosure({
  summary,
  children,
  defaultOpen = false,
  className,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger
        className={cn(
          "group/trigger focus-ring flex w-full cursor-pointer items-center justify-between gap-4 text-left transition-colors hover:bg-muted/60 focus-visible:-outline-offset-2",
          className,
        )}
      >
        {summary}
        <span aria-hidden className="shrink-0 text-muted-foreground [&_svg]:size-4">
          <ChevronsUpDownIcon className="group-data-panel-open/trigger:hidden" />
          <ChevronsDownUpIcon className="hidden group-data-panel-open/trigger:block" />
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent
        keepMounted
        hiddenUntilFound
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-300 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
