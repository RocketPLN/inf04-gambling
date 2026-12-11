import { Link } from "@tanstack/react-router";
import { ChevronRight, FileText, Monitor, PanelsTopLeft, Smartphone } from "lucide-react";
import { FungusWhisper } from "@/components/app/fungus.js";
import type { Exam } from "@/data/exams.js";
import { getExamKind } from "@/lib/exam-kind.js";
import type { ExamSearch } from "@/lib/search.js";
import { cn } from "@/lib/utils.js";

interface ExamCardProps {
  exam: Exam;
  index: number;
  search: ExamSearch;
}

const kinds = {
  webowa: { Icon: PanelsTopLeft, style: "bg-sygnal-tlo text-sygnal" },
  mobilna: { Icon: Smartphone, style: "bg-urzad-tlo text-urzad" },
  desktopowa: { Icon: Monitor, style: "bg-sky-500/10 text-[light-dark(#22618a,#93cef0)]" },
};

export function ExamCard({ exam, index, search }: ExamCardProps) {
  const total = exam.scoring.reduce((sum, group) => sum + group.max, 0);
  const kind = getExamKind(exam);
  const { Icon, style } = kinds[kind];
  const date = exam.session[0].toUpperCase() + exam.session.slice(1) + " " + exam.year;
  const variant = exam.title.match(/zad\. (\d+)/)?.[1] ?? "01";

  return (
    <article className="group relative grid min-w-0 grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 rounded-xl border border-linia bg-kartka px-4 py-4 transition-colors hover:border-urzad/60 sm:grid-cols-[auto_1fr_8rem_auto_auto] sm:gap-x-5 sm:px-5 sm:py-5">
      {index % 5 === 4 && <FungusWhisper variant="corner" />}
      <div className={cn("grid size-11 place-items-center rounded-xl sm:size-13", style)}>
        <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
        <span className="sr-only">Aplikacja {kind}</span>
      </div>
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-baseline gap-x-2 text-base font-semibold tracking-tight sm:text-lg">
          <Link
            to="/egzamin/$examId"
            params={{ examId: exam.id }}
            search={search}
            aria-label={`Otwórz arkusz: ${date}, zadanie ${variant}, ${exam.topic}`}
            className="after:absolute after:inset-0 after:rounded-xl group-hover:text-urzad"
          >
            {date}
          </Link>
          <span className="font-mono text-xs font-normal tracking-normal text-grafit">Zad. {variant}</span>
        </h3>
        <p className="mt-0.5 text-sm leading-snug text-grafit">{exam.topic}</p>
      </div>
      <div className="col-start-2 flex flex-wrap items-center gap-2 text-xs text-grafit sm:col-auto sm:block sm:text-sm">
        <p className="font-medium text-atrament capitalize">{kind}</p>
        <p className="sm:mt-0.5 sm:text-xs">{exam.tech[1]}</p>
      </div>
      <span className="col-start-2 font-mono text-xs text-grafit sm:col-auto sm:text-sm">{total} pkt</span>
      <div className="col-start-3 row-span-3 row-start-1 flex flex-col-reverse items-center gap-1 sm:col-auto sm:row-auto sm:flex-row sm:gap-3">
        <a href={exam.pdfArkusz} target="_blank" rel="noreferrer" aria-label={`Otwórz PDF: ${date}, zadanie ${variant}`}
          className="relative grid size-11 place-items-center rounded-lg text-grafit hover:bg-urzad-tlo hover:text-urzad" title="Otwórz PDF w nowej karcie">
          <FileText className="size-5" aria-hidden="true" />
        </a>
        <ChevronRight className="size-5 text-urzad transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </div>
    </article>
  );
}
