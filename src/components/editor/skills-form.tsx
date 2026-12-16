"use client";

import { Plus, Radar, X } from "lucide-react";

import { Field } from "@/components/editor/field";
import { ItemCard } from "@/components/editor/item-card";
import { LevelPicker } from "@/components/editor/level-picker";
import { SkillsRadar } from "@/components/editor/skills-radar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createId, moveByOffset, removeById, updateById } from "@/lib/cv-utils";
import { createSkillGroup } from "@/lib/cv-defaults";
import { useCVStore } from "@/store/cv-store";
import type { Skill, SkillGroup } from "@/types/cv";

export function SkillsForm() {
  const groups = useCVStore((state) => state.data.skillGroups);
  const setData = useCVStore((state) => state.setData);

  const setGroups = (next: SkillGroup[]) =>
    setData((previous) => ({ ...previous, skillGroups: next }));

  const updateGroup = (id: string, patch: Partial<SkillGroup>) =>
    setGroups(updateById(groups, id, patch));

  const updateSkill = (
    groupId: string,
    skillId: string,
    patch: Partial<Skill>,
  ) => {
    const group = groups.find((item) => item.id === groupId);
    if (!group) return;
    updateGroup(groupId, {
      skills: updateById(group.skills, skillId, patch),
    });
  };

  return (
    <div className="space-y-3">
      <Card className="rounded-lg shadow-none">
        <CardHeader className="p-3 pb-1">
          <CardTitle className="flex items-center gap-2 text-xs font-medium">
            <Radar className="h-3.5 w-3.5 text-muted-foreground" />
            Competency radar
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-1">
          <SkillsRadar groups={groups} />
        </CardContent>
      </Card>

      {groups.map((group, index) => (
        <ItemCard
          key={group.id}
          title={group.category || "New skill group"}
          subtitle={`${group.skills.length} ${
            group.skills.length === 1 ? "skill" : "skills"
          }`}
          onRemove={() => setGroups(removeById(groups, group.id))}
          onMoveUp={() => setGroups(moveByOffset(groups, index, -1))}
          onMoveDown={() => setGroups(moveByOffset(groups, index, 1))}
          canMoveUp={index > 0}
          canMoveDown={index < groups.length - 1}
          removeLabel="Remove skill group"
        >
          <Field label="Category">
            <Input
              value={group.category}
              onChange={(event) =>
                updateGroup(group.id, { category: event.target.value })
              }
              placeholder="Cloud & DevOps"
            />
          </Field>

          <div className="space-y-1.5">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-1.5">
              {group.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-md border border-border/60 bg-muted/25 p-1.5"
                >
                  <div className="flex items-center gap-1">
                    <Input
                      value={skill.name}
                      onChange={(event) =>
                        updateSkill(group.id, skill.id, {
                          name: event.target.value,
                        })
                      }
                      placeholder="TypeScript"
                      className="h-7 min-w-0 flex-1 border-none bg-background px-1.5 text-xs shadow-none"
                    />
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="ghost"
                      className="h-6 w-6 shrink-0 text-muted-foreground hover:text-destructive"
                      onClick={() =>
                        updateGroup(group.id, {
                          skills: group.skills.filter(
                            (item) => item.id !== skill.id,
                          ),
                        })
                      }
                      aria-label="Remove skill"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="mt-1.5 pl-0.5">
                    <LevelPicker
                      value={skill.level}
                      onChange={(level) =>
                        updateSkill(group.id, skill.id, { level })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 w-full text-[11px] text-muted-foreground"
              onClick={() =>
                updateGroup(group.id, {
                  skills: [
                    ...group.skills,
                    {
                      id: createId("sk"),
                      name: "",
                    },
                  ],
                })
              }
            >
              <Plus className="h-3 w-3" />
              Add skill
            </Button>
          </div>
        </ItemCard>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-8 w-full border-dashed text-xs"
        onClick={() =>
          setGroups([...groups, createSkillGroup("New category")])
        }
      >
        <Plus className="h-3.5 w-3.5" />
        Add skill group
      </Button>
    </div>
  );
}
