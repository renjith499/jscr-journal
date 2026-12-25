"use client";
import { useState } from "react";

export function PrecisionField({ label, value, onChange, min, max, normalize, fallback }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <input type="number" min={min} max={max} step={1}
        value={editing ? draft : value}
        onFocus={() => { setDraft(String(value)); setEditing(true); }}
        onChange={event => {
          const next = event.target.value;
          setDraft(next);
          if (next !== "" && Number.isInteger(Number(next)) && Number(next) >= min && Number(next) <= max)
            onChange(normalize(next, fallback));
        }}
        onBlur={() => { onChange(normalize(draft === "" ? value : draft, fallback)); setEditing(false); }}
        className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950" />
    </label>
  );
}
