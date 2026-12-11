import type { ExamSession } from "../data/exams.js";
import { EXAM_KINDS, type ExamKindFilter } from "./exam-kind.js";

export type YearFilter = string;
export type SessionFilter = ExamSession | "all";

export interface ExamSearch {
  kind: ExamKindFilter;
  q: string;
  year: YearFilter;
  session: SessionFilter;
}

export const DEFAULT_SEARCH: ExamSearch = {
  kind: "all",
  q: "",
  year: "all",
  session: "all",
};

export function validateSearch(search: Record<string, unknown>): ExamSearch {
  // Parser search-paramów JSON-uje wartości liczbowe (year=2026 → 2026:number),
  // więc poza stringami przyjmujemy też liczby i zwracamy je jako string.
  const q = typeof search.q === "string" || typeof search.q === "number" ? String(search.q) : DEFAULT_SEARCH.q;
  const year =
    typeof search.year === "string" || typeof search.year === "number"
      ? String(search.year)
      : DEFAULT_SEARCH.year;
  const session =
    search.session === "styczeń" || search.session === "czerwiec"
      ? search.session
      : DEFAULT_SEARCH.session;
  const kind = EXAM_KINDS.find(({ id }) => id === search.kind)?.id ?? "all";
  return { q, year, session, kind };
}

export function isDefaultSearch(search: Partial<ExamSearch>): boolean {
  return (
    (search.kind ?? DEFAULT_SEARCH.kind) === DEFAULT_SEARCH.kind &&
    (search.q ?? DEFAULT_SEARCH.q) === DEFAULT_SEARCH.q &&
    (search.year ?? DEFAULT_SEARCH.year) === DEFAULT_SEARCH.year &&
    (search.session ?? DEFAULT_SEARCH.session) === DEFAULT_SEARCH.session
  );
}

// Zwraca pełny obiekt search z domyślnymi uzupełnionymi. Middleware
// stripSearchParams(DEFAULT_SEARCH) na routach i tak wycina domyślne z URL,
// więc efekt jest identyczny jak "tylko zmienione parametry", a typ Link/navigate
// wymaga pełnego ExamSearch (Partial ani {} nie przechodzą).
export function cleanSearch(search: Partial<ExamSearch>): ExamSearch {
  return validateSearch({ ...search });
}
