import { EvaluationForm } from "@/components/EvaluationForm";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6 md:p-10">
        <Header />
        <EvaluationForm />
      </main>
    </div>
  );
}
