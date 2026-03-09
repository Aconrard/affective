"use client";

type LikertScaleProps = {
  id: string;
  label: string;
  description: string;
  value?: number;
  onChange: (value: number) => void;
  error?: string;
};

export function LikertScale({
  id,
  label,
  description,
  value,
  onChange,
  error,
}: LikertScaleProps) {
  return (
    <fieldset className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
      <legend className="px-1 font-semibold text-slate-900">{label}</legend>
      <p className="mb-3 text-sm text-slate-700">{description}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={`${label} rating`}>
        {[1, 2, 3, 4, 5].map((rating) => (
          <label
            key={`${id}-${rating}`}
            htmlFor={`${id}-${rating}`}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-sm ${
              value === rating
                ? "border-sky-600 bg-sky-600 text-white"
                : "border-slate-300 bg-white text-slate-800"
            }`}
          >
            <input
              id={`${id}-${rating}`}
              name={id}
              type="radio"
              value={rating}
              checked={value === rating}
              onChange={() => onChange(rating)}
              className="h-4 w-4 accent-sky-700"
            />
            {rating}
          </label>
        ))}
      </div>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </fieldset>
  );
}
