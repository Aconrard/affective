import { z } from "zod";

export const COURSE_OPTIONS = [
  "#245001 (Gerke)",
  "#245010 (Guerne)",
  "#246002 (Gerke)",
  "#246011 (Guerne)",
  "#246100 (Rummel)",
] as const;

export const MILESTONE_OPTIONS = [
  "Milestone #1",
  "Milestone #2",
  "Milestone #3",
  "Milestone #4",
  "Milestone #5",
  "Milestone #6",
  "Milestone #7",
  "Milestone #8",
  "Milestone #9",
  "Program Summative",
] as const;

export const METRIC_OPTIONS = [
  "integrity",
  "compassion",
  "accountability",
  "respect",
  "empathy",
  "selfMotivation",
  "appearancePersonalHygiene",
  "selfConfidence",
] as const;

export const METRIC_LABELS: Record<(typeof METRIC_OPTIONS)[number], string> = {
  integrity: "Integrity",
  compassion: "Compassion",
  accountability: "Accountability",
  respect: "Respect",
  empathy: "Empathy",
  selfMotivation: "Self-Motivation",
  appearancePersonalHygiene: "Appearance / Personal Hygiene",
  selfConfidence: "Self-Confidence",
};

export const METRIC_DESCRIPTIONS: Record<(typeof METRIC_OPTIONS)[number], string> =
  {
    integrity:
      "Consistent honesty; trustworthy with property and confidential information; complete and accurate documentation.",
    compassion:
      "Acts to support others who are suffering; actively listens; demonstrates concern.",
    accountability:
      "Takes responsibility; completes assignments; open to feedback.",
    respect:
      "Polite to others; avoids derogatory terms; upholds professionalism.",
    empathy:
      "Responds appropriately to patients/families; respectful; supportive.",
    selfMotivation:
      "Takes initiative; improves behavior; follows through; shows enthusiasm; strives for excellence.",
    appearancePersonalHygiene:
      "Uniform appropriate, neat, clean; good grooming.",
    selfConfidence:
      "Trusts judgment; aware of strengths/limitations; exercises good judgment.",
  };

const metricRatingSchema = z.number().int().min(1).max(5);

export const evaluationSchema = z.object({
  courseNumber: z.enum(COURSE_OPTIONS),
  dateOfEvaluation: z.string().min(1, "Date of evaluation is required."),
  milestone: z.enum(MILESTONE_OPTIONS),
  studentLastName: z.string().trim().min(1, "Student last name is required."),
  studentFirstName: z.string().trim().min(1, "Student first name is required."),
  studentEmail: z.string().email("A valid student email is required."),
  metrics: z.object({
    integrity: metricRatingSchema,
    compassion: metricRatingSchema,
    accountability: metricRatingSchema,
    respect: metricRatingSchema,
    empathy: metricRatingSchema,
    selfMotivation: metricRatingSchema,
    appearancePersonalHygiene: metricRatingSchema,
    selfConfidence: metricRatingSchema,
  }),
  facultyComments: z
    .string()
    .trim()
    .min(1, "Faculty comments are required."),
});

export const acknowledgeSchema = z.object({
  originalToken: z.string().trim().min(1, "Token is required."),
  studentSignature: z
    .string()
    .trim()
    .min(2, "Student signature is required."),
  timestamp: z.string().trim().min(1, "Timestamp is required."),
});

export type EvaluationData = z.infer<typeof evaluationSchema>;
export type AcknowledgePayload = z.infer<typeof acknowledgeSchema>;
