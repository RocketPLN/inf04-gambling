import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import type { Exam } from "@/data/exams.js";
import type { ExamSearch, SessionFilter, YearFilter } from "@/lib/search.js";
import { cn } from "@/lib/utils";

const TECH_TAGS = ["React", "WPF", "PHP", "C#", "Python", "Android", "MAUI"];

const CARD = "border-b border-linia pb-4";

export interface FiltersBarProps {
  q: string;
  year: YearFilter;
  session: SessionFilter;
  years: number[];
  onPatch: (patch: Partial<ExamSearch>) => void;
  onClear: () => void;
}

export function FiltersBar({ q, year, session, years, onPatch, onClear }: FiltersBarProps) {
  return (
    <div className={cn("space-y-2", CARD)}>
      <div className="grid min-w-0 grid-cols-2 gap-2 lg:grid-cols-1">
        <div className="relative col-span-full flex min-w-0 items-center">
          <Search className="absolute left-2.5 z-[2] size-4 text-grafit" strokeWidth={2} />
          <Input
            aria-label="Szukaj"
            placeholder="Szukaj arkusza"
            value={q}
            onChange={(e) => onPatch({ q: e.target.value })}
            className="w-full min-w-0 pl-9 pr-9"
          />
          {q && (
            <button
              className="absolute right-1.5 grid size-7 cursor-pointer place-items-center rounded-sm border border-linia bg-kartka text-grafit hover:border-atrament hover:text-atrament"
              onClick={() => onPatch({ q: "" })}
              aria-label="Wyczyść pole szukania"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        <Select value={String(year)} onValueChange={(v) => onPatch({ year: v })}>
          <SelectTrigger className="w-full min-w-0" aria-label="Rok">
            <SelectValue>{year === "all" ? "Wszystkie lata" : year}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Rok: wszystkie</SelectItem>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={session} onValueChange={(v) => {
          if (v === "all" || v === "styczeń" || v === "czerwiec") onPatch({ session: v });
        }}>
          <SelectTrigger className="w-full min-w-0" aria-label="Sesja">
            <SelectValue>{session === "all" ? "Obie sesje" : session === "styczeń" ? "Styczeń" : "Czerwiec"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Sesja: obie</SelectItem>
            <SelectItem value="styczeń">Styczeń</SelectItem>
            <SelectItem value="czerwiec">Czerwiec</SelectItem>
          </SelectContent>
        </Select>
        {(q || year !== "all" || session !== "all") && (
          <Button variant="ghost" size="sm" onClick={onClear} className="col-span-full justify-self-start">Wyczyść filtry</Button>
        )}
      </div>
    </div>
  );
}

export function TechTags({ active, onToggle }: { active: string; onToggle: (tag: string) => void }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtruj według technologii">
      <span className="mr-1 w-full text-xs font-medium text-grafit">Technologia</span>
      {TECH_TAGS.map((t) => (
        <button
          key={t}
          onClick={() => onToggle(t)}
          aria-pressed={active === t}
          className={cn(
            "cursor-pointer rounded-sm border px-2 py-1 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-urzad",
            active === t
              ? "border-atrament bg-atrament text-kartka"
              : "border-linia bg-kartka text-grafit hover:border-grafit hover:text-atrament"
          )}
        >
          {t}
        </button>
      ))}
    </div>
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
              Pobierz załączniki: {e.session} {e.year}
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
