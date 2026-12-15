import type { ReactNode } from "react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function EditorSection({
  value,
  title,
  icon,
  count,
  children,
}: {
  value: string;
  title: string;
  icon: ReactNode;
  count?: number;
  children: ReactNode;
}) {
  return (
    <AccordionItem value={value} className="border-border/70">
      <AccordionTrigger className="py-3 hover:no-underline [&>svg]:h-3.5 [&>svg]:w-3.5">
        <span className="flex items-center gap-2 text-xs font-medium">
          <span className="text-muted-foreground [&_svg]:h-3.5 [&_svg]:w-3.5">
            {icon}
          </span>
          {title}
          {typeof count === "number" && count > 0 ? (
            <Badge
              variant="secondary"
              className="h-[18px] px-1.5 font-mono text-[10px] font-normal"
            >
              {count}
            </Badge>
          ) : null}
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-5">{children}</AccordionContent>
    </AccordionItem>
  );
}

export function SubSectionHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-2">
      <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </h3>
      {action}
    </div>
  );
}
