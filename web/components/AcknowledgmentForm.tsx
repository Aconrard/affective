"use client";

import { useState } from "react";

type AcknowledgmentFormProps = {
  originalToken: string;
};

type AckResponse = {
  message: string;
};

export function AcknowledgmentForm({ originalToken }: AcknowledgmentFormProps) {
  const [studentSignature, setStudentSignature] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!studentSignature.trim()) {
      setError("Please type your full name to acknowledge.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/acknowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalToken,
          studentSignature: studentSignature.trim(),
          timestamp: new Date().toISOString(),
        }),
      });

      const payload = (await response.json()) as AckResponse;
      if (!response.ok) {
        setError(payload.message ?? "Unable to submit acknowledgment.");
        return;
      }

      setSuccess(payload.message);
      setStudentSignature("");
    } catch {
      setError("Unable to submit acknowledgment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-slate-900">Student Acknowledgment</h2>
      <label className="flex flex-col gap-1 text-sm text-slate-800">
        Type your full name as your digital signature
        <input
          value={studentSignature}
          onChange={(event) => setStudentSignature(event.target.value)}
          className="rounded-md border border-slate-300 p-2"
          aria-label="Student signature"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Submitting..." : "I Acknowledge"}
      </button>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {success ? (
        <p className="text-sm font-semibold text-green-700">
          {success} You may close this window.
        </p>
      ) : null}
    </form>
  );
}
