import { dateRange, skillLevelLabel } from "@/lib/cv-format";
import { hrefFor } from "@/lib/url";
import type { TemplateProps } from "@/types/cv";
import type { ReactNode } from "react";

import {
  contactEntries,
  CVBlock,
  CVBullets,
  LevelDots,
  RichText,
} from "./shared";

function SectionTitle({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  return (
    <h2 className="cv-mono-font mb-[0.6em] flex items-center gap-[0.6em] border-b border-dashed border-[#d4d4d8] pb-[0.35em] text-[0.66em] uppercase tracking-[0.16em] text-[#52525b]">
      <span className="cv-accent-text font-semibold">
        {String(index).padStart(2, "0")}
      </span>
      <span className="opacity-50">{"//"}</span>
      <span className="font-semibold text-[#27272a]">{children}</span>
      <span className="cv-accent-text ml-auto">_</span>
    </h2>
  );
}

function slugifyName(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "your-name"
  );
}

export function TechMinimalistTemplate({ data, theme }: TemplateProps) {
  const {
    personal,
    experience,
    projects,
    skillGroups,
    education,
    certifications,
    languages,
    customSections,
  } = data;
  const visible = theme.visibleSections;
  const contacts = contactEntries(personal);

  return (
    <div className="px-[12mm] py-[11mm] text-[#27272a]">
      <header data-pagination-block className="cv-block mb-[1.25em]">
        <div className="cv-mono-font mb-[0.55em] flex items-center gap-[0.5em] text-[0.68em] text-[#71717a]">
          <span className="cv-accent-bg inline-block h-[5px] w-[5px] rounded-full" />
          <span>~/</span>
          <span>{slugifyName(personal.fullName)}</span>
          <span className="ml-auto inline-flex items-center gap-1">
            <span className="cv-accent-text">●</span>
            <span>open to work</span>
          </span>
        </div>
        <h1 className="cv-heading-font text-[2.35em] font-bold leading-[1.02] tracking-[-0.04em] text-[#111113]">
          {personal.fullName.trim() || "Your Name"}
        </h1>
        {personal.headline.trim() ? (
          <p className="cv-mono-font mt-[0.4em] text-[0.78em] leading-snug text-[#52525b]">
            <span className="cv-accent-text">&gt;</span> {personal.headline}
          </p>
        ) : null}
        {contacts.length > 0 ? (
          <div className="cv-mono-font mt-[0.65em] flex flex-wrap items-center gap-x-[0.65em] gap-y-[0.2em] text-[0.68em] text-[#52525b]">
            {contacts.map((entry, index) => (
              <span key={entry.key} className="inline-flex items-center gap-[0.65em]">
                {index > 0 ? <span className="opacity-30">|</span> : null}
                {entry.href ? (
                  <a
                    href={entry.href}
                    target={entry.href.startsWith("http") ? "_blank" : undefined}
                    rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
                    className="hover:text-[#18181b] hover:underline"
                  >
                    {entry.label}
                  </a>
                ) : (
                  <span>{entry.label}</span>
                )}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      {visible.summary && personal.summary.trim() ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={1}>Summary</SectionTitle>
          <p className="text-[0.84em] leading-[1.55] text-[#3f3f46]">
            <RichText text={personal.summary} />
          </p>
        </CVBlock>
      ) : null}

      {visible.experience && experience.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={2}>Experience</SectionTitle>
          <div className="space-y-[0.8em]">
            {experience.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="text-[0.9em] font-semibold leading-snug text-[#18181b]">
                    {item.role.trim() || "Role"}
                    {item.company.trim() ? (
                      <span className="cv-accent-text font-normal">
                        {" "}
                        @ {item.company}
                      </span>
                    ) : null}
                  </h3>
                  <span className="cv-mono-font shrink-0 text-[0.66em] text-[#71717a]">
                    [{dateRange(item)}]
                  </span>
                </div>
                {item.location.trim() ? (
                  <div className="cv-mono-font mt-[0.05em] text-[0.64em] uppercase tracking-[0.08em] text-[#a1a1aa]">
                    {item.location}
                  </div>
                ) : null}
                <CVBullets
                  bullets={item.bullets}
                  marker="›"
                  className="text-[0.8em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="cv-accent-text font-semibold"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.projects && projects.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={3}>Projects</SectionTitle>
          <div className="space-y-[0.75em]">
            {projects.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="text-[0.88em] font-semibold text-[#18181b]">
                    {item.name.trim() || "Project"}
                    {item.role.trim() ? (
                      <span className="font-normal text-[#71717a]">
                        {" "}
                        / {item.role}
                      </span>
                    ) : null}
                  </h3>
                  <span className="cv-mono-font flex gap-[0.8em] text-[0.64em]">
                    {item.url.trim() ? (
                      <a
                        href={hrefFor(item.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        [live]
                      </a>
                    ) : null}
                    {item.repoUrl.trim() ? (
                      <a
                        href={hrefFor(item.repoUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        [repo]
                      </a>
                    ) : null}
                  </span>
                </div>
                {item.techStack.length > 0 ? (
                  <div className="mt-[0.25em] flex flex-wrap gap-[0.3em]">
                    {item.techStack.map((tech, index) => (
                      <span
                        key={`${tech}-${index}`}
                        className="cv-mono-font rounded-[2px] border border-[#e4e4e7] bg-[#fafafa] px-[0.4em] py-[0.02em] text-[0.62em] text-[#52525b]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
                <CVBullets
                  bullets={item.bullets}
                  marker="›"
                  className="text-[0.8em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="cv-accent-text font-semibold"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.skills && skillGroups.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={4}>Stack</SectionTitle>
          <div className="space-y-[0.5em]">
            {skillGroups.map((group) => (
              <div key={group.id} className="cv-block">
                <div className="cv-mono-font mb-[0.18em] text-[0.62em] uppercase tracking-[0.1em] text-[#a1a1aa]">
                  {group.category || "skills"}
                </div>
                <div className="flex flex-wrap gap-[0.3em]">
                  {group.skills.map((skill) => {
                    const levelLabel = skillLevelLabel(skill.level);
                    return (
                      <span
                        key={skill.id}
                        title={
                          levelLabel ? `${skill.name} · ${levelLabel}` : skill.name
                        }
                        className="cv-mono-font inline-flex items-center gap-[0.35em] rounded-[2px] border border-[#e4e4e7] bg-white px-[0.45em] py-[0.1em] text-[0.66em] text-[#3f3f46]"
                      >
                        <span>{skill.name}</span>
                        <LevelDots
                          level={skill.level}
                          className="cv-accent-text shrink-0"
                        />
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.education && education.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={5}>Education</SectionTitle>
          <div className="space-y-[0.45em]">
            {education.map((item) => (
              <div
                key={item.id}
                className="cv-block flex flex-wrap items-baseline justify-between gap-x-[1em]"
              >
                <div>
                  <h3 className="text-[0.84em] font-semibold text-[#18181b]">
                    {[item.degree, item.field].filter(Boolean).join(", ") ||
                      item.institution}
                  </h3>
                  <p className="cv-mono-font text-[0.65em] text-[#71717a]">
                    {[item.institution, item.location]
                      .filter(Boolean)
                      .join(" · ")}
                    {item.gpa ? ` · gpa ${item.gpa}` : ""}
                    {item.honors ? ` · ${item.honors}` : ""}
                  </p>
                </div>
                <span className="cv-mono-font text-[0.66em] text-[#71717a]">
                  [{item.graduationYear}]
                </span>
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.certifications && certifications.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={6}>Certifications</SectionTitle>
          <div className="grid grid-cols-2 gap-x-[1em] gap-y-[0.25em]">
            {certifications.map((item) => (
              <div key={item.id} className="cv-mono-font text-[0.68em] text-[#3f3f46]">
                <span className="cv-accent-text">✓</span> {item.name}
                <span className="text-[#a1a1aa]">
                  {[item.issuer, item.year].filter(Boolean).length
                    ? ` · ${[item.issuer, item.year].filter(Boolean).join(" ")}`
                    : ""}
                </span>
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.languages && languages.length > 0 ? (
        <CVBlock className="mb-[1.1em]">
          <SectionTitle index={7}>Languages</SectionTitle>
          <div className="cv-mono-font flex flex-wrap gap-x-[1.2em] gap-y-[0.2em] text-[0.68em] text-[#3f3f46]">
            {languages.map((item) => (
              <span key={item.id}>
                <span className="font-semibold">{item.name}</span>
                {item.proficiency ? `: ${item.proficiency}` : ""}
                {item.credential ? (
                  <span className="text-[#a1a1aa]"> [{item.credential}]</span>
                ) : null}
              </span>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.custom
        ? customSections.map((section, sectionIndex) => (
            <CVBlock key={section.id} className="mb-[1.1em]">
              <SectionTitle index={8 + sectionIndex}>
                {section.title || "Section"}
              </SectionTitle>
              <div className="space-y-[0.55em]">
                {section.entries.map((entry) => (
                  <div key={entry.id} className="cv-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                      <h3 className="text-[0.84em] font-semibold text-[#18181b]">
                        {entry.title}
                      </h3>
                      <span className="cv-mono-font text-[0.64em] text-[#71717a]">
                        {entry.date}
                      </span>
                    </div>
                    {entry.subtitle.trim() ? (
                      <p className="cv-mono-font text-[0.64em] text-[#a1a1aa]">
                        {entry.subtitle}
                      </p>
                    ) : null}
                    {entry.description.trim() ? (
                      <p className="mt-[0.1em] text-[0.78em] leading-[1.5] text-[#3f3f46]">
                        <RichText text={entry.description} />
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </CVBlock>
          ))
        : null}
    </div>
  );
}
