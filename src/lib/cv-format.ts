import type { ExperienceItem } from "@/types/cv";

export const SKILL_LEVEL_LABELS = [
  "",
  "Learning",
  "Familiar",
  "Proficient",
  "Advanced",
  "Expert",
] as const;

export function skillLevelLabel(level: number): string {
  return SKILL_LEVEL_LABELS[Math.min(5, Math.max(1, Math.round(level)))] ?? "";
}

export function dateRange(item: ExperienceItem): string {
  const start = item.startDate.trim();
  const end = item.current ? "Present" : item.endDate.trim();
  if (start && end) return `${start} – ${end}`;
  return start || end;
}
