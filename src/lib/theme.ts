import type {
  AccentId,
  FontPairing,
  FontScale,
  SectionKey,
  TemplateId,
} from "@/types/cv";

export const ACCENTS: Record<
  AccentId,
  { label: string; hex: string; soft: string }
> = {
  slate: { label: "Muted Slate", hex: "#475569", soft: "#eef1f5" },
  navy: { label: "Navy", hex: "#1e3a8a", soft: "#eef2fb" },
  emerald: { label: "Emerald", hex: "#047857", soft: "#ecf7f2" },
  charcoal: { label: "Charcoal", hex: "#27272a", soft: "#f2f2f3" },
};

export const FONT_PAIRINGS: Record<
  FontPairing,
  { label: string; sans: string; heading: string; mono: string }
> = {
  inter: {
    label: "Inter / Inter",
    sans: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    heading: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    mono: "var(--font-jetbrains), ui-monospace, monospace",
  },
  jakarta: {
    label: "Plus Jakarta Sans / Inter",
    sans: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    heading: "var(--font-jakarta), ui-sans-serif, system-ui, sans-serif",
    mono: "var(--font-jetbrains), ui-monospace, monospace",
  },
  tech: {
    label: "JetBrains Mono / Inter",
    sans: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    heading: "var(--font-jetbrains), ui-monospace, monospace",
    mono: "var(--font-jetbrains), ui-monospace, monospace",
  },
};

export const FONT_SCALE_PX: Record<FontScale, string> = {
  sm: "12.25px",
  md: "13.5px",
  lg: "15px",
};

export const FONT_SCALE_LABELS: Record<FontScale, string> = {
  sm: "Small",
  md: "Normal",
  lg: "Large",
};

export const TEMPLATE_META: Record<
  TemplateId,
  { name: string; short: string; description: string }
> = {
  "modern-executive": {
    name: "Modern Executive",
    short: "Executive",
    description:
      "Clean single-column, ATS-friendly hierarchy with subtle accent rules.",
  },
  "tech-minimalist": {
    name: "Tech Minimalist",
    short: "Tech",
    description:
      "Developer-grade density: mono metadata, stack pills and project highlights.",
  },
  "two-column": {
    name: "Two-Column Sidebar",
    short: "Sidebar",
    description:
      "30/70 split for international applications: skills, languages and certs in the rail.",
  },
  "classic-academic": {
    name: "Classic Academic",
    short: "Classic",
    description:
      "Formal serif-and-sans hybrid with ruled dividers for academic and corporate roles.",
  },
};

export const SECTION_LABELS: Record<SectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  skills: "Skills",
  education: "Education",
  certifications: "Certifications",
  languages: "Languages",
  custom: "Custom Sections",
};

export const TEMPLATE_ORDER: TemplateId[] = [
  "modern-executive",
  "tech-minimalist",
  "two-column",
  "classic-academic",
];

export const TEMPLATE_PAGE_PADDING_MM: Record<TemplateId, number> = {
  "modern-executive": 12,
  "tech-minimalist": 11,
  "two-column": 11,
  "classic-academic": 12,
};
