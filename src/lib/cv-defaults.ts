import { createId } from "@/lib/cv-utils";
import type {
  Bullet,
  CertificationItem,
  CustomSection,
  CVData,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  SkillGroup,
  ThemeSettings,
} from "@/types/cv";

export const defaultTheme: ThemeSettings = {
  template: "modern-executive",
  accent: "slate",
  fontPairing: "inter",
  fontScale: "md",
  visibleSections: {
    summary: true,
    experience: true,
    projects: true,
    skills: true,
    education: true,
    certifications: true,
    languages: true,
    custom: true,
  },
};

export function createEmptyCV(): CVData {
  return {
    personal: {
      fullName: "",
      headline: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      github: "",
      linkedin: "",
      summary: "",
    },
    experience: [],
    projects: [],
    skillGroups: [],
    education: [],
    certifications: [],
    languages: [],
    customSections: [],
    theme: defaultTheme,
  };
}

export function createBullet(text = ""): Bullet {
  return { id: createId("bul"), text };
}

export function createExperience(): ExperienceItem {
  return {
    id: createId("exp"),
    company: "",
    role: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    bullets: [createBullet()],
  };
}

export function createProject(): ProjectItem {
  return {
    id: createId("prj"),
    name: "",
    role: "",
    techStack: [],
    url: "",
    repoUrl: "",
    bullets: [createBullet()],
  };
}

export function createSkillGroup(category = ""): SkillGroup {
  return {
    id: createId("skg"),
    category,
    skills: [],
  };
}

export function createEducation(): EducationItem {
  return {
    id: createId("edu"),
    institution: "",
    degree: "",
    field: "",
    location: "",
    graduationYear: "",
    gpa: "",
    honors: "",
  };
}

export function createCertification(): CertificationItem {
  return {
    id: createId("cer"),
    name: "",
    issuer: "",
    year: "",
  };
}

export function createLanguage(): LanguageItem {
  return {
    id: createId("lan"),
    name: "",
    proficiency: "",
    credential: "",
  };
}

export function createCustomSection(title = "New Section"): CustomSection {
  return {
    id: createId("cus"),
    title,
    entries: [
      {
        id: createId("cue"),
        title: "",
        subtitle: "",
        date: "",
        description: "",
      },
    ],
  };
}
