// useWins.ts
import { useEffect, useState, useRef } from "react";
import type { Win, WinDTO } from "@/types/types";

const STORAGE_KEY = "wins";

export function useWins() {
  // load once from localStorage
  const [wins, setWins] = useState<Win[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as WinDTO[]) : [];
      return parsed.map((w) => ({ ...w, at: new Date(w.at) })); // WinDTO -> Win
    } catch {
      return [];
    }
  });

  // track most recently added for slide-in animation
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const UNDO_MS = 5000;
  const undoTimerRef = useRef<number | null>(null);
  const undoDeadlineRef = useRef<number | null>(null);
  const undoRemainingRef = useRef<number>(0);
  const [lastRemoved, setLastRemoved] = useState<{
    win: Win;
    index: number;
  } | null>(null);
  const canUndo = !!lastRemoved;

  // persist when wins change
  useEffect(() => {
    try {
      const dto: WinDTO[] = wins.map((w) => ({ ...w, at: w.at.toISOString() }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dto));
    } catch {
      /* ignore storage errors */
    }
  }, [wins]);

  const addWin = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newWin: Win = {
      id: crypto.randomUUID(),
      text: trimmed,
      at: new Date(),
    };

    setWins((prev) => [newWin, ...prev]);
    setLastAddedId(newWin.id);
  };

  const removeWin = (id: string) => {
    setWins((prev) => {
      const idx = prev.findIndex((w) => w.id === id);
      if (idx < 0) return prev;
      setLastRemoved({ win: prev[idx], index: idx }); // stash for undo
      const next = prev.filter((w) => w.id !== id);
      // start/reset timer
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      undoRemainingRef.current = UNDO_MS;
      undoDeadlineRef.current = Date.now() + UNDO_MS;
      undoTimerRef.current = window.setTimeout(
        () => setLastRemoved(null),
        UNDO_MS,
      );
      return next;
    });
  };

  const undoRemove = () => {
    if (!lastRemoved) return;
    const { win, index } = lastRemoved;
    setWins((prev) => {
      const copy = [...prev];
      copy.splice(index, 0, win); // restore original position
      return copy;
    });
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = null;
    undoDeadlineRef.current = null;
    undoRemainingRef.current = 0;
    setLastRemoved(null);
  };

  const pauseUndo = () => {
    if (!undoDeadlineRef.current) return;
    const left = Math.max(0, undoDeadlineRef.current - Date.now());
    undoRemainingRef.current = left;
    clearTimeout(undoTimerRef.current!);
    undoTimerRef.current = null;
    undoDeadlineRef.current = null;
  };

  const resumeUndo = () => {
    if (undoTimerRef.current || undoRemainingRef.current <= 0) return;
    const left = undoRemainingRef.current;
    undoDeadlineRef.current = Date.now() + left;
    undoTimerRef.current = window.setTimeout(() => setLastRemoved(null), left);
  };

  return {
    wins,
    addWin,
    lastAddedId,
    removeWin,
    undoRemove,
    canUndo,
    pauseUndo,
    resumeUndo,
    lastRemoved,
  };
}
