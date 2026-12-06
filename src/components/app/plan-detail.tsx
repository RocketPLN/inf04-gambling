import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ExamTimer, ExpertVerdict, MarkerPalette, Notepad, useMarkers } from "@/components/app/exam-gadgets.jsx";
import { FungusWhisper } from "@/components/app/fungus.jsx";
import { PdfViewer } from "@/components/app/pdf-viewer.jsx";
import type { Exam } from "@/data/exams.js";
import { cn } from "@/lib/utils";

const PANEL = "border-b border-linia py-6 first:pt-0 last:border-b-0";
const TITLE = "m-0 text-xl font-semibold tracking-tight text-atrament";
const LINK = "block rounded px-2.5 py-2 text-sm text-grafit hover:bg-kartka hover:text-urzad focus-visible:outline-2 focus-visible:outline-urzad";

function examHeading(exam: Exam): string {
  const variant = exam.title.match(/\(zad\. \d+\)/)?.[0] ?? "";
  return `INF.04: ${exam.session} ${exam.year}${variant ? ` ${variant}` : ""}`;
}

export function PlanDetail({ exam, onBack }: { exam: Exam; onBack: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const { activeColor, setActiveColor, marks, toggleMark, markedCount } = useMarkers(exam.id);
  const total = exam.scoring.reduce((sum, group) => sum + group.max, 0);

  const handleHighlight = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewer.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
    viewer.classList.add("highlight-pulse");
    window.setTimeout(() => viewer.classList.remove("highlight-pulse"), 1800);
  };

  const renderMark = (key: string, label: string) => {
    const marked = marks[key];
    const className = cn("rounded border px-2.5 py-1.5 text-xs", activeColor ? "cursor-pointer" : "cursor-default", marked ? "border-transparent text-white" : "border-linia bg-kartka text-grafit hover:border-urzad");
    return activeColor ? (
      <button key={key} type="button" onClick={() => toggleMark(key)} className={className} style={marked ? { background: marked } : undefined}>{label}</button>
    ) : <span key={key} className={className} style={marked ? { background: marked } : undefined}>{label}</span>;
  };

  return (
    <div className="pt-2 sm:pt-4">
      <header className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-linia pb-4">
        <Button variant="ghost" size="sm" onClick={onBack}>Wróć do listy</Button>
        <h1 className="m-0 min-w-0 flex-1 text-xl font-semibold leading-tight tracking-tight text-atrament sm:text-2xl">{examHeading(exam)}</h1>
      </header>

      <nav aria-label="Przejdź do części arkusza" className="mb-5 flex flex-wrap gap-1 border-y border-linia py-1 lg:hidden">
        {[ ["#arkusz", "Arkusz"], ["#zadania", "Zadania"], ["#kryteria", "Kryteria"], ["#pliki", "Pliki"], ["#narzedzia", "Narzędzia"] ].map(([href, label]) => <a key={href} href={href} className="shrink-0 rounded px-3 py-2 text-xs text-grafit hover:bg-kartka hover:text-urzad">{label}</a>)}
      </nav>

      <div className="grid min-w-0 gap-7 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-5 lg:max-h-[calc(100vh-2.5rem)] lg:self-start lg:overflow-y-auto">
          <div className="border-l-2 border-doba pl-3">
            <p className="m-0 text-sm leading-relaxed text-atrament">{exam.subtitle}</p>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-grafit"><span>{exam.czas} min</span><span>{total} pkt</span></div>
            <div className="mt-3 flex flex-wrap gap-1.5">{exam.tech.map((tech) => <span key={tech} className="rounded bg-kartka px-2 py-1 text-[11px] text-grafit">{tech}</span>)}</div>
          </div>

          <nav aria-label="Spis treści" className="mt-6 hidden lg:block">
            <h2 className="mb-1 px-2.5 text-sm font-semibold">Spis treści</h2>
            <a className={LINK} href="#arkusz">01 <span className="ml-2">Podgląd arkusza</span></a>
            <a className={LINK} href="#zadania">02 <span className="ml-2">Zadania</span></a>
            <a className={LINK} href="#kryteria">03 <span className="ml-2">Kryteria oceniania</span></a>
            <a className={LINK} href="#pliki">04 <span className="ml-2">Pliki i wymagania</span></a>
            <a className={LINK} href="#narzedzia">05 <span className="ml-2">Narzędzia</span></a>
          </nav>
        </aside>

        <div className="min-w-0">
          <section id="arkusz" className={cn(PANEL, "scroll-mt-6")}>
            <div ref={viewerRef} className="scroll-mt-6"><PdfViewer exam={exam} /></div>
            <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Przejdź do kryterium w arkuszu">
              <span className="mr-1 text-xs text-grafit">Oznacz grupę:</span>
              {exam.scoring.map((group) => <button key={group.grupa} type="button" title={group.grupa} onClick={handleHighlight} className="min-h-8 rounded border border-linia px-2.5 font-mono text-xs text-urzad hover:border-urzad hover:bg-kartka">{group.grupa.split("–")[0].trim()}</button>)}
            </div>
          </section>

          <section id="zadania" className={cn(PANEL, "scroll-mt-6")}>
            <div className="mb-4 flex items-baseline justify-between gap-2"><h2 className={TITLE}>Zadania</h2><span className="text-xs text-grafit">{exam.plan.zadania.length} części arkusza</span></div>
            <ol className="m-0 list-none divide-y divide-linia border-y border-linia p-0">
              {exam.plan.zadania.map((task, index) => <li key={`${index}-${task.slice(0, 24)}`} className="grid grid-cols-[2rem_1fr] gap-3 py-4"><span className="font-mono text-xs text-doba">{String(index + 1).padStart(2, "0")}</span><p className="m-0 text-sm leading-relaxed text-atrament">{task}</p></li>)}
            </ol>
          </section>

          <section id="kryteria" className={cn(PANEL, "scroll-mt-6")}>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2"><h2 className={TITLE}>Kryteria oceniania</h2><span className="font-mono text-xs tabular-nums text-grafit">Maksymalnie {total} pkt</span></div>
            <div className="divide-y divide-linia border-y border-linia">
              {exam.scoring.map((group) => <details key={group.grupa} className="py-1">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 py-3 hover:text-urzad [&::-webkit-details-marker]:hidden"><span><span className="font-mono text-xs font-medium text-doba">{group.grupa.split("–")[0].trim()}</span><span className="ml-2 text-sm font-medium text-atrament">{group.grupa.replace(/^R\d+\s*[–-]\s*/, "")}</span></span><span className="font-mono text-xs tabular-nums text-grafit">{group.max} pkt</span></summary>
                <div className="pb-3">
                  {group.kryteria.map((criterion) => <div key={criterion.kod} className="grid grid-cols-[48px_minmax(0,1fr)_30px] items-start gap-2 border-t border-linia/70 py-3 sm:grid-cols-[68px_minmax(0,1fr)_40px] sm:gap-3"><span className="font-mono text-[10px] text-doba">{criterion.kod}</span><p className="m-0 text-xs leading-relaxed text-atrament">{criterion.opis}</p><span className="text-right font-mono text-xs tabular-nums text-atrament">{criterion.pkt}</span></div>)}
                  <p className="m-0 flex justify-between border-t border-linia pt-2 text-xs text-grafit"><span>Razem</span><span className="font-mono tabular-nums">{group.max} pkt</span></p>
                </div>
              </details>)}
            </div>
            <p className="m-0 mt-3 text-xs text-grafit">Każde kryterium CKE odpowiada jednemu punktowi.</p>
          </section>

          <section id="pliki" className={cn(PANEL, "scroll-mt-6")}>
            <h2 className={TITLE}>Pliki i wymagania <FungusWhisper /></h2>
            <div className="mt-5 space-y-5">
              <div><h3 className="m-0 text-xs font-medium text-grafit">Pliki wymienione w arkuszu</h3><div className="mt-2 flex flex-wrap gap-2">{exam.plan.pliki.map((file) => renderMark(`plik:${file}`, file))}</div></div>
              <div className="flex flex-wrap items-center gap-3">
                {exam.zipZalaczniki && <Button variant="secondary" size="sm" asChild><a href={exam.zipZalaczniki} download>Pobierz załączniki</a></Button>}
                {exam.zipRemote && <a className="text-sm text-urzad underline underline-offset-4" href={exam.zipRemote} target="_blank" rel="noreferrer">Otwórz kopię z arkusze.pl</a>}
              </div>
              <div className="border-t border-linia pt-4"><h3 className="m-0 text-xs font-medium text-grafit">Wymagania</h3><div className="mt-2 flex flex-wrap gap-2">{exam.plan.wymagania.map((requirement, index) => renderMark(`wym:${index}`, requirement))}</div></div>
              <ExpertVerdict markedCount={markedCount} />
            </div>
          </section>

          <section id="narzedzia" className={cn(PANEL, "scroll-mt-6")}>
            <h2 className={TITLE}>Narzędzia <FungusWhisper /></h2>
            <div className="mt-5 space-y-4">
              <ExamTimer minutes={exam.czas} />
              <Notepad key={exam.id} examId={exam.id} />
              <MarkerPalette activeColor={activeColor} onPick={setActiveColor} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
