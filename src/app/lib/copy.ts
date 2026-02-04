// copy into, say, lib/copy.ts
import { type ViewFilter } from "@/types/types";

export const EMPTY_MSGS: Record<ViewFilter, string[]> = {
  All: [
    "🤔 Still waiting for that first win…",
    "🪄 Nothing yet — conjure a tiny victory?",
    "🧃 No sips of success… take one now!",
    "🦝 Your raccoon brain hasn’t hoarded any wins yet…",
    "🎯 No dings, no pings, no wins time to log one!",
    "🍕 Still hungry? Add your first slice of success.",
  ],
  Today: [
    "😴 Nothing to brag about today… yet!",
    "🌱 Plant a small win and watch it grow!",
    "☕ Caffeine needed: no wins today yet.",
    "🕓 Tick-tock… you still have time to log a win!",
    "🌞 Morning glory? Evening sparkle? Let’s see one.",
    "📸 Snap a quick victory — even finishing lunch counts.",
  ],
  "This Week": [
    "🫠 Slow week? Your wins are hiding…",
    "📅 Calendar’s quiet add a bright spot.",
    "🚀 Wins don’t log themselves — add one!",
    "🛠️ Build a streak, one little victory at a time.",
    "🐢 Steady wins the race, but zero wins log no race.",
  ],
  Older: [
    "🗿 No ancient victories in the archives.",
    "🗂️ Nothing in the vault. Fresh starts rock.",
    "🗿 The ancient archives are empty — time to make history.",
    "🕰️ No dusty wins here yet. Start your legacy.",
    "📜 Future you will want to look back… log something now.",
    "🏛️ No monuments yet, but you can start stacking stones.",
  ],
};

export const PROMPTS: string[] = [
  "What made you smile today? 😊",
  "Tiny win you’re proud of?",
  "Something you moved forward?",
  "One small step you took?",
  "A micro-victory you finished?",
  "What’s worth a high-five? 🙌",
  "Captured a moment of progress?",
  "Name one thing you did.",
];

// lib/copy.ts
export function emptyMessage(filter: ViewFilter, seed?: number) {
  const pool = EMPTY_MSGS[filter];
  if (!pool?.length) return "—";
  // deterministic-ish pick if you pass a seed (e.g., day number)
  const idx =
    seed != null ? seed % pool.length : Math.floor(Math.random() * pool.length);
  return pool[idx];
}
