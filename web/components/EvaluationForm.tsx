"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { pdf } from "@react-pdf/renderer";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ArrowLeft, FileDown, Send, UserRoundCheck } from "lucide-react";
import {
  COURSE_OPTIONS,
  evaluationSchema,
  METRIC_DESCRIPTIONS,
  METRIC_LABELS,
  METRIC_OPTIONS,
  MILESTONE_OPTIONS,
  type EvaluationData,
} from "@/lib/evaluation-schema";
import { getLocalIsoDate } from "@/lib/date-utils";
import { LikertScale } from "@/components/LikertScale";
import { ReadOnlyEvaluation } from "@/components/ReadOnlyEvaluation";
import { EvaluationDocument } from "@/components/pdf/EvaluationDocument";

type WorkflowStage = "instructor" | "student" | "complete";

export function EvaluationForm() {
  const [stage, setStage] = useState<WorkflowStage>("instructor");
  const [handoffData, setHandoffData] = useState<EvaluationData | null>(null);
  const [studentSignature, setStudentSignature] = useState("");
  const [studentComments, setStudentComments] = useState("");
  const [acknowledgedAt, setAcknowledgedAt] = useState<string | null>(null);
  const [workflowMessage, setWorkflowMessage] = useState<string | null>(null);
  const [workflowError, setWorkflowError] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const minEvaluationDate = useMemo(() => getLocalIsoDate(), []);

  const defaultValues = useMemo<EvaluationData>(
    () => ({
      courseNumber: COURSE_OPTIONS[0],
      dateOfEvaluation: "",
      milestone: MILESTONE_OPTIONS[0],
      studentLastName: "",
      studentFirstName: "",
      studentEmail: "",
      metrics: {
        integrity: 0,
        compassion: 0,
        accountability: 0,
        respect: 0,
        empathy: 0,
        selfMotivation: 0,
        appearancePersonalHygiene: 0,
        selfConfidence: 0,
      },
      facultyComments: "",
    }),
    [],
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isDirty },
    reset,
  } = useForm<EvaluationData>({
    resolver: zodResolver(evaluationSchema),
    defaultValues,
  });

  useEffect(() => {
    if (stage !== "instructor" || !isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty, stage]);

  const triggerPdfDownload = async (
    evaluation: EvaluationData,
    signature: string,
    comments: string,
    timestamp: string,
  ) => {
    const logoSrc = `${window.location.origin}/northwell-health-logo.png`;
    const blob = await pdf(
      EvaluationDocument({
        evaluation,
        studentSignature: signature,
        studentComments: comments,
        timestamp,
        logoSrc,
      }),
    ).toBlob();
    const pdfUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = pdfUrl;
    anchor.download = `${evaluation.studentLastName}_Affective_Evaluation.pdf`;
    anchor.click();
    URL.revokeObjectURL(pdfUrl);
  };

  const onPassToStudent = (data: EvaluationData) => {
    setWorkflowMessage(null);
    setWorkflowError(null);
    setStudentSignature("");
    setStudentComments("");
    setAcknowledgedAt(null);
    setHandoffData(data);
    setStage("student");
  };

  const onAcknowledge = async () => {
    if (!handoffData) return;
    if (!studentSignature.trim()) {
      setWorkflowError("Please type your full name to acknowledge.");
      return;
    }

    setIsGeneratingPdf(true);
    setWorkflowError(null);
    const timestamp = new Date().toISOString();
    try {
      await triggerPdfDownload(
        handoffData,
        studentSignature.trim(),
        studentComments.trim(),
        timestamp,
      );
      setAcknowledgedAt(timestamp);
      setWorkflowMessage(
        "Acknowledgment complete. PDF generated for local save/print.",
      );
      setStage("complete");
    } catch {
      setWorkflowError("Unable to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const onStartNewEvaluation = () => {
    reset(defaultValues);
    setHandoffData(null);
    setStudentSignature("");
    setStudentComments("");
    setAcknowledgedAt(null);
    setWorkflowMessage(null);
    setWorkflowError(null);
    setStage("instructor");
  };

  if (stage === "student" && handoffData) {
    return (
      <section className="space-y-6">
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
          Device handoff mode is active. Instructor inputs are locked for student review.
        </div>
        <ReadOnlyEvaluation evaluation={handoffData} />
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Student Acknowledgment</h2>
          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Student Comments (optional)
            <textarea
              value={studentComments}
              onChange={(event) => setStudentComments(event.target.value)}
              className="min-h-24 rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
              aria-label="Student comments"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Type your full name as your digital signature
            <input
              value={studentSignature}
              onChange={(event) => setStudentSignature(event.target.value)}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
              aria-label="Student signature"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStage("instructor")}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-slate-800 hover:bg-slate-100"
            >
              <ArrowLeft size={16} />
              Back to Edit
            </button>
            <button
              type="button"
              onClick={onAcknowledge}
              disabled={isGeneratingPdf}
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              <UserRoundCheck size={16} />
              {isGeneratingPdf ? "Generating PDF..." : "I Acknowledge & Download PDF"}
            </button>
          </div>
          {workflowError ? <p className="text-sm text-red-700">{workflowError}</p> : null}
        </div>
      </section>
    );
  }

  if (stage === "complete" && handoffData && acknowledgedAt) {
    return (
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Evaluation Completed</h2>
        <p className="text-sm text-slate-700">{workflowMessage}</p>
        <p className="text-sm text-slate-700">
          Signed by <strong>{studentSignature.trim()}</strong> on{" "}
          {new Date(acknowledgedAt).toLocaleString("en-US", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })}
          .
        </p>
        {studentComments.trim() ? (
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <p className="text-sm font-semibold text-slate-900">Student Comments</p>
            <p className="mt-1 text-sm text-slate-700">{studentComments.trim()}</p>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              triggerPdfDownload(
                handoffData,
                studentSignature.trim(),
                studentComments.trim(),
                acknowledgedAt,
              )
            }
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
          >
            <FileDown size={16} />
            Download PDF Again
          </button>
          <button
            type="button"
            onClick={onStartNewEvaluation}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-slate-800 hover:bg-slate-100"
          >
            Start New Evaluation
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onPassToStudent)}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Program Information and Demographics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Course Number
            <select
              {...register("courseNumber")}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            >
              {COURSE_OPTIONS.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Date of Evaluation
            <input
              type="date"
              {...register("dateOfEvaluation")}
              min={minEvaluationDate}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            />
            {errors.dateOfEvaluation ? (
              <span className="text-sm text-red-700">{errors.dateOfEvaluation.message}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Milestone
            <select
              {...register("milestone")}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            >
              {MILESTONE_OPTIONS.map((milestone) => (
                <option key={milestone} value={milestone}>
                  {milestone}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Student Email
            <input
              type="email"
              {...register("studentEmail")}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            />
            {errors.studentEmail ? (
              <span className="text-sm text-red-700">{errors.studentEmail.message}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Student Last Name
            <input
              type="text"
              {...register("studentLastName")}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            />
            {errors.studentLastName ? (
              <span className="text-sm text-red-700">{errors.studentLastName.message}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-800">
            Student First Name
            <input
              type="text"
              {...register("studentFirstName")}
              className="rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
            />
            {errors.studentFirstName ? (
              <span className="text-sm text-red-700">{errors.studentFirstName.message}</span>
            ) : null}
          </label>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Professional and Behavioral Expectations
        </h2>
        <p className="text-sm text-slate-700">
          Ratings of 1-3 indicate the student needs improvement.
        </p>
        {METRIC_OPTIONS.map((metricKey) => (
          <Controller
            key={metricKey}
            name={`metrics.${metricKey}`}
            control={control}
            render={({ field }) => (
              <LikertScale
                id={metricKey}
                label={METRIC_LABELS[metricKey]}
                description={METRIC_DESCRIPTIONS[metricKey]}
                value={field.value}
                onChange={field.onChange}
                error={errors.metrics?.[metricKey]?.message}
              />
            )}
          />
        ))}
      </section>

      <section>
        <label className="flex flex-col gap-1 text-sm text-slate-800">
          Faculty Comments
          <textarea
            {...register("facultyComments")}
            className="min-h-28 rounded-md border border-slate-300 p-2 outline-none ring-sky-500 focus:ring-2"
          />
        </label>
        {errors.facultyComments ? (
          <span className="text-sm text-red-700">{errors.facultyComments.message}</span>
        ) : null}
      </section>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        <Send size={16} />
        {isSubmitting ? "Preparing..." : "Pass to Student for Review"}
      </button>
    </form>
  );
}
