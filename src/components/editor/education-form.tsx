"use client";

import { Plus } from "lucide-react";

import { Field, FieldGrid } from "@/components/editor/field";
import { ItemCard } from "@/components/editor/item-card";
import { SubSectionHeader } from "@/components/editor/section-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createCertification,
  createEducation,
  createLanguage,
} from "@/lib/cv-defaults";
import { moveByOffset, removeById, updateById } from "@/lib/cv-utils";
import { useCVStore } from "@/store/cv-store";
import type {
  CertificationItem,
  EducationItem,
  LanguageItem,
} from "@/types/cv";

export function EducationForm() {
  const education = useCVStore((state) => state.data.education);
  const certifications = useCVStore((state) => state.data.certifications);
  const languages = useCVStore((state) => state.data.languages);
  const setData = useCVStore((state) => state.setData);

  const updateEducation = (id: string, patch: Partial<EducationItem>) =>
    setData((previous) => ({
      ...previous,
      education: updateById(previous.education, id, patch),
    }));

  const updateCertification = (
    id: string,
    patch: Partial<CertificationItem>,
  ) =>
    setData((previous) => ({
      ...previous,
      certifications: updateById(previous.certifications, id, patch),
    }));

  const updateLanguage = (id: string, patch: Partial<LanguageItem>) =>
    setData((previous) => ({
      ...previous,
      languages: updateById(previous.languages, id, patch),
    }));

  return (
    <div className="space-y-5">
      <section>
        <SubSectionHeader title="Education" />
        <div className="space-y-2.5">
          {education.map((item, index) => (
            <ItemCard
              key={item.id}
              title={item.degree || item.institution || "New degree"}
              subtitle={[item.institution, item.graduationYear]
                .filter(Boolean)
                .join(" · ")}
              onRemove={() =>
                setData((previous) => ({
                  ...previous,
                  education: removeById(previous.education, item.id),
                }))
              }
              onMoveUp={() =>
                setData((previous) => ({
                  ...previous,
                  education: moveByOffset(previous.education, index, -1),
                }))
              }
              onMoveDown={() =>
                setData((previous) => ({
                  ...previous,
                  education: moveByOffset(previous.education, index, 1),
                }))
              }
              canMoveUp={index > 0}
              canMoveDown={index < education.length - 1}
              removeLabel="Remove education"
            >
              <FieldGrid>
                <Field label="Institution">
                  <Input
                    value={item.institution}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        institution: event.target.value,
                      })
                    }
                    placeholder="University of Melbourne"
                  />
                </Field>
                <Field label="Degree">
                  <Input
                    value={item.degree}
                    onChange={(event) =>
                      updateEducation(item.id, { degree: event.target.value })
                    }
                    placeholder="Bachelor of Science"
                  />
                </Field>
                <Field label="Field of study">
                  <Input
                    value={item.field}
                    onChange={(event) =>
                      updateEducation(item.id, { field: event.target.value })
                    }
                    placeholder="Computer Science"
                  />
                </Field>
                <Field label="Location">
                  <Input
                    value={item.location}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        location: event.target.value,
                      })
                    }
                    placeholder="Melbourne, AU"
                  />
                </Field>
                <Field label="Graduation year">
                  <Input
                    value={item.graduationYear}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        graduationYear: event.target.value,
                      })
                    }
                    placeholder="2015"
                  />
                </Field>
                <Field label="GPA / result">
                  <Input
                    value={item.gpa}
                    onChange={(event) =>
                      updateEducation(item.id, { gpa: event.target.value })
                    }
                    placeholder="H1 · 78 WAM"
                  />
                </Field>
              </FieldGrid>
              <Field label="Honours & awards">
                <Input
                  value={item.honors}
                  onChange={(event) =>
                    updateEducation(item.id, { honors: event.target.value })
                  }
                  placeholder="Dean's Honours List"
                />
              </Field>
            </ItemCard>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 w-full border-dashed text-xs"
            onClick={() =>
              setData((previous) => ({
                ...previous,
                education: [...previous.education, createEducation()],
              }))
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add education
          </Button>
        </div>
      </section>

      <section>
        <SubSectionHeader title="Certifications" />
        <div className="space-y-2.5">
          {certifications.map((item, index) => (
            <ItemCard
              key={item.id}
              title={item.name || "New certification"}
              subtitle={[item.issuer, item.year].filter(Boolean).join(" · ")}
              onRemove={() =>
                setData((previous) => ({
                  ...previous,
                  certifications: removeById(
                    previous.certifications,
                    item.id,
                  ),
                }))
              }
              onMoveUp={() =>
                setData((previous) => ({
                  ...previous,
                  certifications: moveByOffset(
                    previous.certifications,
                    index,
                    -1,
                  ),
                }))
              }
              onMoveDown={() =>
                setData((previous) => ({
                  ...previous,
                  certifications: moveByOffset(
                    previous.certifications,
                    index,
                    1,
                  ),
                }))
              }
              canMoveUp={index > 0}
              canMoveDown={index < certifications.length - 1}
              removeLabel="Remove certification"
            >
              <FieldGrid>
                <Field label="Certification">
                  <Input
                    value={item.name}
                    onChange={(event) =>
                      updateCertification(item.id, {
                        name: event.target.value,
                      })
                    }
                    placeholder="AWS Solutions Architect"
                  />
                </Field>
                <Field label="Issuer">
                  <Input
                    value={item.issuer}
                    onChange={(event) =>
                      updateCertification(item.id, {
                        issuer: event.target.value,
                      })
                    }
                    placeholder="Amazon Web Services"
                  />
                </Field>
                <Field label="Year">
                  <Input
                    value={item.year}
                    onChange={(event) =>
                      updateCertification(item.id, {
                        year: event.target.value,
                      })
                    }
                    placeholder="2024"
                  />
                </Field>
              </FieldGrid>
            </ItemCard>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 w-full border-dashed text-xs"
            onClick={() =>
              setData((previous) => ({
                ...previous,
                certifications: [
                  ...previous.certifications,
                  createCertification(),
                ],
              }))
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add certification
          </Button>
        </div>
      </section>

      <section>
        <SubSectionHeader title="Languages & credentials" />
        <div className="space-y-2.5">
          {languages.map((item, index) => (
            <ItemCard
              key={item.id}
              title={item.name || "New language"}
              subtitle={[item.proficiency, item.credential]
                .filter(Boolean)
                .join(" · ")}
              onRemove={() =>
                setData((previous) => ({
                  ...previous,
                  languages: removeById(previous.languages, item.id),
                }))
              }
              onMoveUp={() =>
                setData((previous) => ({
                  ...previous,
                  languages: moveByOffset(previous.languages, index, -1),
                }))
              }
              onMoveDown={() =>
                setData((previous) => ({
                  ...previous,
                  languages: moveByOffset(previous.languages, index, 1),
                }))
              }
              canMoveUp={index > 0}
              canMoveDown={index < languages.length - 1}
              removeLabel="Remove language"
            >
              <FieldGrid>
                <Field label="Language">
                  <Input
                    value={item.name}
                    onChange={(event) =>
                      updateLanguage(item.id, { name: event.target.value })
                    }
                    placeholder="English"
                  />
                </Field>
                <Field label="Proficiency">
                  <Input
                    value={item.proficiency}
                    onChange={(event) =>
                      updateLanguage(item.id, {
                        proficiency: event.target.value,
                      })
                    }
                    placeholder="Full professional"
                  />
                </Field>
                <Field label="Credential / visa note">
                  <Input
                    value={item.credential}
                    onChange={(event) =>
                      updateLanguage(item.id, {
                        credential: event.target.value,
                      })
                    }
                    placeholder="IELTS 8.0 · Subclass 482"
                  />
                </Field>
              </FieldGrid>
            </ItemCard>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 w-full border-dashed text-xs"
            onClick={() =>
              setData((previous) => ({
                ...previous,
                languages: [...previous.languages, createLanguage()],
              }))
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add language / credential
          </Button>
        </div>
      </section>
    </div>
  );
}
