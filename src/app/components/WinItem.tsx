// components/WinItem.tsx
import type { Win } from "@/types/types";
import { formatDateOrTime } from "@/lib/date";

interface Props {
  win: Win;
  isJustAdded: boolean;
  onRemove: (id: string) => void;
}

export default function WinItem({ win, isJustAdded, onRemove }: Props) {
  return (
    <li
      className={[
        "group flex items-center gap-3 rounded-lg border px-3 py-2",
        "bg-white transition hover:shadow-sm hover:border-slate-300",
        isJustAdded ? "animate-slideIn" : "",
      ].join(" ")}
    >
      {/* content */}
      <div className="flex-1 flex items-center gap-2 min-w-0">
        <span className="font-medium truncate">{win.text}</span>
        <span className="mx-1 text-sky-600">•</span>
        <time
          title={win.at.toLocaleString()}
          className="text-xs text-slate-500 shrink-0"
        >
          {formatDateOrTime(win.at)}
        </time>
      </div>

      {/* delete */}
      <button
        type="button"
        title="Remove"
        aria-label="Remove win"
        onClick={() => onRemove(win.id)}
        className={[
          "ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity",
        ].join(" ")}
      >
        ×
      </button>
    </li>
  );
}
