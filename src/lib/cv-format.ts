import type { ExperienceItem } from "@/types/cv";

export const SKILL_LEVEL_LABELS = [
  "",
  "Learning",
  "Familiar",
  "Proficient",
  "Advanced",
  "Expert",
] as const;

export function skillLevelLabel(level?: number | null): string {
  if (typeof level !== "number" || !Number.isFinite(level)) return "";
  return SKILL_LEVEL_LABELS[Math.min(5, Math.max(1, Math.round(level)))] ?? "";
}

export function hasSkillLevel(level?: number | null): level is number {
  return typeof level === "number" && Number.isFinite(level);
}

export function dateRange(item: ExperienceItem): string {
  const start = item.startDate.trim();
  const end = item.current ? "Present" : item.endDate.trim();
  if (start && end) return `${start} – ${end}`;
  return start || end;
}
