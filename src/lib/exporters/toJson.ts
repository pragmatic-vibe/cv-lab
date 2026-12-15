import { todayStamp } from "@/lib/download";
import { SCHEMA_VERSION, type CVBackupEnvelope, type CVData } from "@/types/cv";

export function buildBackupEnvelope(data: CVData): CVBackupEnvelope {
  return {
    app: "cv-creator",
    version: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function toJson(data: CVData): string {
  return `${JSON.stringify(buildBackupEnvelope(data), null, 2)}\n`;
}

export function jsonFilename(): string {
  return `cv-backup-${todayStamp()}.json`;
}
