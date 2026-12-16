import { dateRange } from "@/lib/cv-format";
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

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-[0.55em] flex items-center gap-[0.5em] border-b border-[#a1a1aa] pb-[0.22em] font-serif text-[0.8em] font-semibold uppercase tracking-[0.2em] text-[#27272a]">
      <span className="cv-accent-bg inline-block h-[5px] w-[5px]" />
      {children}
    </h2>
  );
}

export function ClassicAcademicTemplate({ data, theme }: TemplateProps) {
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
    <div className="px-[13mm] py-[12mm] text-[#27272a]">
      <header data-pagination-block className="cv-block mb-[1.3em] text-center">
        <h1 className="font-serif text-[2.5em] font-normal leading-[1.03] tracking-[0.01em] text-[#111113]">
          {personal.fullName.trim() || "Your Name"}
        </h1>
        {personal.headline.trim() ? (
          <p className="mt-[0.35em] text-[0.76em] uppercase tracking-[0.18em] text-[#52525b]">
            {personal.headline}
          </p>
        ) : null}
        {contacts.length > 0 ? (
          <div className="mt-[0.6em] flex flex-wrap items-center justify-center gap-x-[0.55em] gap-y-[0.15em] text-[0.72em] text-[#3f3f46]">
            {contacts.map((entry, index) => (
              <span key={entry.key} className="inline-flex items-center gap-[0.55em]">
                {index > 0 ? <span className="text-[#a1a1aa]">•</span> : null}
                {entry.href ? (
                  <a
                    href={entry.href}
                    target={entry.href.startsWith("http") ? "_blank" : undefined}
                    rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
                    className="hover:underline"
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
        <div className="mt-[0.85em] border-t-2 border-[#27272a] pt-[2px]">
          <div className="border-t border-[#27272a]" />
        </div>
      </header>

      {visible.summary && personal.summary.trim() ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Profile</SectionTitle>
          <p className="text-justify text-[0.84em] leading-[1.55] text-[#3f3f46]">
            <RichText text={personal.summary} />
          </p>
        </CVBlock>
      ) : null}

      {visible.experience && experience.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Professional Experience</SectionTitle>
          <div className="space-y-[0.8em]">
            {experience.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="font-serif text-[0.94em] font-semibold text-[#18181b]">
                    {item.role.trim() || "Role"}
                  </h3>
                  <span className="text-[0.7em] uppercase tracking-[0.08em] text-[#52525b]">
                    {dateRange(item)}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em] text-[0.8em] italic text-[#3f3f46]">
                  <span>{item.company}</span>
                  <span className="text-[0.9em] not-italic text-[#71717a]">
                    {item.location}
                  </span>
                </div>
                <CVBullets
                  bullets={item.bullets}
                  marker="–"
                  className="text-[0.83em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="text-[#71717a]"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.projects && projects.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Selected Projects</SectionTitle>
          <div className="space-y-[0.65em]">
            {projects.map((item) => (
              <article key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="font-serif text-[0.9em] font-semibold text-[#18181b]">
                    {item.name.trim() || "Project"}
                    {item.role.trim() ? (
                      <span className="font-normal italic text-[#52525b]">
                        {" "}
                        — {item.role}
                      </span>
                    ) : null}
                  </h3>
                  <span className="flex gap-[0.7em] text-[0.7em]">
                    {item.url.trim() ? (
                      <a
                        href={hrefFor(item.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        Live
                      </a>
                    ) : null}
                    {item.repoUrl.trim() ? (
                      <a
                        href={hrefFor(item.repoUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="cv-accent-text hover:underline"
                      >
                        Repository
                      </a>
                    ) : null}
                  </span>
                </div>
                {item.techStack.length > 0 ? (
                  <p className="text-[0.76em] italic text-[#71717a]">
                    {item.techStack.join(" · ")}
                  </p>
                ) : null}
                <CVBullets
                  bullets={item.bullets}
                  marker="–"
                  className="text-[0.83em] leading-[1.5] text-[#3f3f46]"
                  markerClassName="text-[#71717a]"
                />
              </article>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.education && education.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Education</SectionTitle>
          <div className="space-y-[0.5em]">
            {education.map((item) => (
              <div key={item.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                  <h3 className="font-serif text-[0.9em] font-semibold text-[#18181b]">
                    {item.institution}
                  </h3>
                  <span className="text-[0.7em] uppercase tracking-[0.08em] text-[#52525b]">
                    {item.graduationYear}
                  </span>
                </div>
                <p className="text-[0.8em] italic text-[#3f3f46]">
                  {[item.degree, item.field].filter(Boolean).join(", ")}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                {item.gpa || item.honors ? (
                  <p className="text-[0.76em] text-[#71717a]">
                    {[item.gpa ? `GPA ${item.gpa}` : "", item.honors]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </CVBlock>
      ) : null}

      {visible.skills && skillGroups.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Skills & Competencies</SectionTitle>
          <div className="space-y-[0.55em]">
            {skillGroups.map((group) => (
              <div key={group.id} className="cv-block">
                <h3 className="mb-[0.22em] font-serif text-[0.78em] font-semibold uppercase leading-snug tracking-[0.08em] text-[#3f3f46]">
                  {group.category || "Skills"}
                </h3>
                <div className="flex flex-wrap gap-[0.3em]">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center gap-[0.35em] rounded-[2px] border border-[#d4d4d8] bg-white px-[0.5em] py-[0.1em] text-[0.78em] text-[#3f3f46]"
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

      {visible.certifications && certifications.length > 0 ? (
        <CVBlock className="mb-[1.15em]">
          <SectionTitle>Certifications</SectionTitle>
          <ul className="grid grid-cols-2 gap-x-[1.2em] gap-y-[0.25em] text-[0.8em] text-[#3f3f46]">
            {certifications.map((item) => (
              <li key={item.id}>
                <span className="font-medium">{item.name}</span>
                {item.issuer || item.year ? (
                  <span className="text-[#71717a]">
                    , {[item.issuer, item.year].filter(Boolean).join(" ")}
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
          <p className="text-[0.8em] text-[#3f3f46]">
            {languages
              .map((item) =>
                [
                  item.name,
                  item.proficiency,
                  item.credential ? `(${item.credential})` : "",
                ]
                  .filter(Boolean)
                  .join(" — "),
              )
              .join("  ·  ")}
          </p>
        </CVBlock>
      ) : null}

      {visible.custom
        ? customSections.map((section) => (
            <CVBlock key={section.id} className="mb-[1.15em]">
              <SectionTitle>{section.title || "Section"}</SectionTitle>
              <div className="space-y-[0.55em]">
                {section.entries.map((entry) => (
                  <div key={entry.id} className="cv-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[1em]">
                      <h3 className="font-serif text-[0.87em] font-semibold text-[#18181b]">
                        {entry.title}
                      </h3>
                      <span className="text-[0.7em] uppercase tracking-[0.06em] text-[#52525b]">
                        {entry.date}
                      </span>
                    </div>
                    {entry.subtitle.trim() ? (
                      <p className="text-[0.78em] italic text-[#52525b]">
                        {entry.subtitle}
                      </p>
                    ) : null}
                    {entry.description.trim() ? (
                      <p className="text-[0.8em] leading-[1.5] text-[#3f3f46]">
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
