import type { Metadata } from "next";
import { AcknowledgmentForm } from "@/components/AcknowledgmentForm";
import { ReadOnlyEvaluation } from "@/components/ReadOnlyEvaluation";
import { verifyEvaluationToken } from "@/lib/jwt";

export const metadata: Metadata = {
  title: "Acknowledge Evaluation",
  robots: {
    index: false,
    follow: false,
  },
};

type AcknowledgePageProps = {
  searchParams: Promise<{ token?: string }>;
};

export default async function AcknowledgePage({
  searchParams,
}: AcknowledgePageProps) {
  const { token } = await searchParams;
  const safeToken = token?.trim();

  if (!safeToken) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
          Link expired or invalid.
        </p>
      </main>
    );
  }

  let evaluation;
  try {
    evaluation = verifyEvaluationToken(safeToken);
  } catch {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <p className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
          Link expired or invalid.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
      <ReadOnlyEvaluation evaluation={evaluation} />
      <AcknowledgmentForm originalToken={safeToken} />
    </main>
  );
}
