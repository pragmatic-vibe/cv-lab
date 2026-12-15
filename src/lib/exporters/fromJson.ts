import {
  cvBackupEnvelopeSchema,
  cvDataSchema,
  SCHEMA_VERSION,
  type CVData,
} from "@/types/cv";

export type ImportResult =
  | { success: true; data: CVData; warnings: string[] }
  | { success: false; errors: string[] };

function formatIssues(error: { issues: { path: (string | number)[]; message: string }[] }): string[] {
  return error.issues
    .slice(0, 10)
    .map(
      (issue) =>
        `${issue.path.length > 0 ? issue.path.join(".") : "document"}: ${issue.message}`,
    );
}

export function parseCVJson(raw: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return {
      success: false,
      errors: ["The file is not valid JSON. Check for a missing comma or quote."],
    };
  }

  const envelope = cvBackupEnvelopeSchema.safeParse(parsed);
  if (envelope.success) {
    const warnings: string[] = [];
    if (envelope.data.version !== SCHEMA_VERSION) {
      warnings.push(
        `Backup schema version ${envelope.data.version} differs from the current version ${SCHEMA_VERSION}. Fields were validated and unknown ones were dropped.`,
      );
    }
    return { success: true, data: envelope.data.data, warnings };
  }

  const direct = cvDataSchema.safeParse(parsed);
  if (direct.success) {
    return {
      success: true,
      data: direct.data,
      warnings: [
        "Imported a raw CV document without a backup envelope. Consider exporting a versioned backup next time.",
      ],
    };
  }

  if (parsed !== null && typeof parsed === "object" && "data" in parsed) {
    const loose = cvDataSchema.safeParse((parsed as { data: unknown }).data);
    if (loose.success) {
      return {
        success: true,
        data: loose.data,
        warnings: [
          "The backup envelope was incomplete, so only the embedded CV document was imported.",
        ],
      };
    }
    return { success: false, errors: formatIssues(loose.error) };
  }

  return { success: false, errors: formatIssues(direct.error) };
}
