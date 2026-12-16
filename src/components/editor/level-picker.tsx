"use client";

import { X } from "lucide-react";

import { skillLevelLabel } from "@/lib/cv-format";
import { cn } from "@/lib/utils";

export function LevelPicker({
  value,
  onChange,
}: {
  value?: number;
  onChange: (level: number | undefined) => void;
}) {
  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label="Proficiency level (optional)"
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => onChange(value === level ? undefined : level)}
            aria-label={
              value === level
                ? `Clear level ${level}: ${skillLevelLabel(level)}`
                : `Level ${level}: ${skillLevelLabel(level)}`
            }
            aria-pressed={value === level}
            title={
              value === level
                ? "Click again to clear rating"
                : skillLevelLabel(level)
            }
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors",
              value !== undefined && level <= value
                ? "bg-primary"
                : "bg-muted-foreground/25 hover:bg-muted-foreground/45",
            )}
          />
        ))}
      </div>
      {value !== undefined ? (
        <>
          <span className="ml-1 text-[10px] text-muted-foreground">
            {skillLevelLabel(value)}
          </span>
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label="Clear rating"
            title="Clear rating"
            className="ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded text-muted-foreground/60 transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </>
      ) : (
        <span className="ml-1 text-[10px] text-muted-foreground/60">
          Unrated
        </span>
      )}
    </div>
  );
}
