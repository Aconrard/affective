import { describe, expect, it } from "vitest";
import { evaluationSchema } from "@/lib/evaluation-schema";
import { validEvaluation } from "@/tests/fixtures";

describe("evaluationSchema", () => {
  it("accepts a valid evaluation payload", () => {
    const parsed = evaluationSchema.parse(validEvaluation);
    expect(parsed.studentEmail).toBe("jane@example.com");
  });

  it("rejects missing required fields and invalid ratings", () => {
    const result = evaluationSchema.safeParse({
      ...validEvaluation,
      studentEmail: "invalid",
      facultyComments: "",
      metrics: {
        ...validEvaluation.metrics,
        integrity: 6,
      },
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThan(0);
    }
  });
});
