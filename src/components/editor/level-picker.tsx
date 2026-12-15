"use client";

import { skillLevelLabel } from "@/lib/cv-format";
import { cn } from "@/lib/utils";

export function LevelPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (level: number) => void;
}) {
  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label="Proficiency level"
    >
      {[1, 2, 3, 4, 5].map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onChange(level)}
          aria-label={`Level ${level}: ${skillLevelLabel(level)}`}
          aria-pressed={value === level}
          className={cn(
            "h-2 w-2 rounded-full transition-colors",
            level <= value
              ? "bg-primary"
              : "bg-muted-foreground/25 hover:bg-muted-foreground/45",
          )}
        />
      ))}
      <span className="ml-1 text-[10px] text-muted-foreground">
        {skillLevelLabel(value)}
      </span>
    </div>
  );
}
