import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ItemCard({
  title,
  subtitle,
  onRemove,
  onMoveUp,
  onMoveDown,
  canMoveUp = false,
  canMoveDown = false,
  removeLabel = "Remove item",
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  onRemove: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  removeLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-lg border-border/70 shadow-none",
        className,
      )}
    >
      <div className="flex items-center gap-1 border-b bg-muted/30 py-1 pl-2.5 pr-1">
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs font-medium">
            {title.trim() || "Untitled"}
          </div>
          {subtitle?.trim() ? (
            <div className="truncate text-[10px] text-muted-foreground">
              {subtitle}
            </div>
          ) : null}
        </div>
        {onMoveUp ? (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            className="h-6 w-6 text-muted-foreground"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            aria-label="Move up"
          >
            <ArrowUp className="h-3 w-3" />
          </Button>
        ) : null}
        {onMoveDown ? (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            className="h-6 w-6 text-muted-foreground"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            aria-label="Move down"
          >
            <ArrowDown className="h-3 w-3" />
          </Button>
        ) : null}
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          onClick={onRemove}
          aria-label={removeLabel}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
      <div className="space-y-3 p-3">{children}</div>
    </Card>
  );
}
