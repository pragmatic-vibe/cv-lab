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
  TechTags,
} from "./shared";

function SidebarTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="cv-heading-font mb-[0.55em] border-b border-[#d4d4d8] pb-[0.3em] text-[0.62em] font-bold uppercase tracking-[0.16em] text-[#3f3f46]">
      {children}
    </h2>
  );
}

function MainTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="cv-heading-font mb-[0.6em] flex items-center gap-[0.55em] text-[0.72em] font-bold uppercase tracking-[0.18em]">
      <span className="cv-accent-text">{children}</span>
      <span className="h-px flex-1 bg-[#e4e4e7]" />
    </h2>
  );
}

export function TwoColumnTemplate({ data, theme }: TemplateProps) {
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
    <div className="px-[10mm] py-[11mm] text-[#27272a]">
      <div className="grid min-h-[calc(297mm-22mm)] grid-cols-[30%_1fr] gap-[1.3em]">
        <aside className="cv-accent-soft-bg flex flex-col gap-[1.1em] rounded-[2px] p-[0.95em]">
          <div data-pagination-block className="cv-block">
            <h1 className="cv-heading-font text-[1.75em] font-bold leading-[1.05] tracking-[-0.03em] text-[#111113]">
              {personal.fullName.trim() || "Your Name"}
            </h1>
            {personal.headline.trim() ? (
              <p className="cv-accent-text mt-[0.35em] text-[0.72em] font-semibold leading-[1.35]">
                {personal.headline}
              </p>
            ) : null}
          </div>

          {contacts.length > 0 ? (
            <div data-pagination-block className="cv-block">
              <SidebarTitle>Contact</SidebarTitle>
              <ul className="space-y-[0.32em] text-[0.68em] leading-[1.35] text-[#3f3f46]">
                {contacts.map((entry) => (
                  <li key={entry.key} className="break-words">
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target={
                          entry.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          entry.href.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className="hover:underline"
                      >
                        {entry.label}
                      </a>
                    ) : (
                      entry.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {visible.skills && skillGroups.length > 0 ? (
            <div data-pagination-block className="cv-block">
              <SidebarTitle>Skills</SidebarTitle>
              <div className="space-y-[0.55em]">
                {skillGroups.map((group) => (
                  <div key={group.id}>
                    <div className="mb-[0.18em] text-[0.6em] font-bold uppercase tracking-[0.08em] text-[#71717a]">
                      {group.category || "Skills"}
                    </div>
                    <ul className="space-y-[0.14em] text-[0.68em] text-[#3f3f46]">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-center justify-between gap-[0.3em]"
                        >
                          <span className="min-w-0 truncate">{skill.name}</span>
                          <LevelDots
                            level={skill.level}
                            className="cv-accent-text shrink-0"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {visible.languages && languages.length > 0 ? (
            <div data-pagination-block className="cv-block">
              <SidebarTitle>Languages</SidebarTitle>
              <ul className="space-y-[0.3em] text-[0.68em] text-[#3f3f46]">
                {languages.map((item) => (
                  <li key={item.id}>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-[0.9em] text-[#71717a]">
                      {[item.proficiency, item.credential]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {visible.certifications && certifications.length > 0 ? (
            <div data-pagination-block className="cv-block">
              <SidebarTitle>Certifications</SidebarTitle>
              <ul className="space-y-[0.35em] text-[0.66em] leading-[1.35] text-[#3f3f46]">
                {certifications.map((item) => (
                  <li key={item.id}>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-[#71717a]">
                      {[item.issuer, item.year].filter(Boolean).join(" · ")}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>

        <main className="min-w-0">
          {visible.summary && personal.summary.trim() ? (
            <CVBlock className="mb-[1.15em]">
              <MainTitle>Profile</MainTitle>
              <p className="text-[0.84em] leading-[1.55] text-[#3f3f46]">
                <RichText text={personal.summary} />
              </p>
            </CVBlock>
          ) : null}

          {visible.experience && experience.length > 0 ? (
            <CVBlock className="mb-[1.15em]">
              <MainTitle>Experience</MainTitle>
              <div className="space-y-[0.85em]">
                {experience.map((item) => (
                  <article key={item.id} className="cv-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[0.8em]">
                      <h3 className="text-[0.9em] font-semibold leading-snug text-[#18181b]">
                        {item.role.trim() || "Role"}
                      </h3>
                      <span className="cv-mono-font shrink-0 text-[0.64em] uppercase tracking-[0.03em] text-[#71717a]">
                        {dateRange(item)}
                      </span>
                    </div>
                    <div className="mt-[0.08em] text-[0.78em] text-[#52525b]">
                      <span className="font-medium text-[#3f3f46]">
                        {item.company}
                      </span>
                      {item.location.trim() ? (
                        <span className="text-[#71717a]">
                          {" "}
                          · {item.location}
                        </span>
                      ) : null}
                    </div>
                    <CVBullets
                      bullets={item.bullets}
                      className="text-[0.8em] leading-[1.5] text-[#3f3f46]"
                      markerClassName="cv-accent-text"
                    />
                  </article>
                ))}
              </div>
            </CVBlock>
          ) : null}

          {visible.projects && projects.length > 0 ? (
            <CVBlock className="mb-[1.15em]">
              <MainTitle>Projects</MainTitle>
              <div className="space-y-[0.75em]">
                {projects.map((item) => (
                  <article key={item.id} className="cv-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[0.8em]">
                      <h3 className="text-[0.86em] font-semibold text-[#18181b]">
                        {item.name.trim() || "Project"}
                        {item.role.trim() ? (
                          <span className="font-normal text-[#71717a]">
                            {" "}
                            · {item.role}
                          </span>
                        ) : null}
                      </h3>
                      <span className="flex gap-[0.6em] text-[0.66em]">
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
                      className="mt-[0.25em]"
                      tagClassName="border-[#e4e4e7] bg-white text-[#52525b]"
                    />
                    <CVBullets
                      bullets={item.bullets}
                      className="text-[0.8em] leading-[1.5] text-[#3f3f46]"
                      markerClassName="cv-accent-text"
                    />
                  </article>
                ))}
              </div>
            </CVBlock>
          ) : null}

          {visible.education && education.length > 0 ? (
            <CVBlock className="mb-[1.15em]">
              <MainTitle>Education</MainTitle>
              <div className="space-y-[0.5em]">
                {education.map((item) => (
                  <div key={item.id} className="cv-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[0.8em]">
                      <h3 className="text-[0.86em] font-semibold text-[#18181b]">
                        {[item.degree, item.field].filter(Boolean).join(", ") ||
                          item.institution}
                      </h3>
                      <span className="cv-mono-font text-[0.66em] text-[#71717a]">
                        {item.graduationYear}
                      </span>
                    </div>
                    <p className="text-[0.76em] text-[#52525b]">
                      {[item.institution, item.location, item.gpa]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.honors.trim() ? (
                      <p className="text-[0.74em] italic text-[#71717a]">
                        {item.honors}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </CVBlock>
          ) : null}

          {visible.custom
            ? customSections.map((section) => (
                <CVBlock key={section.id} className="mb-[1.15em]">
                  <MainTitle>{section.title || "Section"}</MainTitle>
                  <div className="space-y-[0.6em]">
                    {section.entries.map((entry) => (
                      <div key={entry.id} className="cv-block">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-[0.8em]">
                          <h3 className="text-[0.84em] font-semibold text-[#18181b]">
                            {entry.title}
                          </h3>
                          <span className="cv-mono-font text-[0.64em] text-[#71717a]">
                            {entry.date}
                          </span>
                        </div>
                        {entry.subtitle.trim() ? (
                          <p className="text-[0.74em] text-[#52525b]">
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
        </main>
      </div>
    </div>
  );
}
