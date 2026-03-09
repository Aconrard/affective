import {
  METRIC_DESCRIPTIONS,
  METRIC_LABELS,
  METRIC_OPTIONS,
  type EvaluationData,
} from "@/lib/evaluation-schema";

type ReadOnlyEvaluationProps = {
  evaluation: EvaluationData;
};

export function ReadOnlyEvaluation({ evaluation }: ReadOnlyEvaluationProps) {
  return (
    <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Affective Domain Evaluation</h1>
      <p className="text-sm text-slate-700">
        Ratings of 1-3 indicate areas needing improvement.
      </p>

      <div className="grid gap-3 text-sm md:grid-cols-2">
        <p>
          <strong>Course:</strong> {evaluation.courseNumber}
        </p>
        <p>
          <strong>Date:</strong> {evaluation.dateOfEvaluation}
        </p>
        <p>
          <strong>Milestone:</strong> {evaluation.milestone}
        </p>
        <p>
          <strong>Student:</strong> {evaluation.studentFirstName} {evaluation.studentLastName}
        </p>
        <p>
          <strong>Email:</strong> {evaluation.studentEmail}
        </p>
      </div>

      <div className="space-y-2">
        {METRIC_OPTIONS.map((metricKey) => {
          const value = evaluation.metrics[metricKey];
          const needsImprovement = value <= 3;
          return (
            <div
              key={metricKey}
              className={`rounded-md border p-3 text-sm ${
                needsImprovement
                  ? "border-amber-300 bg-amber-50"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <p className="font-semibold text-slate-900">
                {METRIC_LABELS[metricKey]}: {value}/5
              </p>
              <p className="text-slate-700">{METRIC_DESCRIPTIONS[metricKey]}</p>
            </div>
          );
        })}
      </div>

      <div>
        <h2 className="font-semibold text-slate-900">Faculty Comments</h2>
        <p className="text-sm text-slate-700">{evaluation.facultyComments}</p>
      </div>
    </section>
  );
}
