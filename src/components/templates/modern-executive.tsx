import { dateRange } from "@/lib/cv-format";
import { hrefFor } from "@/lib/url";
import type { TemplateProps } from "@/types/cv";
import type { ReactNode } from "react";

import {
  contactEntries,
  CVBlock,
  CVBullets,
  Dot,
  LevelDots,
  RichText,
  TechTags,
} from "./shared";

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="cv-heading-font mb-[0.6em] flex items-center gap-[0.6em] text-[0.76em] font-semibold uppercase tracking-[0.17em]">
      <span className="cv-accent-text">{children}</span>
      <span className="h-px flex-1 bg-[#e4e4e7]" />
    </h2>
  );
}

export function ModernExecutiveTemplate({ data, theme }: TemplateProps) {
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
    <div className="flex flex-col px-[12mm] py-[12mm] text-[#27272a]">
      <header data-pagination-block className="cv-block mb-[1.5em]">
        <h1 className="cv-heading-font text-[2.6em] font-semibold leading-[1.02] tracking-[-0.035em] text-[#111113]">
          {personal.fullName.trim() || "Your Name"}
        </h1>
        {personal.headline.trim() ? (
          <p className="mt-[0.35em] text-[1em] font-medium leading-snug text-[#52525b]">
            {personal.headline}
          </p>
        ) : null}
        {contacts.length > 0 ? (
          <div className="mt-[0.75em] flex flex-wrap items-center gap-x-[0.55em] gap-y-[0.25em] text-[0.8em] text-[#52525b]">
            {contacts.map((entry, index) => (
              <span key={entry.key} className="inline-flex items-center gap-[0.55em]">
                {index > 0 ? <Dot /> : null}
                {entry.href ? (
                  <a
                    href={entry.href}
                    target={entry.href.startsWith("http") ? "_blank" : undefined}
                    rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
                    className="hover:underline hover:underline-offset-2"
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
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Profile</SectionTitle>
          <p className="text-[0.88em] leading-[1.55] text-[#3f3f46]">
            <RichText text={personal.summary} />
          </p>
        </CVBlock>
      ) : null}

      {visible.experience && experience.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-[0.9em]">
            {experience.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex items-baseline justify-between gap-[1em]">
                  <h3 className="text-[0.96em] font-semibold leading-snug text-[#18181b]">
                    {item.role.trim() || "Role"}
                  </h3>
                  <span className="cv-mono-font shrink-0 text-[0.7em] uppercase tracking-[0.04em] text-[#71717a]">
                    {dateRange(item)}
                  </span>
                </div>
                <div className="mt-[0.12em] flex flex-wrap items-center gap-x-[0.45em] text-[0.82em] text-[#52525b]">
                  <span className="font-medium text-[#3f3f46]">
                    {item.company}
                  </span>
                  {item.location.trim() ? (
                    <>
                      <Dot />
                      <span>{item.location}</span>
                    </>
                  ) : null}
                </div>
                <CVBullets
                  bullets={item.bullets}
                  className="text-[0.86em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="cv-accent-text"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.projects && projects.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Projects</SectionTitle>
          <div className="space-y-[0.85em]">
            {projects.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="text-[0.94em] font-semibold text-[#18181b]">
                    {item.name.trim() || "Project"}
                    {item.role.trim() ? (
                      <span className="font-normal text-[#71717a]">
                        {" "}
                        · {item.role}
                      </span>
                    ) : null}
                  </h3>
                  <span className="flex gap-[0.7em] text-[0.76em]">
                    {item.url.trim() ? (
                      <a
                        href={hrefFor(item.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        Live ↗
                      </a>
                    ) : null}
                    {item.repoUrl.trim() ? (
                      <a
                        href={hrefFor(item.repoUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        Repo ↗
                      </a>
                    ) : null}
                  </span>
                </div>
                <TechTags
                  items={item.techStack}
                  className="mt-[0.3em]"
                  tagClassName="border-[#e4e4e7] bg-[#fafafa] text-[#52525b]"
                />
                <CVBullets
                  bullets={item.bullets}
                  className="text-[0.86em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="cv-accent-text"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.skills && skillGroups.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Skills</SectionTitle>
          <div className="space-y-[0.65em]">
            {skillGroups.map((group) => (
              <div key={group.id} className="cv-block">
                <h3 className="mb-[0.25em] text-[0.88em] font-semibold leading-snug text-[#27272a]">
                  {group.category || "Skills"}
                </h3>
                <div className="flex flex-wrap gap-[0.3em]">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center gap-[0.4em] rounded-[2px] border border-[#e4e4e7] bg-[#fafafa] px-[0.5em] py-[0.12em] text-[0.82em] text-[#3f3f46]"
                    >
                      <span>{skill.name}</span>
                      <LevelDots
                        level={skill.level}
                        className="cv-accent-text shrink-0"
                      />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.education && education.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Education</SectionTitle>
          <div className="space-y-[0.55em]">
            {education.map((item) => (
              <div key={item.id} className="cv-block">
                <div className="flex items-baseline justify-between gap-[1em]">
                  <h3 className="text-[0.9em] font-semibold text-[#18181b]">
                    {[item.degree, item.field].filter(Boolean).join(", ") ||
                      item.institution}
                  </h3>
                  <span className="cv-mono-font shrink-0 text-[0.72em] text-[#71717a]">
                    {item.graduationYear}
                  </span>
                </div>
                <p className="text-[0.82em] text-[#52525b]">
                  {[item.institution, item.location, item.gpa]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {item.honors.trim() ? (
                  <p className="text-[0.8em] italic text-[#71717a]">
                    {item.honors}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.certifications && certifications.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Certifications</SectionTitle>
          <ul className="grid grid-cols-2 gap-x-[1em] gap-y-[0.3em] text-[0.82em] text-[#3f3f46]">
            {certifications.map((item) => (
              <li key={item.id}>
                <span className="font-medium">{item.name}</span>
                {item.issuer || item.year ? (
                  <span className="text-[#71717a]">
                    {" "}
                    — {[item.issuer, item.year].filter(Boolean).join(", ")}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </CVBlock>
      ) : null}

      {visible.languages && languages.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Languages</SectionTitle>
          <div className="flex flex-wrap gap-x-[1.2em] gap-y-[0.25em] text-[0.82em] text-[#3f3f46]">
            {languages.map((item) => (
              <span key={item.id}>
                <span className="font-medium">{item.name}</span>
                {item.proficiency ? ` — ${item.proficiency}` : ""}
                {item.credential ? (
                  <span className="text-[#71717a]"> ({item.credential})</span>
                ) : null}
              </span>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.custom
        ? customSections.map((section) => (
            <CVBlock key={section.id} className="mb-[1.15em]">
              <SectionTitle>{section.title || "Section"}</SectionTitle>
              <div className="space-y-[0.65em]">
                {section.entries.map((entry) => (
                  <div key={entry.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-[1em]">
                      <h3 className="text-[0.9em] font-semibold text-[#18181b]">
                        {entry.title}
                      </h3>
                      <span className="cv-mono-font shrink-0 text-[0.7em] text-[#71717a]">
                        {entry.date}
                      </span>
                    </div>
                    {entry.subtitle.trim() ? (
                      <p className="text-[0.8em] text-[#52525b]">
                        {entry.subtitle}
                      </p>
                    ) : null}
                    {entry.description.trim() ? (
                      <p className="mt-[0.15em] text-[0.82em] leading-[1.5] text-[#3f3f46]">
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
