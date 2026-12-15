"use client";

import { Plus } from "lucide-react";

import { Field, FieldGrid } from "@/components/editor/field";
import { ItemCard } from "@/components/editor/item-card";
import { SortableBullets } from "@/components/editor/sortable-bullets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createBullet, createExperience } from "@/lib/cv-defaults";
import { dateRange } from "@/lib/cv-format";
import { moveByOffset, removeById, updateById } from "@/lib/cv-utils";
import { useCVStore } from "@/store/cv-store";
import type { ExperienceItem } from "@/types/cv";

export function ExperienceForm() {
  const experience = useCVStore((state) => state.data.experience);
  const setData = useCVStore((state) => state.setData);

  const setExperience = (next: ExperienceItem[]) =>
    setData((previous) => ({ ...previous, experience: next }));

  const update = (id: string, patch: Partial<ExperienceItem>) =>
    setExperience(updateById(experience, id, patch));

  return (
    <div className="space-y-2.5">
      {experience.length === 0 ? (
        <p className="rounded-md border border-dashed px-3 py-4 text-center text-[11px] text-muted-foreground">
          No roles yet. Add your first position to populate the preview.
        </p>
      ) : null}

      {experience.map((item, index) => (
        <ItemCard
          key={item.id}
          title={item.role || item.company || "New role"}
          subtitle={[item.company, dateRange(item)]
            .filter(Boolean)
            .join(" · ")}
          onRemove={() =>
            setExperience(removeById(experience, item.id))
          }
          onMoveUp={() => setExperience(moveByOffset(experience, index, -1))}
          onMoveDown={() => setExperience(moveByOffset(experience, index, 1))}
          canMoveUp={index > 0}
          canMoveDown={index < experience.length - 1}
          removeLabel="Remove role"
        >
          <FieldGrid>
            <Field label="Company">
              <Input
                value={item.company}
                onChange={(event) =>
                  update(item.id, { company: event.target.value })
                }
                placeholder="Atlassian"
              />
            </Field>
            <Field label="Role">
              <Input
                value={item.role}
                onChange={(event) =>
                  update(item.id, { role: event.target.value })
                }
                placeholder="Staff Software Engineer"
              />
            </Field>
            <Field label="Location">
              <Input
                value={item.location}
                onChange={(event) =>
                  update(item.id, { location: event.target.value })
                }
                placeholder="Melbourne, AU"
              />
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Start">
                <Input
                  value={item.startDate}
                  onChange={(event) =>
                    update(item.id, { startDate: event.target.value })
                  }
                  placeholder="Apr 2022"
                />
              </Field>
              <Field label="End">
                <Input
                  value={item.current ? "" : item.endDate}
                  onChange={(event) =>
                    update(item.id, { endDate: event.target.value })
                  }
                  placeholder={item.current ? "Present" : "Mar 2024"}
                  disabled={item.current}
                />
              </Field>
            </div>
          </FieldGrid>

          <div className="flex items-center justify-between gap-3 rounded-md bg-muted/40 px-2.5 py-1.5">
            <Label
              htmlFor={`current-${item.id}`}
              className="text-[11px] font-normal"
            >
              I currently work here
            </Label>
            <Switch
              id={`current-${item.id}`}
              checked={item.current}
              onCheckedChange={(checked) =>
                update(item.id, { current: checked })
              }
            />
          </div>

          <div>
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Achievements
            </div>
            <SortableBullets
              bullets={item.bullets}
              onChange={(bullets) => update(item.id, { bullets })}
              onAdd={() =>
                update(item.id, {
                  bullets: [...item.bullets, createBullet()],
                })
              }
            />
          </div>
        </ItemCard>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-8 w-full border-dashed text-xs"
        onClick={() => setExperience([...experience, createExperience()])}
      >
        <Plus className="h-3.5 w-3.5" />
        Add role
      </Button>
    </div>
  );
}
