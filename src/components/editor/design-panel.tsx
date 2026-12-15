"use client";

import type { ReactNode } from "react";
import {
  Check,
  Eye,
  LayoutTemplate,
  Palette,
  Type,
} from "lucide-react";

import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  ACCENTS,
  FONT_PAIRINGS,
  FONT_SCALE_LABELS,
  SECTION_LABELS,
  TEMPLATE_META,
  TEMPLATE_ORDER,
} from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useCVStore } from "@/store/cv-store";
import {
  ACCENT_IDS,
  FONT_PAIRINGS as FONT_PAIRING_IDS,
  FONT_SCALES,
  SECTION_KEYS,
  type FontPairing,
  type FontScale,
  type SectionKey,
  type TemplateId,
  type ThemeSettings,
} from "@/types/cv";

function PanelHeading({
  icon,
  title,
  hint,
}: {
  icon: ReactNode;
  title: string;
  hint?: string;
}) {
  return (
    <div className="mb-2.5 flex items-center gap-2">
      <span className="text-muted-foreground [&_svg]:h-3.5 [&_svg]:w-3.5">
        {icon}
      </span>
      <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </h3>
      {hint ? (
        <span className="ml-auto text-[10px] text-muted-foreground/70">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function TemplateThumb({ id }: { id: TemplateId }) {
  const frame =
    "flex h-[72px] w-full flex-col overflow-hidden rounded-[3px] border border-black/10 bg-white p-1.5";

  if (id === "two-column") {
    return (
      <div className={frame}>
        <div className="flex h-full gap-1">
          <div className="flex w-[31%] flex-col gap-[3px] rounded-[1px] bg-neutral-100 p-1">
            <div className="h-[5px] w-4/5 rounded-[1px] bg-neutral-700" />
            <div className="h-[2px] w-3/5 bg-neutral-300" />
            <div className="mt-1 h-[2px] w-full bg-neutral-300" />
            <div className="h-[2px] w-4/5 bg-neutral-300" />
            <div className="h-[2px] w-3/5 bg-neutral-300" />
            <div className="mt-1 h-[2px] w-full bg-neutral-300" />
            <div className="h-[2px] w-2/3 bg-neutral-300" />
          </div>
          <div className="flex flex-1 flex-col gap-[3px] p-0.5">
            <div className="h-[2px] w-1/3 bg-neutral-800" />
            <div className="h-[2px] w-full bg-neutral-200" />
            <div className="h-[2px] w-11/12 bg-neutral-200" />
            <div className="mt-1 h-[2px] w-1/3 bg-neutral-800" />
            <div className="h-[2px] w-full bg-neutral-200" />
            <div className="h-[2px] w-10/12 bg-neutral-200" />
            <div className="h-[2px] w-11/12 bg-neutral-200" />
            <div className="mt-1 h-[2px] w-1/4 bg-neutral-800" />
            <div className="h-[2px] w-full bg-neutral-200" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "tech-minimalist") {
    return (
      <div className={frame}>
        <div className="flex items-center gap-1">
          <div className="h-[3px] w-[3px] rounded-full bg-neutral-800" />
          <div className="h-[2px] w-8 bg-neutral-300" />
        </div>
        <div className="mt-1 h-[5px] w-3/5 bg-neutral-800" />
        <div className="mt-[3px] h-[2px] w-4/5 bg-neutral-300" />
        <div className="mt-1 flex gap-1">
          <div className="h-[4px] w-6 rounded-[1px] border border-neutral-300 bg-neutral-50" />
          <div className="h-[4px] w-5 rounded-[1px] border border-neutral-300 bg-neutral-50" />
          <div className="h-[4px] w-7 rounded-[1px] border border-neutral-300 bg-neutral-50" />
        </div>
        <div className="mt-1.5 h-[2px] w-1/4 bg-neutral-500" />
        <div className="mt-1 h-[2px] w-full bg-neutral-200" />
        <div className="h-[2px] w-11/12 bg-neutral-200" />
        <div className="h-[2px] w-10/12 bg-neutral-200" />
        <div className="mt-1.5 h-[2px] w-1/5 bg-neutral-500" />
        <div className="mt-1 h-[2px] w-full bg-neutral-200" />
        <div className="h-[2px] w-9/12 bg-neutral-200" />
      </div>
    );
  }

  if (id === "classic-academic") {
    return (
      <div className={cn(frame, "items-center")}>
        <div className="mt-1 h-[5px] w-2/5 bg-neutral-800" />
        <div className="mt-[3px] h-[2px] w-1/3 bg-neutral-400" />
        <div className="mt-[3px] h-[2px] w-1/2 bg-neutral-300" />
        <div className="mt-1.5 h-px w-full bg-neutral-700" />
        <div className="mt-[2px] h-px w-full bg-neutral-700" />
        <div className="mt-1.5 h-[2px] w-1/4 self-start bg-neutral-500" />
        <div className="mt-1 h-[2px] w-full bg-neutral-200" />
        <div className="h-[2px] w-11/12 bg-neutral-200" />
        <div className="h-[2px] w-10/12 bg-neutral-200" />
        <div className="mt-1.5 h-[2px] w-1/5 self-start bg-neutral-500" />
        <div className="mt-1 h-[2px] w-full bg-neutral-200" />
        <div className="h-[2px] w-9/12 bg-neutral-200" />
      </div>
    );
  }

  return (
    <div className={frame}>
      <div className="mt-1 h-[5px] w-1/2 bg-neutral-800" />
      <div className="mt-[3px] h-[2px] w-2/3 bg-neutral-300" />
      <div className="mt-[3px] flex gap-1">
        <div className="h-[2px] w-5 bg-neutral-300" />
        <div className="h-[2px] w-6 bg-neutral-300" />
        <div className="h-[2px] w-4 bg-neutral-300" />
      </div>
      <div className="mt-1.5 flex items-center gap-1">
        <div className="h-[2px] w-8 bg-neutral-500" />
        <div className="h-px flex-1 bg-neutral-200" />
      </div>
      <div className="mt-1 h-[2px] w-full bg-neutral-200" />
      <div className="h-[2px] w-11/12 bg-neutral-200" />
      <div className="h-[2px] w-10/12 bg-neutral-200" />
      <div className="mt-1.5 flex items-center gap-1">
        <div className="h-[2px] w-6 bg-neutral-500" />
        <div className="h-px flex-1 bg-neutral-200" />
      </div>
      <div className="mt-1 h-[2px] w-full bg-neutral-200" />
      <div className="h-[2px] w-9/12 bg-neutral-200" />
    </div>
  );
}

export function DesignPanel() {
  const theme = useCVStore((state) => state.data.theme);
  const setData = useCVStore((state) => state.setData);

  const updateTheme = (patch: Partial<ThemeSettings>) =>
    setData((previous) => ({
      ...previous,
      theme: { ...previous.theme, ...patch },
    }));

  const toggleSection = (key: SectionKey, value: boolean) =>
    setData((previous) => ({
      ...previous,
      theme: {
        ...previous.theme,
        visibleSections: {
          ...previous.theme.visibleSections,
          [key]: value,
        },
      },
    }));

  return (
    <div className="space-y-5 p-3">
      <section>
        <PanelHeading
          icon={<LayoutTemplate />}
          title="Template"
          hint={TEMPLATE_META[theme.template].short}
        />
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATE_ORDER.map((id) => {
            const active = theme.template === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => updateTheme({ template: id })}
                aria-pressed={active}
                className={cn(
                  "group rounded-md border p-1.5 text-left transition-colors hover:border-foreground/30",
                  active
                    ? "border-foreground/50 bg-accent/60"
                    : "border-border",
                )}
              >
                <TemplateThumb id={id} />
                <div className="mt-1.5 flex items-center gap-1 px-0.5">
                  <span className="truncate text-[10px] font-medium">
                    {TEMPLATE_META[id].name}
                  </span>
                  {active ? (
                    <Check className="ml-auto h-3 w-3 shrink-0 text-foreground" />
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
          {TEMPLATE_META[theme.template].description}
        </p>
      </section>

      <Separator />

      <section>
        <PanelHeading icon={<Palette />} title="Accent colour" />
        <div className="grid grid-cols-4 gap-1.5">
          {ACCENT_IDS.map((id) => {
            const accent = ACCENTS[id];
            const active = theme.accent === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => updateTheme({ accent: id })}
                aria-pressed={active}
                className="flex flex-col items-center gap-1 rounded-md border border-transparent p-1 hover:bg-accent"
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-shadow",
                    active && "ring-2 ring-foreground/60",
                  )}
                  style={{ backgroundColor: accent.hex }}
                >
                  {active ? (
                    <Check className="h-3 w-3 text-white drop-shadow" />
                  ) : null}
                </span>
                <span className="text-[9px] text-muted-foreground">
                  {accent.label.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <Separator />

      <section>
        <PanelHeading icon={<Type />} title="Typography" />
        <div className="space-y-2.5">
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted-foreground">
              Font pairing
            </span>
            <Select
              value={theme.fontPairing}
              onValueChange={(value) =>
                updateTheme({ fontPairing: value as FontPairing })
              }
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONT_PAIRING_IDS.map((id) => (
                  <SelectItem key={id} value={id}>
                    <span>{FONT_PAIRINGS[id].label}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-muted-foreground">
              Font size scale
            </span>
            <div className="grid grid-cols-3 gap-1">
              {FONT_SCALES.map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() =>
                    updateTheme({ fontScale: scale as FontScale })
                  }
                  aria-pressed={theme.fontScale === scale}
                  className={cn(
                    "rounded-md border py-1.5 text-center transition-colors",
                    theme.fontScale === scale
                      ? "border-foreground/40 bg-accent"
                      : "border-border hover:bg-accent/60",
                  )}
                >
                  <span
                    className={cn(
                      "block font-medium leading-none",
                      scale === "sm" && "text-[10px]",
                      scale === "md" && "text-xs",
                      scale === "lg" && "text-sm",
                    )}
                  >
                    Aa
                  </span>
                  <span className="mt-1 block text-[9px] text-muted-foreground">
                    {FONT_SCALE_LABELS[scale]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <PanelHeading
          icon={<Eye />}
          title="Section visibility"
          hint="Preview & export"
        />
        <div className="space-y-0.5">
          {SECTION_KEYS.map((key) => (
            <label
              key={key}
              htmlFor={`section-${key}`}
              className="flex cursor-pointer items-center justify-between rounded-md px-1 py-1.5 text-xs hover:bg-accent/60"
            >
              {SECTION_LABELS[key]}
              <Switch
                id={`section-${key}`}
                checked={theme.visibleSections[key]}
                onCheckedChange={(value) => toggleSection(key, value)}
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
