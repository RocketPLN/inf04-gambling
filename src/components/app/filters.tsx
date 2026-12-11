import { useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input.js";
import type { Exam } from "@/data/exams.js";
import { isDefaultSearch, type ExamSearch } from "@/lib/search.js";
import { cn } from "@/lib/utils.js";

const TECH_TAGS = ["React", "Angular", "WPF", "Android", "MAUI", "C#", "C++", "Java", "Python"];
const SESSIONS = [["all", "Obie sesje"], ["styczeń", "Styczeń"], ["czerwiec", "Czerwiec"]] as const;
const CARD = "border-b border-linia pb-4";
const optionClass = "min-h-10 cursor-pointer rounded-lg border border-linia px-3 text-sm transition-colors hover:border-urzad aria-pressed:border-urzad aria-pressed:bg-urzad-tlo aria-pressed:font-semibold aria-pressed:text-urzad";

interface FiltersBarProps {
  search: ExamSearch;
  years: number[];
  onPatch: (patch: Partial<ExamSearch>) => void;
  onClear: () => void;
}

export function FiltersBar({ search, years, onPatch, onClear }: FiltersBarProps) {
  const [expanded, setExpanded] = useState(false);
  const { q, year, session } = search;
  return (
    <aside className="min-w-0 self-start rounded-xl border border-linia bg-kartka p-4 sm:p-5 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-2rem)] lg:overflow-y-auto">
      <div className="flex items-center justify-between gap-2">
        <h2 className="hidden items-center gap-2 text-lg font-semibold lg:flex">
          <SlidersHorizontal className="size-4.5 text-urzad" aria-hidden="true" /> Filtry
        </h2>
        <button
          type="button"
          className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold lg:hidden"
          aria-expanded={expanded}
          aria-controls="catalog-filters"
          onClick={() => setExpanded(!expanded)}
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filtry{year !== "all" && ` · ${year}`}{session !== "all" && ` · ${session}`}
          <ChevronDown className={cn("size-4", expanded && "rotate-180")} aria-hidden="true" />
        </button>
        {!isDefaultSearch(search) && (
          <button type="button" className="cursor-pointer text-sm font-medium text-urzad hover:underline" onClick={onClear}>
            Wyczyść<span className="sr-only"> filtry</span>
          </button>
        )}
      </div>
      <div className="relative mt-2 flex items-center lg:mt-4">
        <Search className="pointer-events-none absolute left-3 size-4 text-grafit" aria-hidden="true" />
        <Input
          aria-label="Szukaj arkusza"
          placeholder="Szukaj arkusza…"
          value={q}
          onChange={(event) => onPatch({ q: event.target.value })}
          className="min-h-11 border-linia bg-papier/60 pr-10 pl-10"
        />
        {q && (
          <button className="absolute right-0 grid size-11 cursor-pointer place-items-center text-grafit hover:text-urzad"
            onClick={() => onPatch({ q: "" })} aria-label="Wyczyść pole szukania">
            <X className="size-4" />
          </button>
        )}
      </div>
      <div id="catalog-filters" className={cn("mt-5 gap-5 sm:grid-cols-2 lg:grid lg:grid-cols-1", expanded ? "grid" : "hidden")}>
        <fieldset>
          <legend className="mb-2.5 text-sm font-semibold">Rok egzaminu</legend>
          <div className="grid grid-cols-3 gap-2">
            {years.map((value) => (
              <button key={value} type="button" className={cn(optionClass, "font-mono")}
                aria-pressed={year === String(value)}
                onClick={() => onPatch({ year: year === String(value) ? "all" : String(value) })}>
                {value}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1 text-sm font-semibold">Sesja</legend>
          {SESSIONS.map(([value, label]) => (
            <label key={value} className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm hover:text-urzad">
              <input type="radio" name="session" className="size-4 accent-urzad" checked={session === value}
                onChange={() => onPatch({ session: value })} />
              {label}
            </label>
          ))}
        </fieldset>
        <fieldset className="col-span-full border-t border-linia">
          <legend className="float-left mb-3 w-full pt-5 text-sm font-semibold">Technologia</legend>
          <div className="flex clear-both flex-wrap gap-2">
            {TECH_TAGS.map((tag) => (
              <button key={tag} type="button" className={cn(optionClass, "min-h-9 px-2.5 text-[13px]")}
                aria-pressed={q === tag} onClick={() => onPatch({ q: q === tag ? "" : tag })}>
                {tag}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}

export function ZipBlock({ exams }: { exams: Exam[] }) {
  const withZip = exams.filter((e): e is Exam & { zipZalaczniki: string } => e.zipZalaczniki !== null);
  return (
    <div className={cn("mt-5", CARD)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-linia px-4 py-2.5">
        <h2 className="m-0 text-sm font-semibold tracking-tight text-atrament">Załączniki do arkuszy</h2>
        <span className="font-mono text-[11px] text-grafit">{withZip.length} plików</span>
      </div>
      <div className="px-4 py-3.5">
        <p className="m-0 text-sm text-grafit">
          Arkusze dostarczone wraz z zestawem plików do pobrania:
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {withZip.map((e) => (
            <a
              key={e.id}
              href={e.zipZalaczniki}
              download
              className="inline-flex items-center rounded-full border border-linia bg-kartka px-3 py-1.5 text-[12px] text-atrament hover:border-grafit hover:bg-muted"
            >
              Pobierz załączniki: {e.session} {e.year} {e.title.match(/\(zad\. \d+\)/)?.[0]}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SetupBlock() {
  return (
    <div className="mt-5 rounded-lg border border-dashed border-linia bg-papier px-4 py-3">
      <p className="m-0 max-w-[80ch] text-[12.5px] leading-relaxed text-grafit">
        Pliki arkuszy pochodzą z CKE i są serwowane z magazynu zdalnego. Lokalną kopię do
        komputerów deweloperskich uzupełnia skrypt{" "}
        <code className="font-mono text-[12px] text-atrament">pnpm setup</code> do katalogu{" "}
        <code className="font-mono text-[12px] text-atrament">/pdfs/</code>.
      </p>
    </div>
  );
}
