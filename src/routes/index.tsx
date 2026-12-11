import { useMemo } from "react";
import { createFileRoute, stripSearchParams, useNavigate } from "@tanstack/react-router";
import { exams } from "../data/exams.js";
import { DEFAULT_SEARCH, cleanSearch, validateSearch, type ExamSearch } from "../lib/search.js";
import { Hero } from "../components/app/hero.js";
import { ExamCard } from "../components/app/exam-card.js";
import { ExamRandomizer } from "../components/app/exam-random.js";
import { FiltersBar, SetupBlock, ZipBlock } from "../components/app/filters.js";
import { countByKind, EXAM_KINDS, filterByKind } from "../lib/exam-kind.js";
import { Button } from "../components/ui/button.js";

/* Liczebniki po polsku: 1 arkusz, 2–4 arkusze, 5+ arkuszy (z wyjątkami 12–14). */
function pluralArkusze(n: number): string {
  if (n === 1) return "arkusz";
  if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return "arkusze";
  return "arkuszy";
}

const years = [...new Set(exams.map((exam) => exam.year))].sort((a, b) => b - a);

function HomePage() {
  const search = Route.useSearch();
  const { q, year, session, kind } = search;
  const navigate = useNavigate({ from: Route.fullPath });

  const setSearch = (patch: Partial<ExamSearch>) => {
    navigate({
      search: (prev) => cleanSearch({ ...prev, ...patch }),
      resetScroll: false,
      replace: patch.q !== undefined,
    });
  };
  const clear = () => navigate({ search: DEFAULT_SEARCH, resetScroll: false });

  const matches = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/);
    return exams.filter((exam) => {
      if (year !== "all" && String(exam.year) !== year) return false;
      if (session !== "all" && exam.session !== session) return false;
      const text = [exam.title, exam.topic, exam.subtitle, ...exam.tech, exam.plan.opis].join(" ").toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  }, [q, year, session]);
  const counts = { all: matches.length, ...countByKind(matches) };
  const filtered = filterByKind(matches, kind);

  return (
    <>
      <Hero title="Arkusze praktyczne" description={`Technik programista · INF.04 · ${years.at(-1)}–${years[0]}`}>
        <ExamRandomizer search={search} pool={filtered} />
      </Hero>
      <div className="grid min-w-0 gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8">
        <FiltersBar search={search} years={years} onPatch={setSearch} onClear={clear} />
        <section className="min-w-0" aria-label="Katalog arkuszy">
          <h2 className="sr-only">Wybierz arkusz</h2>
          <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-linia bg-muted p-1 sm:grid-cols-4" role="group" aria-label="Rodzaj aplikacji">
            {EXAM_KINDS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={kind === id}
                onClick={() => setSearch({ kind: id })}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-medium text-grafit transition-colors hover:text-atrament aria-pressed:bg-kartka aria-pressed:text-urzad aria-pressed:shadow-sm"
              >
                {label}
                <span className="font-mono text-xs">{counts[id]}</span>
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">{filtered.length} {pluralArkusze(filtered.length)}</p>
          <div className="grid gap-3" id="grid">
            {filtered.map((exam, index) => (
              <ExamCard key={exam.id} exam={exam} index={index} search={search} />
            ))}
          </div>
          {!filtered.length && (
            <div className="rounded-xl border border-linia bg-kartka px-4 py-12 text-center">
              <p className="mb-4 text-grafit">Żaden arkusz nie pasuje do tych filtrów.</p>
              <Button variant="outline" onClick={clear}>Wyczyść filtry</Button>
            </div>
          )}
        </section>
      </div>
      <ZipBlock exams={exams} />
      <SetupBlock />
    </>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
  validateSearch,
  head: () => ({
    meta: [
      { title: "Arkusze INF.04 — egzamin praktyczny technika programisty (2021–2026)" },
      {
        name: "description",
        content:
          "Spis arkuszy egzaminu zawodowego INF.04 (technik programista, część praktyczna) z lat 2021–2026. Podgląd PDF, załączniki i kryteria oceniania R1–R4.",
      },
    ],
  }),
  search: {
    middlewares: [stripSearchParams(DEFAULT_SEARCH)],
  },
});
