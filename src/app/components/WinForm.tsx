// components/TodoForm.tsx
import { useState, useRef } from "react";
import { PROMPTS } from "@/lib/copy";

interface Props {
  onAdd: (text: string) => void;
}

export default function WinForm({ onAdd }: Props) {
  const [text, setText] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={PROMPTS[Math.floor(Math.random() * PROMPTS.length)]}
        className="flex-1 min-w-0 rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400"
        onKeyDown={(event) => {
          if (event.key === "Enter") submit();
          if (event.key === "Escape") setText("");
        }}
        autoFocus
      />

      <button
        onClick={submit}
        type="button"
        className="rounded-lg bg-sky-600 px-4 py-2 text-white font-medium hover:bg-sky-700 active:scale-95 transition"
      >
        Add Win
      </button>
    </div>
  );
}
