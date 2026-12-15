"use client";

import {
  BriefcaseBusiness,
  FileText,
  FolderKanban,
  GraduationCap,
  Layers,
  Palette,
  Radar,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCVStore } from "@/store/cv-store";

import { CustomSectionsForm } from "./custom-sections-form";
import { DesignPanel } from "./design-panel";
import { EducationForm } from "./education-form";
import { ExperienceForm } from "./experience-form";
import { PersonalInfoForm } from "./personal-info-form";
import { ProjectsForm } from "./projects-form";
import { EditorSection } from "./section-shell";
import { SkillsForm } from "./skills-form";

export function EditorPanel() {
  const experienceCount = useCVStore((state) => state.data.experience.length);
  const projectCount = useCVStore((state) => state.data.projects.length);
  const skillGroupCount = useCVStore(
    (state) => state.data.skillGroups.length,
  );
  const credentialCount = useCVStore(
    (state) =>
      state.data.education.length +
      state.data.certifications.length +
      state.data.languages.length,
  );
  const customCount = useCVStore(
    (state) => state.data.customSections.length,
  );
  const isEmpty = useCVStore((state) => {
    const {
      personal,
      experience,
      projects,
      skillGroups,
      education,
      certifications,
      languages,
      customSections,
    } = state.data;
    return (
      !personal.fullName.trim() &&
      !personal.summary.trim() &&
      experience.length === 0 &&
      projects.length === 0 &&
      skillGroups.length === 0 &&
      education.length === 0 &&
      certifications.length === 0 &&
      languages.length === 0 &&
      customSections.length === 0
    );
  });
  const loadSample = useCVStore((state) => state.loadSample);

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      <Tabs
        defaultValue="content"
        className="flex h-full min-h-0 flex-col"
      >
        <div className="flex items-center gap-2 border-b px-3 py-2">
          <TabsList className="h-8">
            <TabsTrigger
              value="content"
              className="h-6 gap-1.5 px-2.5 text-xs"
            >
              <FileText className="h-3 w-3" />
              Content
            </TabsTrigger>
            <TabsTrigger value="design" className="h-6 gap-1.5 px-2.5 text-xs">
              <Palette className="h-3 w-3" />
              Design
            </TabsTrigger>
          </TabsList>
          <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70 sm:inline">
            local-first · autosaved
          </span>
        </div>

        <TabsContent value="content" className="mt-0 min-h-0 flex-1">
          <ScrollArea className="h-full">
            {isEmpty ? (
              <div className="m-3 mb-0 rounded-lg border bg-muted/30 p-3">
                <p className="text-xs font-medium">
                  Start from scratch or a sample
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                  Load a senior engineer CV to explore every template and
                  export format, then edit it into your own.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-2 h-7 text-[11px]"
                  onClick={loadSample}
                >
                  <Sparkles className="h-3 w-3" />
                  Load sample senior engineer CV
                </Button>
              </div>
            ) : null}
            <Accordion
              type="multiple"
              defaultValue={["personal", "experience"]}
              className="px-3 pb-10"
            >
              <EditorSection
                value="personal"
                title="Personal info"
                icon={<UserRound />}
              >
                <PersonalInfoForm />
              </EditorSection>
              <EditorSection
                value="experience"
                title="Work experience"
                icon={<BriefcaseBusiness />}
                count={experienceCount}
              >
                <ExperienceForm />
              </EditorSection>
              <EditorSection
                value="projects"
                title="Projects"
                icon={<FolderKanban />}
                count={projectCount}
              >
                <ProjectsForm />
              </EditorSection>
              <EditorSection
                value="skills"
                title="Skills matrix"
                icon={<Radar />}
                count={skillGroupCount}
              >
                <SkillsForm />
              </EditorSection>
              <EditorSection
                value="education"
                title="Education & credentials"
                icon={<GraduationCap />}
                count={credentialCount}
              >
                <EducationForm />
              </EditorSection>
              <EditorSection
                value="custom"
                title="Custom sections"
                icon={<Layers />}
                count={customCount}
              >
                <CustomSectionsForm />
              </EditorSection>
            </Accordion>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="design" className="mt-0 min-h-0 flex-1">
          <ScrollArea className="h-full">
            <DesignPanel />
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
