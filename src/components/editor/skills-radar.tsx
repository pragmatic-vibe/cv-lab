"use client";

import { useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { hasSkillLevel, skillLevelLabel } from "@/lib/cv-format";
import { average } from "@/lib/cv-utils";
import type { SkillGroup } from "@/types/cv";

const VIEW_WIDTH = 360;
const VIEW_HEIGHT = 250;
const CENTER_X = 180;
const CENTER_Y = 122;
const RADIUS = 76;
const LABEL_RADIUS = RADIUS + 20;

type Axis = { id: string; label: string; value: number };

function truncate(value: string, max = 14): string {
  const trimmed = value.trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
}

export function SkillsRadar({ groups }: { groups: SkillGroup[] }) {
  const axes = useMemo<Axis[]>(() => {
    const next: Axis[] = [];
    for (const group of groups) {
      const ratedLevels = group.skills
        .map((skill) => skill.level)
        .filter(hasSkillLevel);
      if (ratedLevels.length === 0) continue;
      next.push({
        id: group.id,
        label: group.category.trim() || "Skills",
        value: average(ratedLevels),
      });
    }
    return next;
  }, [groups]);

  const count = axes.length;

  const angleFor = (index: number) =>
    -Math.PI / 2 + (index * 2 * Math.PI) / count;

  const pointFor = (value: number, index: number) => {
    const angle = angleFor(index);
    const radius = (Math.max(0, Math.min(5, value)) / 5) * RADIUS;
    return {
      x: CENTER_X + Math.cos(angle) * radius,
      y: CENTER_Y + Math.sin(angle) * radius,
    };
  };

  const polygonFor = (value: number) =>
    axes
      .map((_, index) => {
        const point = pointFor(value, index);
        return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
      })
      .join(" ");

  const dataPolygon = axes
    .map((axis, index) => {
      const point = pointFor(axis.value, index);
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    })
    .join(" ");

  const hasSkills = groups.some((group) => group.skills.length > 0);
  const hasRatings = groups.some((group) =>
    group.skills.some((skill) => hasSkillLevel(skill.level)),
  );
  const emptyMessage = !hasSkills
    ? "Add a skill group below to start mapping your competencies."
    : !hasRatings
      ? "Add proficiency ratings to skills in at least three categories to draw your competency radar."
      : "Add rated skills in at least three categories to draw your competency radar.";

  return (
    <div>
      {count >= 3 ? (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          role="img"
          aria-label="Skill proficiency radar by category"
          className="w-full"
        >
          {[1, 2, 3, 4, 5].map((ring) => (
            <polygon
              key={ring}
              points={polygonFor(ring)}
              fill={ring === 5 ? "hsl(var(--muted) / 0.35)" : "none"}
              stroke="hsl(var(--border))"
              strokeWidth={ring === 5 ? 1 : 0.6}
            />
          ))}

          {axes.map((axis, index) => {
            const outer = pointFor(5, index);
            return (
              <line
                key={axis.id}
                x1={CENTER_X}
                y1={CENTER_Y}
                x2={outer.x}
                y2={outer.y}
                stroke="hsl(var(--border))"
                strokeWidth={0.6}
              />
            );
          })}

          <polygon
            points={dataPolygon}
            fill="hsl(var(--primary) / 0.16)"
            stroke="hsl(var(--primary))"
            strokeWidth={1.4}
            strokeLinejoin="round"
          />

          {axes.map((axis, index) => {
            const point = pointFor(axis.value, index);
            return (
              <circle
                key={axis.id}
                cx={point.x}
                cy={point.y}
                r={2.4}
                fill="hsl(var(--primary))"
              >
                <title>
                  {axis.label}: {axis.value.toFixed(1)} / 5
                </title>
              </circle>
            );
          })}

          {axes.map((axis, index) => {
            const angle = angleFor(index);
            const x = CENTER_X + Math.cos(angle) * LABEL_RADIUS;
            const y = CENTER_Y + Math.sin(angle) * LABEL_RADIUS;
            const anchor =
              Math.cos(angle) > 0.25
                ? "start"
                : Math.cos(angle) < -0.25
                  ? "end"
                  : "middle";
            return (
              <text
                key={axis.id}
                x={x}
                y={y + 2.5}
                textAnchor={anchor}
                fontSize={7.4}
                fontWeight={600}
                fill="hsl(var(--muted-foreground))"
                style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}
              >
                {truncate(axis.label)}
              </text>
            );
          })}

          <text
            x={CENTER_X}
            y={CENTER_Y + RADIUS + 40}
            textAnchor="middle"
            fontSize={6.5}
            fill="hsl(var(--muted-foreground))"
            opacity={0.7}
          >
            average proficiency · 1–5
          </text>
        </svg>
      ) : (
        <div className="rounded-md border border-dashed px-3 py-4 text-center text-[11px] leading-relaxed text-muted-foreground">
          {emptyMessage}
        </div>
      )}

      {hasSkills ? (
        <div className="mt-2 flex flex-wrap gap-1">
          {axes.map((axis) => (
            <Badge
              key={axis.id}
              variant="secondary"
              className="h-5 gap-1 rounded px-1.5 text-[10px] font-normal"
            >
              <span className="max-w-[110px] truncate">{axis.label}</span>
              <span className="font-mono opacity-60">
                {axis.value.toFixed(1)}
              </span>
            </Badge>
          ))}
        </div>
      ) : null}

      {hasSkills ? (
        <div className="mt-3 space-y-1.5 border-t pt-3">
          {groups
            .filter((group) => group.skills.length > 0)
            .map((group) => (
              <div
                key={group.id}
                className="flex flex-wrap items-center gap-1"
              >
                <span className="mr-1 w-full text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {group.category || "Skills"}
                </span>
                {group.skills.map((skill) => {
                  const levelLabel = skillLevelLabel(skill.level);
                  return (
                    <Badge
                      key={skill.id}
                      variant="outline"
                      className="h-5 gap-1 rounded px-1.5 text-[10px] font-normal"
                    >
                      {skill.name || "Untitled"}
                      {levelLabel ? (
                        <span className="text-muted-foreground/70">
                          · {levelLabel}
                        </span>
                      ) : null}
                    </Badge>
                  );
                })}
              </div>
            ))}
        </div>
      ) : null}
    </div>
  );
}
