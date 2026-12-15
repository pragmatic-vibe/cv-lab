"use client";

import { Field, FieldGrid } from "@/components/editor/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCVStore } from "@/store/cv-store";
import type { PersonalInfo } from "@/types/cv";

export function PersonalInfoForm() {
  const personal = useCVStore((state) => state.data.personal);
  const setData = useCVStore((state) => state.setData);

  const update = (patch: Partial<PersonalInfo>) =>
    setData((previous) => ({
      ...previous,
      personal: { ...previous.personal, ...patch },
    }));

  return (
    <div className="space-y-3">
      <FieldGrid>
        <Field label="Full name" htmlFor="full-name">
          <Input
            id="full-name"
            value={personal.fullName}
            onChange={(event) => update({ fullName: event.target.value })}
            placeholder="Alex Nguyen"
          />
        </Field>
        <Field label="Headline / role" htmlFor="headline">
          <Input
            id="headline"
            value={personal.headline}
            onChange={(event) => update({ headline: event.target.value })}
            placeholder="Senior Software Engineer"
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <Input
            id="email"
            type="email"
            value={personal.email}
            onChange={(event) => update({ email: event.target.value })}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <Input
            id="phone"
            value={personal.phone}
            onChange={(event) => update({ phone: event.target.value })}
            placeholder="+61 400 000 000"
          />
        </Field>
        <Field label="Location" htmlFor="location">
          <Input
            id="location"
            value={personal.location}
            onChange={(event) => update({ location: event.target.value })}
            placeholder="Melbourne, Australia"
          />
        </Field>
        <Field label="Website / portfolio" htmlFor="website">
          <Input
            id="website"
            value={personal.website}
            onChange={(event) => update({ website: event.target.value })}
            placeholder="yourname.dev"
          />
        </Field>
        <Field label="GitHub" htmlFor="github">
          <Input
            id="github"
            value={personal.github}
            onChange={(event) => update({ github: event.target.value })}
            placeholder="github.com/you"
          />
        </Field>
        <Field label="LinkedIn" htmlFor="linkedin">
          <Input
            id="linkedin"
            value={personal.linkedin}
            onChange={(event) => update({ linkedin: event.target.value })}
            placeholder="linkedin.com/in/you"
          />
        </Field>
      </FieldGrid>

      <Field
        label="Professional summary"
        htmlFor="summary"
        hint={`${personal.summary.length} chars · Markdown supported`}
      >
        <Textarea
          id="summary"
          value={personal.summary}
          onChange={(event) => update({ summary: event.target.value })}
          placeholder="Two or three lines on your specialisation, years of impact and what you are looking for next."
          className="min-h-[110px] text-xs leading-relaxed"
        />
      </Field>
      <p className="text-[10px] leading-relaxed text-muted-foreground">
        Inline formatting: <code>**bold**</code>, <code>*italic*</code>,{" "}
        <code>`code`</code>, <code>[label](url)</code>. Line breaks are
        preserved.
      </p>
    </div>
  );
}
