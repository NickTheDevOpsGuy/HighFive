import { useState } from "react";
import { useWins } from "./hooks/useWins";
import WinForm from "./components/WinForm";
import WinList from "./components/WinList";
import FilterBar from "./components/FilterBar";
import type { ViewFilter } from "./types/types";
import { isToday, isThisWeek, isOlder, formatSince } from "@/lib/date";
import { fireConfetti } from "@/lib/confetti";

export default function HighFiveApp() {
  const {
    wins,
    addWin,
    removeWin,
    lastAddedId,
    canUndo,
    undoRemove,
    pauseUndo,
    resumeUndo,
    lastRemoved,
  } = useWins();
  const [filter, setFilter] = useState<ViewFilter>("All");

  const counts = {
    All: wins.length,
    Today: wins.filter((w) => isToday(w.at)).length,
    "This Week": wins.filter((w) => isThisWeek(w.at) && !isToday(w.at)).length,
    Older: wins.filter((w) => isOlder(w.at)).length,
  };

  const last = wins[0]; // newest-first
  const lastSince = last ? formatSince(last.at) : null;

  const handleAddWin = (text: string) => {
    // check BEFORE adding
    const firstForToday = wins.every((w) => !isToday(w.at));
    addWin(text);
    if (firstForToday) {
      fireConfetti(); // 🎉
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-lg p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          🙏 High-Five (Wins Journal)
        </h1>
        <header className="mb-4 flex items-baseline justify-between gap-2">
          {lastSince && (
            <span className="text-sm font-medium text-sky-600">
              Last win: {lastSince} ⏱️
            </span>
          )}
        </header>
        <div className="pb-3 border-b">
          <WinForm onAdd={handleAddWin} />
        </div>
        <div className="pt-3 pb-2">
          <FilterBar value={filter} onChange={setFilter} counts={counts} />
        </div>
        <WinList
          wins={wins}
          filter={filter}
          lastAddedId={lastAddedId}
          onRemove={removeWin}
          canUndo={canUndo}
          onUndo={undoRemove}
          onPauseUndo={pauseUndo}
          onResumeUndo={resumeUndo}
          lastRemoved={lastRemoved}
        />
      </div>
    </div>
  );
}
