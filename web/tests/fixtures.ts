import type { EvaluationData } from "@/lib/evaluation-schema";
import { getLocalIsoDate } from "@/lib/date-utils";

export const validEvaluation: EvaluationData = {
  courseNumber: "#245001 (Gerke)",
  dateOfEvaluation: getLocalIsoDate(),
  milestone: "Milestone #1",
  studentLastName: "Doe",
  studentFirstName: "Jane",
  studentEmail: "jane@example.com",
  metrics: {
    integrity: 4,
    compassion: 4,
    accountability: 4,
    respect: 4,
    empathy: 4,
    selfMotivation: 4,
    appearancePersonalHygiene: 4,
    selfConfidence: 4,
  },
  facultyComments: "Solid progress throughout milestone.",
};
