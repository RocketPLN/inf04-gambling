import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { exams, type Exam } from "@/data/exams.js";
import { EXAM_KINDS, drawRandom, filterByKind, getExamKind, type ExamKindFilter } from "@/lib/exam-kind.js";
import type { ExamSearch } from "@/lib/search.js";

export interface ExamRandomizerProps {
  search: ExamSearch;
}

function totalPkt(exam: Exam): number {
  return exam.scoring.reduce((s, g) => s + g.max, 0);
}

export function ExamRandomizer({ search }: ExamRandomizerProps) {
  const [kind, setKind] = useState<ExamKindFilter>("all");
  const [result, setResult] = useState<Exam | null>(null);

  const pool = useMemo(() => filterByKind(exams, kind), [kind]);
  const kindLabel = EXAM_KINDS.find(({ id }) => id === kind)?.label;
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: exams.length };
    for (const k of EXAM_KINDS) {
      if (k.id === "all") continue;
      c[k.id] = filterByKind(exams, k.id).length;
    }
    return c;
  }, []);

  const losuj = () => {
    if (pool.length === 0) return;
    setResult(drawRandom(pool, pool.length > 1 ? result?.id : undefined));
  };

  return (
    <section className="mt-5 border-t border-linia pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 text-sm font-semibold tracking-tight text-atrament">Losowy arkusz</h2>
        <span className="font-mono text-[10px] text-grafit">{pool.length} w puli</span>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <Select value={kind} onValueChange={(value) => {
          const option = EXAM_KINDS.find(({ id }) => id === value);
          if (option) setKind(option.id);
        }}>
          <SelectTrigger aria-label="Rodzaj arkusza do losowania" className="min-w-0 flex-1">
            <SelectValue>{kindLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {EXAM_KINDS.map(({ id, label }) => (
              <SelectItem key={id} value={id}>{label} ({counts[id]})</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button size="sm" onClick={losuj} disabled={pool.length === 0} className="min-h-10">Losuj</Button>
      </div>

      <div aria-live="polite">
        {result && (
          <div className="mt-3.5 rounded-lg border border-urzad/40 bg-urzad-tlo/40 p-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-urzad/30 bg-kartka text-[10.5px] px-2 py-0.5 text-urzad">
                {getExamKind(result)}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-atrament">
                RAZEM {totalPkt(result)} pkt
              </span>
            </div>
            <div className="mt-1.5 text-[15px] font-semibold tracking-tight text-atrament">
              {result.title.replace(/\s*–\s*egzamin praktyczny/, "")}
            </div>
            <p className="m-0 mt-1 text-[12px] leading-[1.5] text-grafit">{result.subtitle}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <Button variant="default" size="sm" asChild>
                <Link
                  to="/egzamin/$examId"
                  params={{ examId: result.id }}
                  search={search}
                  style={{ textDecoration: "none" }}
                >
                  Otwórz arkusz
                </Link>
              </Button>
              <Button variant="ghost" size="sm" onClick={losuj}>
                Losuj ponownie
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
