import type { TemplateId, TemplateProps } from "@/types/cv";
import type { ReactNode } from "react";

import { ClassicAcademicTemplate } from "./classic-academic";
import { ModernExecutiveTemplate } from "./modern-executive";
import { TechMinimalistTemplate } from "./tech-minimalist";
import { TwoColumnTemplate } from "./two-column";

export const TEMPLATE_COMPONENTS: Record<
  TemplateId,
  (props: TemplateProps) => ReactNode
> = {
  "modern-executive": ModernExecutiveTemplate,
  "tech-minimalist": TechMinimalistTemplate,
  "two-column": TwoColumnTemplate,
  "classic-academic": ClassicAcademicTemplate,
};

export function CVTemplate({
  templateId,
  ...props
}: TemplateProps & { templateId: TemplateId }) {
  const Template = TEMPLATE_COMPONENTS[templateId];
  return <Template {...props} />;
}
