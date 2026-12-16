import { dateRange, skillLevelLabel } from "@/lib/cv-format";
import { displayUrl, hrefFor } from "@/lib/url";
import type { CVData } from "@/types/cv";

function bulletLines(text: string): string[] {
  const lines = text.split(/\r?\n/);
  return lines.map((line, index) =>
    index === 0 ? `- ${line}` : `  ${line}`,
  );
}

function section(title: string, body: string): string {
  const trimmed = body.trim();
  if (!trimmed) return "";
  return `## ${title}\n\n${trimmed}\n`;
}

function contactLine(data: CVData): string {
  const { personal } = data;
  const parts: string[] = [];
  if (personal.location.trim()) parts.push(personal.location.trim());
  if (personal.email.trim())
    parts.push(`[${personal.email.trim()}](mailto:${personal.email.trim()})`);
  if (personal.phone.trim()) parts.push(personal.phone.trim());
  return parts.join(" · ");
}

function linkLine(data: CVData): string {
  const { personal } = data;
  const parts: string[] = [];
  if (personal.website.trim())
    parts.push(
      `[${displayUrl(personal.website)}](${hrefFor(personal.website)})`,
    );
  if (personal.github.trim())
    parts.push(`[GitHub](${hrefFor(personal.github)})`);
  if (personal.linkedin.trim())
    parts.push(`[LinkedIn](${hrefFor(personal.linkedin)})`);
  return parts.join(" · ");
}

export function toMarkdown(data: CVData): string {
  const { personal, theme } = data;
  const visible = theme.visibleSections;
  const blocks: string[] = [];

  const name = personal.fullName.trim() || "Untitled CV";
  blocks.push(`# ${name}\n`);

  if (personal.headline.trim()) {
    blocks.push(`**${personal.headline.trim()}**\n`);
  }

  const contacts = contactLine(data);
  if (contacts) blocks.push(`${contacts}\n`);
  const links = linkLine(data);
  if (links) blocks.push(`${links}\n`);

  if (visible.summary && personal.summary.trim()) {
    blocks.push(section("Summary", personal.summary));
  }

  if (visible.experience && data.experience.length > 0) {
    const body = data.experience
      .map((item) => {
        const heading = [item.role.trim(), item.company.trim()]
          .filter(Boolean)
          .join(" · ");
        const meta = [dateRange(item), item.location.trim()]
          .filter(Boolean)
          .join(" · ");
        const lines: string[] = [`### ${heading || "Experience"}`];
        if (meta) lines.push(`_${meta}_`);
        for (const bullet of item.bullets) {
          if (bullet.text.trim()) lines.push(...bulletLines(bullet.text));
        }
        return lines.join("\n");
      })
      .join("\n\n");
    blocks.push(section("Experience", body));
  }

  if (visible.projects && data.projects.length > 0) {
    const body = data.projects
      .map((item) => {
        const heading = [item.name.trim(), item.role.trim()]
          .filter(Boolean)
          .join(" · ");
        const lines: string[] = [`### ${heading || "Project"}`];
        if (item.techStack.length > 0) {
          lines.push(
            `Tech: ${item.techStack.map((tech) => `\`${tech}\``).join(" · ")}`,
          );
        }
        const projectLinks: string[] = [];
        if (item.url.trim())
          projectLinks.push(`[Live](${hrefFor(item.url)})`);
        if (item.repoUrl.trim())
          projectLinks.push(`[Repository](${hrefFor(item.repoUrl)})`);
        if (projectLinks.length > 0) lines.push(projectLinks.join(" · "));
        for (const bullet of item.bullets) {
          if (bullet.text.trim()) lines.push(...bulletLines(bullet.text));
        }
        return lines.join("\n");
      })
      .join("\n\n");
    blocks.push(section("Projects", body));
  }

  if (visible.skills && data.skillGroups.length > 0) {
    const body = data.skillGroups
      .filter((group) => group.skills.length > 0)
      .map(
        (group) =>
          `- **${group.category.trim() || "Skills"}:** ${group.skills
            .map((skill) => {
              const level = skillLevelLabel(skill.level);
              return level
                ? `${skill.name.trim()} (${level})`
                : skill.name.trim();
            })
            .join(", ")}`,
      )
      .join("\n");
    blocks.push(section("Skills", body));
  }

  if (visible.education && data.education.length > 0) {
    const body = data.education
      .map((item) => {
        const degree = [item.degree.trim(), item.field.trim()]
          .filter(Boolean)
          .join(", ");
        const lines = [`### ${degree || item.institution.trim() || "Education"}`];
        const meta = [
          item.institution.trim(),
          item.graduationYear.trim(),
          item.location.trim(),
        ]
          .filter(Boolean)
          .join(" · ");
        if (meta) lines.push(meta);
        if (item.gpa.trim()) lines.push(`GPA: ${item.gpa.trim()}`);
        if (item.honors.trim()) lines.push(item.honors.trim());
        return lines.join("\n");
      })
      .join("\n\n");
    blocks.push(section("Education", body));
  }

  if (visible.certifications && data.certifications.length > 0) {
    const body = data.certifications
      .map((item) => {
        const meta = [item.issuer.trim(), item.year.trim()]
          .filter(Boolean)
          .join(", ");
        return `- **${item.name.trim() || "Certification"}**${meta ? ` — ${meta}` : ""}`;
      })
      .join("\n");
    blocks.push(section("Certifications", body));
  }

  if (visible.languages && data.languages.length > 0) {
    const body = data.languages
      .map((item) => {
        const meta = [item.proficiency.trim(), item.credential.trim()]
          .filter(Boolean)
          .join(" · ");
        return `- **${item.name.trim() || "Language"}**${meta ? ` — ${meta}` : ""}`;
      })
      .join("\n");
    blocks.push(section("Languages", body));
  }

  if (visible.custom && data.customSections.length > 0) {
    for (const custom of data.customSections) {
      const body = custom.entries
        .map((entry) => {
          const heading = entry.title.trim() || "Entry";
          const meta = [entry.subtitle.trim(), entry.date.trim()]
            .filter(Boolean)
            .join(" · ");
          const lines = [`### ${heading}`];
          if (meta) lines.push(`_${meta}_`);
          if (entry.description.trim()) lines.push("", entry.description.trim());
          return lines.join("\n");
        })
        .join("\n\n");
      blocks.push(section(custom.title.trim() || "Custom Section", body));
    }
  }

  return `${blocks.join("\n").trim()}\n`;
}
