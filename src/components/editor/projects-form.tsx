"use client";

import { Plus } from "lucide-react";

import { Field, FieldGrid } from "@/components/editor/field";
import { ItemCard } from "@/components/editor/item-card";
import { SortableBullets } from "@/components/editor/sortable-bullets";
import { TagInput } from "@/components/editor/tag-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createBullet, createProject } from "@/lib/cv-defaults";
import { moveByOffset, removeById, updateById } from "@/lib/cv-utils";
import { useCVStore } from "@/store/cv-store";
import type { ProjectItem } from "@/types/cv";

export function ProjectsForm() {
  const projects = useCVStore((state) => state.data.projects);
  const setData = useCVStore((state) => state.setData);

  const setProjects = (next: ProjectItem[]) =>
    setData((previous) => ({ ...previous, projects: next }));

  const update = (id: string, patch: Partial<ProjectItem>) =>
    setProjects(updateById(projects, id, patch));

  return (
    <div className="space-y-2.5">
      {projects.length === 0 ? (
        <p className="rounded-md border border-dashed px-3 py-4 text-center text-[11px] text-muted-foreground">
          Showcase side projects, open source or shipped products.
        </p>
      ) : null}

      {projects.map((item, index) => (
        <ItemCard
          key={item.id}
          title={item.name || "New project"}
          subtitle={[item.role, item.techStack.join(", ")]
            .filter(Boolean)
            .join(" · ")}
          onRemove={() => setProjects(removeById(projects, item.id))}
          onMoveUp={() => setProjects(moveByOffset(projects, index, -1))}
          onMoveDown={() => setProjects(moveByOffset(projects, index, 1))}
          canMoveUp={index > 0}
          canMoveDown={index < projects.length - 1}
          removeLabel="Remove project"
        >
          <FieldGrid>
            <Field label="Project name">
              <Input
                value={item.name}
                onChange={(event) =>
                  update(item.id, { name: event.target.value })
                }
                placeholder="OTel Cost Lens"
              />
            </Field>
            <Field label="Your role">
              <Input
                value={item.role}
                onChange={(event) =>
                  update(item.id, { role: event.target.value })
                }
                placeholder="Creator & maintainer"
              />
            </Field>
            <Field label="Live URL">
              <Input
                value={item.url}
                onChange={(event) =>
                  update(item.id, { url: event.target.value })
                }
                placeholder="project.dev"
              />
            </Field>
            <Field label="Repository URL">
              <Input
                value={item.repoUrl}
                onChange={(event) =>
                  update(item.id, { repoUrl: event.target.value })
                }
                placeholder="github.com/you/project"
              />
            </Field>
          </FieldGrid>

          <Field
            label="Tech stack"
            hint="Press Enter or comma to add"
          >
            <TagInput
              value={item.techStack}
              onChange={(techStack) => update(item.id, { techStack })}
              placeholder="TypeScript, Postgres, AWS…"
            />
          </Field>

          <div>
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Impact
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
        onClick={() => setProjects([...projects, createProject()])}
      >
        <Plus className="h-3.5 w-3.5" />
        Add project
      </Button>
    </div>
  );
}
