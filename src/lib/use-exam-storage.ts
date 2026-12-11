import { useState } from "react";
import { useHydrated } from "@tanstack/react-router";

// The exam route keys its tools by exam id. Keep the server and hydration snapshots empty.
export function useExamStorage(key: string) {
  const hydrated = useHydrated();
  const [entry, setEntry] = useState(() => {
    if (typeof window === "undefined") return { value: "", saved: true };
    try {
      return { value: window.localStorage.getItem(key) ?? "", saved: true };
    } catch {
      return { value: "", saved: false };
    }
  });

  function save(value: string) {
    try {
      window.localStorage.setItem(key, value);
      setEntry({ value, saved: true });
    } catch {
      setEntry({ value, saved: false });
    }
  }

  return { value: hydrated ? entry.value : "", saved: !hydrated || entry.saved, save };
}

function readCriteria(value: string): Record<string, boolean> {
  const checked: Record<string, boolean> = {};
  if (!value) return checked;
  try {
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return checked;
    for (const [key, state] of Object.entries(parsed)) {
      // Older versions stored a hex color for checked criteria.
      if (key.startsWith("kryterium:") && (state === true || (typeof state === "string" && /^#[0-9a-f]{6}$/i.test(state)))) {
        checked[key] = true;
      }
    }
  } catch {
    return {};
  }
  return checked;
}

export function useCriteria(examId: string) {
  const { value, saved, save } = useExamStorage(`inf04.mark.${examId}`);
  const checked = readCriteria(value);

  function isChecked(code: string) {
    return Boolean(checked[`kryterium:${code}`]);
  }

  function toggleCriterion(code: string) {
    const key = `kryterium:${code}`;
    const next = { ...checked };
    if (next[key]) delete next[key];
    else next[key] = true;
    save(JSON.stringify(next));
  }

  return { isChecked, toggleCriterion, saved };
}
