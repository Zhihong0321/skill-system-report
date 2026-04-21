import Ajv2020, { type ErrorObject } from "ajv/dist/2020";
import addFormats from "ajv-formats";

import profileSchema from "@/../schemas/profile.schema.json";
import submissionSchema from "@/../schemas/report-submission.schema.json";
import reportSchema from "@/../ai-first-report-card/templates/report-card.schema.json";
import type { ProfileInput, ReportSubmission } from "@/lib/types";

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema(reportSchema);

const validateProfileSchema = ajv.compile<ProfileInput>(profileSchema);
const validateSubmissionSchema = ajv.compile<ReportSubmission>(submissionSchema);
const validateReportSchema = ajv.getSchema<Record<string, unknown>>(
  "https://example.com/schemas/ai-first-report-card/report-card.schema.json",
);

function formatErrors(errors: ErrorObject[] | null | undefined): string {
  if (!errors?.length) {
    return "Validation failed.";
  }

  return errors
    .map((error) => {
      const path = error.instancePath || error.schemaPath;
      return `${path} ${error.message ?? "is invalid"}`;
    })
    .join("; ");
}

export function validateProfile(input: unknown): ProfileInput {
  if (!validateProfileSchema(input)) {
    throw new Error(formatErrors(validateProfileSchema.errors));
  }
  return input;
}

export function validateSubmission(input: unknown): ReportSubmission {
  if (!validateSubmissionSchema(input)) {
    throw new Error(formatErrors(validateSubmissionSchema.errors));
  }

  const report = input.report;
  if (!validateReportSchema) {
    throw new Error("Report schema is not registered.");
  }
  if (!validateReportSchema(report)) {
    throw new Error(formatErrors(validateReportSchema.errors));
  }

  return input;
}

export function normalizeUid(uid: string): string {
  return uid.trim().toLowerCase();
}

export function nowIso(): string {
  return new Date().toISOString();
}
