import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Same Device Workflow",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AcknowledgePage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <Header subtitle="This deployment uses the same-device handoff workflow with local PDF generation." />
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">No Token Link Required</h2>
        <p className="mt-2 text-sm text-slate-700">
          Student acknowledgment now happens directly on the main evaluation screen
          after the instructor clicks <strong>Pass to Student for Review</strong>.
        </p>
      </section>
    </main>
  );
}
