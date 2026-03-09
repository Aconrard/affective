import Image from "next/image";

type HeaderProps = {
  subtitle?: string;
};

export function Header({ subtitle }: HeaderProps) {
  return (
    <header className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-teal-500 to-indigo-500" />
      <div className="space-y-3 p-5 md:p-6">
        <Image
          src="/northwell-health-logo.png"
          alt="Northwell Health"
          width={560}
          height={124}
          className="h-auto w-full max-w-[420px]"
          priority
        />
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">
          Northwell Health Emergency Medical Institute
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          Affective Domain Evaluation
        </h1>
        <p className="text-sm text-slate-700">
          {subtitle ??
            "Complete all fields and rate each professional and behavioral expectation from 1 to 5."}
        </p>
      </div>
    </header>
  );
}
