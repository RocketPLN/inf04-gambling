import { Link } from "@tanstack/react-router";
import { FungusWhisper } from "@/components/app/fungus.jsx";
import { type Exam } from "@/data/exams.js";
import type { CardColor } from "@/components/ui/card.jsx";
import type { ExamSearch } from "@/lib/search.js";
import { cn } from "@/lib/utils";

export interface ExamCardProps {
  exam: Exam;
  index: number;
  /** zachowane dla wcześniejszych wywołań; karta v2 nie używa kolorów rozróżniających */
  color?: CardColor;
  search: ExamSearch;
}

/** Tytuł karty: "Czerwiec 2026" + ewentualny wariant "(zad. 02)". */
function cardTitle(exam: Exam): { label: string; variant: string | null } {
  const variant = exam.title.match(/\(zad\. \d+\)/)?.[0] ?? null;
  const label = exam.session.charAt(0).toUpperCase() + exam.session.slice(1);
  return { label: `${label} ${exam.year}`, variant };
}

export function ExamCard({ exam, index, search }: ExamCardProps) {
  const total = exam.scoring.reduce((s, g) => s + g.max, 0);
  const hasFungus = index % 5 === 4;
  const { label, variant } = cardTitle(exam);
  const fullTitle = variant ? `${label} ${variant}` : label;
  const href = { to: "/egzamin/$examId", params: { examId: exam.id }, search } as const;

  return (
    <article
      className={cn("relative grid min-w-0 gap-3 py-4 sm:grid-cols-[minmax(125px,0.8fr)_minmax(0,2fr)_auto] sm:items-center sm:gap-5", "transition-colors duration-150 hover:bg-kartka/60")}
    >
      {hasFungus && <FungusWhisper variant="corner" />}

      <div className="min-w-0">
        <h3 className="m-0 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-base font-semibold tracking-tight text-atrament">
          <span>{label}</span>
          {variant && <span className="font-mono text-[11px] font-medium text-urzad">{variant}</span>}
        </h3>
        <span className="mt-1 block font-mono text-xs tabular-nums text-grafit">{total} pkt</span>
      </div>
      <div className="min-w-0">
        <p className="m-0 text-[13px] leading-snug text-grafit">{exam.subtitle}</p>
        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5">
          {exam.tech.map((tech) => <span key={tech} className="text-[11px] text-grafit">{tech}</span>)}
        </div>
      </div>
      <div className="relative z-10 flex items-center gap-3 sm:justify-end">
        <Link {...href} aria-label={`Otwórz arkusz: ${fullTitle}`} className="text-xs font-medium text-urzad underline underline-offset-4 hover:text-atrament focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-urzad">Otwórz</Link>
        <a href={exam.pdfArkusz} target="_blank" rel="noreferrer" aria-label={`Otwórz PDF: ${fullTitle}`} className="text-xs text-grafit underline underline-offset-4 hover:text-atrament focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-urzad">PDF</a>
      </div>
    </article>
  );
}
