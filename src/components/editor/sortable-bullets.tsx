"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { moveById } from "@/lib/cv-utils";
import type { Bullet } from "@/types/cv";

function SortableBullet({
  bullet,
  onChange,
  onRemove,
}: {
  bullet: Bullet;
  onChange: (text: string) => void;
  onRemove: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: bullet.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`flex items-start gap-1.5 rounded-md border border-transparent bg-muted/20 p-1 ${
        isDragging ? "relative z-10 border-border opacity-80 shadow-sm" : ""
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-1.5 cursor-grab touch-none rounded p-0.5 text-muted-foreground/60 hover:bg-accent hover:text-foreground active:cursor-grabbing"
        aria-label="Drag to reorder bullet"
      >
        <GripVertical className="h-3.5 w-3.5" />
      </button>
      <Textarea
        value={bullet.text}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Achieved X by doing Y, resulting in Z…"
        className="min-h-[48px] flex-1 resize-y border-none bg-transparent px-1 py-1 text-xs shadow-none focus-visible:ring-0"
        rows={2}
      />
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        className="h-6 w-6 shrink-0 text-muted-foreground hover:text-destructive"
        onClick={onRemove}
        aria-label="Delete bullet"
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );
}

export function SortableBullets({
  bullets,
  onChange,
  onAdd,
}: {
  bullets: Bullet[];
  onChange: (bullets: Bullet[]) => void;
  onAdd: () => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    onChange(moveById(bullets, String(active.id), String(over.id)));
  };

  return (
    <div className="space-y-1.5">
      {bullets.length > 0 ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={bullets.map((bullet) => bullet.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-1.5">
              {bullets.map((bullet) => (
                <SortableBullet
                  key={bullet.id}
                  bullet={bullet}
                  onChange={(text) =>
                    onChange(
                      bullets.map((item) =>
                        item.id === bullet.id ? { ...item, text } : item,
                      ),
                    )
                  }
                  onRemove={() =>
                    onChange(bullets.filter((item) => item.id !== bullet.id))
                  }
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : (
        <p className="rounded-md border border-dashed px-3 py-2 text-[11px] text-muted-foreground">
          No bullets yet. Add one to describe impact, scope and results.
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onAdd}
        className="h-7 w-full border-dashed text-[11px]"
      >
        <Plus className="h-3 w-3" />
        Add bullet
      </Button>
    </div>
  );
}
