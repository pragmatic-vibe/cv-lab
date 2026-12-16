import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { displayUrl, hrefFor, mailto, tel } from "@/lib/url";
import type { Bullet, PersonalInfo } from "@/types/cv";

const INLINE_TOKEN =
  /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE_TOKEN).map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={key}
          className="rounded-[2px] bg-black/[0.055] px-[0.25em] py-[0.08em] text-[0.92em]"
          style={{ fontFamily: "var(--cv-font-mono)" }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }

    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const label = link[1] ?? "";
      const url = link[2] ?? "";
      return (
        <a
          key={key}
          href={hrefFor(url)}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-current/30 underline-offset-2"
        >
          {label}
        </a>
      );
    }

    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function RichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const lines = text.split(/\r?\n/);
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 ? <br /> : null}
          {renderInline(line, String(index))}
        </Fragment>
      ))}
    </span>
  );
}

export function CVBlock({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-pagination-block className={cn("cv-block", className)}>
      {children}
    </div>
  );
}

export function CVBullets({
  bullets,
  className,
  marker = "•",
  markerClassName,
}: {
  bullets: Bullet[];
  className?: string;
  marker?: string;
  markerClassName?: string;
}) {
  const visible = bullets.filter((bullet) => bullet.text.trim().length > 0);
  if (visible.length === 0) return null;

  return (
    <ul className={cn("mt-[0.35em] space-y-[0.2em]", className)}>
      {visible.map((bullet) => (
        <li key={bullet.id} className="flex gap-[0.5em]">
          <span
            aria-hidden
            className={cn("select-none leading-[1.45]", markerClassName)}
          >
            {marker}
          </span>
          <span className="min-w-0 flex-1">
            <RichText text={bullet.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TechTags({
  items,
  className,
  tagClassName,
}: {
  items: string[];
  className?: string;
  tagClassName?: string;
}) {
  const visible = items.filter((item) => item.trim().length > 0);
  if (visible.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-[0.3em]", className)}>
      {visible.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={cn(
            "rounded-[2px] border px-[0.45em] py-[0.05em] text-[0.82em] leading-[1.5]",
            tagClassName,
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function LevelDots({
  level,
  className,
}: {
  level?: number;
  className?: string;
}) {
  if (typeof level !== "number" || !Number.isFinite(level)) return null;

  return (
    <span
      className={cn("inline-flex items-center gap-[3px]", className)}
      aria-label={`Proficiency ${level} of 5`}
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={cn(
            "h-[4px] w-[4px] rounded-full bg-current",
            step > level && "opacity-20",
          )}
        />
      ))}
    </span>
  );
}

export function Dot() {
  return (
    <span aria-hidden className="opacity-40">
      ·
    </span>
  );
}

export type ContactEntry = {
  key: string;
  label: string;
  href?: string;
};

export function contactEntries(personal: PersonalInfo): ContactEntry[] {
  const entries: ContactEntry[] = [];
  if (personal.location.trim())
    entries.push({ key: "location", label: personal.location.trim() });
  if (personal.email.trim())
    entries.push({
      key: "email",
      label: personal.email.trim(),
      href: mailto(personal.email),
    });
  if (personal.phone.trim())
    entries.push({
      key: "phone",
      label: personal.phone.trim(),
      href: tel(personal.phone),
    });
  if (personal.website.trim())
    entries.push({
      key: "website",
      label: displayUrl(personal.website),
      href: hrefFor(personal.website),
    });
  if (personal.github.trim())
    entries.push({
      key: "github",
      label: displayUrl(personal.github),
      href: hrefFor(personal.github),
    });
  if (personal.linkedin.trim())
    entries.push({
      key: "linkedin",
      label: displayUrl(personal.linkedin),
      href: hrefFor(personal.linkedin),
    });
  return entries;
}
