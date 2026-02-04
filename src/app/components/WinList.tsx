// WinList.tsx
import { useAutoAnimate } from "@formkit/auto-animate/react";
import WinItem from "@components/WinItem";
import type { Win, ViewFilter } from "@/types/types";
import { isToday, isThisWeek, isOlder } from "@/lib/date";
import { emptyMessage } from "@/lib/copy";

interface Props {
  wins: Win[];
  filter: ViewFilter;
  lastAddedId: string | null;
  onRemove: (id: string) => void;
  canUndo: boolean;
  onUndo: () => void;
  onPauseUndo: () => void;
  onResumeUndo: () => void;
  lastRemoved: { win: Win; index: number } | null;
}

export default function WinList({
  wins,
  filter,
  lastAddedId,
  onRemove,
  canUndo,
  onUndo,
  onPauseUndo,
  onResumeUndo,
  lastRemoved,
}: Props) {
  const [listRef] = useAutoAnimate<HTMLUListElement>({ duration: 200 });

  // NOTE: filter values must match your union: 'All' | 'Today' | 'ThisWeek' | 'Older'
  const visible = wins.filter((w) => {
    switch (filter) {
      case "Today":
        return isToday(w.at);
      case "This Week":
        return !isToday(w.at) && isThisWeek(w.at); // avoid double-counting today
      case "Older":
        return isOlder(w.at);
      case "All":
      default:
        return true;
    }
  });

  const sorted = [...visible].sort((a, b) => b.at.getTime() - a.at.getTime());

  return (
    <>
      {canUndo && lastRemoved && (
        <div
          role="alert"
          aria-live="polite"
          tabIndex={0}
          onMouseEnter={onPauseUndo}
          onMouseLeave={onResumeUndo}
          onFocus={onPauseUndo}
          onBlur={onResumeUndo}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg flex gap-3 items-center"
        >
          <span className="truncate max-w-[60vw]">
            “{lastRemoved.win.text}” removed.
          </span>
          <button
            type="button"
            className="underline hover:text-sky-300"
            onClick={onUndo}
          >
            Undo
          </button>
        </div>
      )}
      <ul ref={listRef} className="space-y-3">
        {sorted.map((w) => (
          <WinItem
            key={w.id}
            win={w}
            isJustAdded={lastAddedId === w.id}
            onRemove={onRemove}
          />
        ))}
      </ul>
      {sorted.length === 0 && (
        <p className="mt-6 text-sm text-slate-500">
          {emptyMessage(filter, new Date().getDate())}
        </p>
      )}
    </>
  );
}
