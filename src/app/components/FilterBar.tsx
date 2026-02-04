// components/FilterBar.tsx
import { VIEW_FILTER_OPTIONS, type ViewFilter } from "@/types/types";

interface Props {
  value: ViewFilter;
  onChange: (f: ViewFilter) => void;
  counts: Record<ViewFilter, number>;
}

export default function FilterBar({ value, onChange, counts }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <span className="text-sm text-slate-600">Filter:</span>
      {VIEW_FILTER_OPTIONS.map((opt) => {
        const isActive = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={[
              "text-sm rounded-full px-3 py-1 border transition inline-flex items-center gap-1.5",
              isActive
                ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50",
            ].join(" ")}
          >
            <span>{opt}</span>
            <span
              aria-hidden
              className={[
                "ml-0.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center",
                "rounded-full text-[11px] font-semibold leading-none",
                isActive
                  ? "bg-white/25 text-white" // bright on active
                  : "bg-slate-200 text-slate-700", // darker on inactive
              ].join(" ")}
            >
              {counts[opt]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
