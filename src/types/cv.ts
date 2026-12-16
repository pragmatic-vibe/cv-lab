import { z } from "zod";

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

export const SCHEMA_VERSION = 1 as const;

const id = z.string().min(1);
const text = z.string();
const optionalEmail = z.string().trim().max(200);
const optionalUrl = z.string().trim().max(400);

export const bulletSchema = z.object({
  id,
  text,
});

/* ------------------------------------------------------------------ */
/* Personal                                                            */
/* ------------------------------------------------------------------ */

export const personalInfoSchema = z.object({
  fullName: z.string().max(120),
  headline: z.string().max(160),
  email: optionalEmail,
  phone: z.string().max(60),
  location: z.string().max(120),
  website: optionalUrl,
  github: optionalUrl,
  linkedin: optionalUrl,
  summary: z.string().max(4000),
});

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experienceItemSchema = z.object({
  id,
  company: z.string().max(160),
  role: z.string().max(160),
  location: z.string().max(120),
  startDate: z.string().max(40),
  endDate: z.string().max(40),
  current: z.boolean(),
  bullets: z.array(bulletSchema),
});

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projectItemSchema = z.object({
  id,
  name: z.string().max(160),
  role: z.string().max(160),
  techStack: z.array(z.string().max(60)),
  url: optionalUrl,
  repoUrl: optionalUrl,
  bullets: z.array(bulletSchema),
});

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillSchema = z.object({
  id,
  name: z.string().max(80),
  level: z.number().int().min(1).max(5).optional(),
});

export const skillGroupSchema = z.object({
  id,
  category: z.string().max(80),
  skills: z.array(skillSchema),
});

/* ------------------------------------------------------------------ */
/* Education / credentials                                             */
/* ------------------------------------------------------------------ */

export const educationItemSchema = z.object({
  id,
  institution: z.string().max(180),
  degree: z.string().max(160),
  field: z.string().max(160),
  location: z.string().max(120),
  graduationYear: z.string().max(20),
  gpa: z.string().max(40),
  honors: z.string().max(240),
});

export const certificationItemSchema = z.object({
  id,
  name: z.string().max(180),
  issuer: z.string().max(160),
  year: z.string().max(20),
});

export const languageItemSchema = z.object({
  id,
  name: z.string().max(80),
  proficiency: z.string().max(80),
  credential: z.string().max(120),
});

/* ------------------------------------------------------------------ */
/* Custom sections                                                     */
/* ------------------------------------------------------------------ */

export const customEntrySchema = z.object({
  id,
  title: z.string().max(180),
  subtitle: z.string().max(180),
  date: z.string().max(60),
  description: z.string().max(4000),
});

export const customSectionSchema = z.object({
  id,
  title: z.string().max(100),
  entries: z.array(customEntrySchema),
});

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

export const TEMPLATE_IDS = [
  "modern-executive",
  "tech-minimalist",
  "two-column",
  "classic-academic",
] as const;

export const ACCENT_IDS = ["slate", "navy", "emerald", "charcoal"] as const;
export const FONT_PAIRINGS = ["inter", "jakarta", "tech"] as const;
export const FONT_SCALES = ["sm", "md", "lg"] as const;

export const SECTION_KEYS = [
  "summary",
  "experience",
  "projects",
  "skills",
  "education",
  "certifications",
  "languages",
  "custom",
] as const;

export const templateIdSchema = z.enum(TEMPLATE_IDS);
export const accentIdSchema = z.enum(ACCENT_IDS);
export const fontPairingSchema = z.enum(FONT_PAIRINGS);
export const fontScaleSchema = z.enum(FONT_SCALES);
export const sectionKeySchema = z.enum(SECTION_KEYS);

export const themeSettingsSchema = z.object({
  template: templateIdSchema,
  accent: accentIdSchema,
  fontPairing: fontPairingSchema,
  fontScale: fontScaleSchema,
  visibleSections: z.object({
    summary: z.boolean(),
    experience: z.boolean(),
    projects: z.boolean(),
    skills: z.boolean(),
    education: z.boolean(),
    certifications: z.boolean(),
    languages: z.boolean(),
    custom: z.boolean(),
  }),
});

/* ------------------------------------------------------------------ */
/* Document                                                            */
/* ------------------------------------------------------------------ */

export const cvDataSchema = z.object({
  personal: personalInfoSchema,
  experience: z.array(experienceItemSchema),
  projects: z.array(projectItemSchema),
  skillGroups: z.array(skillGroupSchema),
  education: z.array(educationItemSchema),
  certifications: z.array(certificationItemSchema),
  languages: z.array(languageItemSchema),
  customSections: z.array(customSectionSchema),
  theme: themeSettingsSchema,
});

export const cvBackupEnvelopeSchema = z.object({
  app: z.literal("cv-creator").optional(),
  version: z.number().int().min(1),
  exportedAt: z.string().optional(),
  data: cvDataSchema,
});

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Bullet = z.infer<typeof bulletSchema>;
export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type ProjectItem = z.infer<typeof projectItemSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type CertificationItem = z.infer<typeof certificationItemSchema>;
export type LanguageItem = z.infer<typeof languageItemSchema>;
export type CustomEntry = z.infer<typeof customEntrySchema>;
export type CustomSection = z.infer<typeof customSectionSchema>;
export type ThemeSettings = z.infer<typeof themeSettingsSchema>;
export type CVData = z.infer<typeof cvDataSchema>;
export type CVBackupEnvelope = z.infer<typeof cvBackupEnvelopeSchema>;
export type TemplateId = z.infer<typeof templateIdSchema>;
export type AccentId = z.infer<typeof accentIdSchema>;
export type FontPairing = z.infer<typeof fontPairingSchema>;
export type FontScale = z.infer<typeof fontScaleSchema>;
export type SectionKey = z.infer<typeof sectionKeySchema>;

export type TemplateProps = {
  data: CVData;
  theme: ThemeSettings;
};
