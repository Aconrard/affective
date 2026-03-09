"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Send } from "lucide-react";
import {
  COURSE_OPTIONS,
  evaluationSchema,
  METRIC_DESCRIPTIONS,
  METRIC_LABELS,
  METRIC_OPTIONS,
  MILESTONE_OPTIONS,
  type EvaluationData,
} from "@/lib/evaluation-schema";
import { LikertScale } from "@/components/LikertScale";

type EvaluateApiResponse = {
  message: string;
  acknowledgeUrl?: string;
};

export function EvaluationForm() {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [acknowledgeUrl, setAcknowledgeUrl] = useState<string | null>(null);

  const defaultValues = useMemo<EvaluationData>(
    () => ({
      courseNumber: COURSE_OPTIONS[0],
      dateOfEvaluation: "",
      milestone: MILESTONE_OPTIONS[0],
      studentLastName: "",
      studentFirstName: "",
      studentEmail: "",
      metrics: {
        integrity: 1,
        compassion: 1,
        accountability: 1,
        respect: 1,
        empathy: 1,
        selfMotivation: 1,
        appearancePersonalHygiene: 1,
        selfConfidence: 1,
      },
      facultyComments: "",
    }),
    [],
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EvaluationData>({
    resolver: zodResolver(evaluationSchema),
    defaultValues,
  });

  const onSubmit = async (data: EvaluationData) => {
    setServerMessage(null);
    setServerError(null);
    setAcknowledgeUrl(null);

    const response = await fetch("/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = (await response.json()) as EvaluateApiResponse;
    if (!response.ok) {
      setServerError(payload.message ?? "Unable to submit evaluation.");
      return;
    }

    setServerMessage(payload.message);
    setAcknowledgeUrl(payload.acknowledgeUrl ?? null);
    reset(defaultValues);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
    >
      <section className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-slate-800">
          Course Number
          <select {...register("courseNumber")} className="rounded-md border border-slate-300 p-2">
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
            className="rounded-md border border-slate-300 p-2"
          />
          {errors.dateOfEvaluation ? (
            <span className="text-sm text-red-700">{errors.dateOfEvaluation.message}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1 text-sm text-slate-800">
          Milestone
          <select {...register("milestone")} className="rounded-md border border-slate-300 p-2">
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
            className="rounded-md border border-slate-300 p-2"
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
            className="rounded-md border border-slate-300 p-2"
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
            className="rounded-md border border-slate-300 p-2"
          />
          {errors.studentFirstName ? (
            <span className="text-sm text-red-700">{errors.studentFirstName.message}</span>
          ) : null}
        </label>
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
            className="min-h-28 rounded-md border border-slate-300 p-2"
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
        {isSubmitting ? "Submitting..." : "Submit Evaluation"}
      </button>

      {serverError ? <p className="text-sm text-red-700">{serverError}</p> : null}
      {serverMessage ? <p className="text-sm text-green-700">{serverMessage}</p> : null}
      {acknowledgeUrl ? (
        <p className="break-all text-sm text-slate-700">
          Acknowledge URL:{" "}
          <a className="text-blue-700 underline" href={acknowledgeUrl}>
            {acknowledgeUrl}
          </a>
        </p>
      ) : null}
    </form>
  );
}
