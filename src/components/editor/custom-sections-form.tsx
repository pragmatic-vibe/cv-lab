"use client";

import { Plus, X } from "lucide-react";

import { Field, FieldGrid } from "@/components/editor/field";
import { ItemCard } from "@/components/editor/item-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createCustomSection } from "@/lib/cv-defaults";
import {
  createId,
  moveByOffset,
  removeById,
  updateById,
} from "@/lib/cv-utils";
import { useCVStore } from "@/store/cv-store";
import type { CustomEntry, CustomSection } from "@/types/cv";

export function CustomSectionsForm() {
  const sections = useCVStore((state) => state.data.customSections);
  const setData = useCVStore((state) => state.setData);

  const setSections = (next: CustomSection[]) =>
    setData((previous) => ({ ...previous, customSections: next }));

  const updateSection = (id: string, patch: Partial<CustomSection>) =>
    setSections(updateById(sections, id, patch));

  const updateEntry = (
    sectionId: string,
    entryId: string,
    patch: Partial<CustomEntry>,
  ) => {
    const section = sections.find((item) => item.id === sectionId);
    if (!section) return;
    updateSection(sectionId, {
      entries: updateById(section.entries, entryId, patch),
    });
  };

  return (
    <div className="space-y-3">
      {sections.length === 0 ? (
        <p className="rounded-md border border-dashed px-3 py-4 text-center text-[11px] leading-relaxed text-muted-foreground">
          Add a block for publications, open source, awards, volunteering or
          anything else that does not fit the standard sections.
        </p>
      ) : null}

      {sections.map((section, sectionIndex) => (
        <ItemCard
          key={section.id}
          title={section.title || "New section"}
          subtitle={`${section.entries.length} ${
            section.entries.length === 1 ? "entry" : "entries"
          }`}
          onRemove={() => setSections(removeById(sections, section.id))}
          onMoveUp={() => setSections(moveByOffset(sections, sectionIndex, -1))}
          onMoveDown={() =>
            setSections(moveByOffset(sections, sectionIndex, 1))
          }
          canMoveUp={sectionIndex > 0}
          canMoveDown={sectionIndex < sections.length - 1}
          removeLabel="Remove section"
        >
          <Field label="Section title">
            <Input
              value={section.title}
              onChange={(event) =>
                updateSection(section.id, { title: event.target.value })
              }
              placeholder="Publications"
            />
          </Field>

          <div className="space-y-2">
            {section.entries.map((entry, entryIndex) => (
              <div
                key={entry.id}
                className="space-y-2 rounded-md border bg-muted/20 p-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Entry {entryIndex + 1}
                  </span>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    className="h-5 w-5 text-muted-foreground hover:text-destructive"
                    onClick={() =>
                      updateSection(section.id, {
                        entries: section.entries.filter(
                          (item) => item.id !== entry.id,
                        ),
                      })
                    }
                    aria-label="Remove entry"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>

                <FieldGrid className="sm:grid-cols-2">
                  <Field label="Title">
                    <Input
                      value={entry.title}
                      onChange={(event) =>
                        updateEntry(section.id, entry.id, {
                          title: event.target.value,
                        })
                      }
                      placeholder="Paper or award title"
                    />
                  </Field>
                  <Field label="Subtitle">
                    <Input
                      value={entry.subtitle}
                      onChange={(event) =>
                        updateEntry(section.id, entry.id, {
                          subtitle: event.target.value,
                        })
                      }
                      placeholder="Venue, organisation"
                    />
                  </Field>
                  <Field label="Date">
                    <Input
                      value={entry.date}
                      onChange={(event) =>
                        updateEntry(section.id, entry.id, {
                          date: event.target.value,
                        })
                      }
                      placeholder="2024"
                    />
                  </Field>
                </FieldGrid>

                <Field label="Description">
                  <Textarea
                    value={entry.description}
                    onChange={(event) =>
                      updateEntry(section.id, entry.id, {
                        description: event.target.value,
                      })
                    }
                    placeholder="Short description, markdown supported."
                    className="min-h-[60px] text-xs"
                  />
                </Field>
              </div>
            ))}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 w-full text-[11px] text-muted-foreground"
              onClick={() =>
                updateSection(section.id, {
                  entries: [
                    ...section.entries,
                    {
                      id: createId("cue"),
                      title: "",
                      subtitle: "",
                      date: "",
                      description: "",
                    },
                  ],
                })
              }
            >
              <Plus className="h-3 w-3" />
              Add entry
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
          setSections([...sections, createCustomSection("New section")])
        }
      >
        <Plus className="h-3.5 w-3.5" />
        Add custom section
      </Button>
    </div>
  );
}
