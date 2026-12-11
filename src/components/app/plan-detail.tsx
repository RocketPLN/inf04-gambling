import { useRef, useState } from "react";
import { ArrowLeft, ChevronDown, ClipboardCheck, Clock, FileText, FolderOpen, ListChecks, Trophy, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button.js";
import { ExamTimer, Notepad } from "@/components/app/exam-gadgets.js";
import { FungusWhisper } from "@/components/app/fungus.js";
import { PdfViewer } from "@/components/app/pdf-viewer.js";
import type { Exam } from "@/data/exams.js";
import { useCriteria } from "@/lib/use-exam-storage.js";
import { cn } from "@/lib/utils.js";

const PANEL = "border-b border-linia py-6 first:pt-0 last:border-b-0";
const TITLE = "m-0 text-xl font-semibold tracking-tight text-atrament";
const sections = [
  { href: "#arkusz", label: "Arkusz", Icon: FileText },
  { href: "#kryteria", label: "Kryteria", Icon: ClipboardCheck },
  { href: "#zadania", label: "Zadania", Icon: ListChecks },
  { href: "#pliki", label: "Pliki", Icon: FolderOpen },
  { href: "#narzedzia", label: "Narzędzia", Icon: Wrench },
];

function examHeading(exam: Exam): string {
  const variant = exam.title.match(/\(zad\. \d+\)/)?.[0] ?? "";
  return `INF.04: ${exam.session} ${exam.year}${variant ? ` ${variant}` : ""}`;
}

export function PlanDetail({ exam, onBack }: { exam: Exam; onBack: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const { isChecked, toggleCriterion, saved } = useCriteria(exam.id);
  const total = exam.scoring.reduce((sum, group) => sum + group.max, 0);
  const scores = exam.scoring.map((group) => group.kryteria.reduce(
    (points, criterion) => points + (isChecked(criterion.kod) ? criterion.pkt : 0), 0
  ));
  const score = scores.reduce((sum, points) => sum + points, 0);
  const group = selectedGroup === null ? null : exam.scoring[selectedGroup];

  function selectGroup(index: number, button: HTMLButtonElement) {
    const opening = selectedGroup !== index;
    setSelectedGroup(opening ? index : null);
    if (!opening) return;

    const viewer = viewerRef.current;
    viewer?.classList.add("highlight-pulse");
    window.setTimeout(() => viewer?.classList.remove("highlight-pulse"), 1800);
    const section = button.closest("section");
    if (section && section.getBoundingClientRect().top > window.innerHeight / 3) {
      section.scrollIntoView({ block: "start" });
    }
  }

  return (
    <div>
      <header className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Button variant="ghost" className="min-h-11" onClick={onBack}><ArrowLeft /> Wróć do listy</Button>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{examHeading(exam)}</h1>
      </header>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-6">
        <aside className="min-w-0 self-start rounded-xl border border-linia bg-kartka lg:sticky lg:top-5 lg:max-h-[calc(100dvh-2.5rem)] lg:overflow-y-auto">
          <div className="p-4 sm:p-5">
            <h2 className="text-lg font-semibold leading-tight tracking-tight">{exam.topic}</h2>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-sm text-grafit">
              <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" />{exam.czas} min</span>
              <span className="flex items-center gap-1.5"><Trophy className="size-4" aria-hidden="true" />{total} pkt</span>
            </div>
            <div className="mt-4 hidden flex-wrap gap-1.5 lg:flex">
              {exam.tech.map((tech) => <span key={tech} className="rounded-md bg-muted px-2 py-1 text-xs text-grafit">{tech}</span>)}
            </div>
          </div>
          <nav aria-label="Spis treści" className="grid grid-cols-5 border-t border-linia p-1 lg:grid-cols-1 lg:p-2">
            {sections.map(({ href, label, Icon }) => (
              <a key={href} href={href} className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-medium text-urzad hover:bg-urzad-tlo sm:text-sm lg:flex-row lg:justify-start lg:gap-3 lg:px-3">
                <Icon className="size-4.5" aria-hidden="true" /> {label}
              </a>
            ))}
          </nav>
          <Notepad examId={exam.id} />
        </aside>

        <div className="min-w-0">
          <section id="arkusz" className={cn(PANEL, "scroll-mt-6")}>
            <div ref={viewerRef} className="scroll-mt-6"><PdfViewer exam={exam} /></div>
          </section>

          <section id="kryteria" className={cn(PANEL, "scroll-mt-6")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className={TITLE}>Kryteria oceniania</h2>
              <span role="status" className="font-mono text-sm font-medium text-urzad">
                Samoocena {score} / {total} pkt
              </span>
            </div>
            <p className="mt-1 text-sm text-grafit">Wybierz grupę i zaznacz spełnione kryteria. Każde daje 1 punkt.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {exam.scoring.map(({ grupa, max }, index) => {
                const code = grupa.split(" ")[0];
                const open = selectedGroup === index;
                return (
                  <button
                    key={grupa}
                    type="button"
                    aria-expanded={open}
                    aria-controls="group-criteria"
                    className="flex cursor-pointer flex-col gap-1 rounded-lg border border-linia bg-kartka p-3 text-left hover:border-urzad aria-expanded:border-urzad aria-expanded:bg-urzad-tlo"
                    onClick={(event) => selectGroup(index, event.currentTarget)}
                  >
                    <span className="flex w-full items-center gap-2 font-mono text-sm">
                      <strong className="text-urzad">{code}</strong>
                      <span className="text-xs text-grafit">{scores[index]}/{max}</span>
                      <ChevronDown className={cn("ml-auto size-4", open && "rotate-180")} aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-snug">{grupa.replace(/^R\d+\s*–\s*Rezultat \d+: /, "")}</span>
                  </button>
                );
              })}
            </div>
            <div id="group-criteria" hidden={!group} className="mt-3 divide-y divide-linia rounded-xl border border-linia bg-kartka">
              {group?.kryteria.map(({ kod, opis }) => (
                <label key={kod} className="flex cursor-pointer items-start gap-3 p-3 text-sm leading-relaxed hover:bg-muted sm:px-4">
                  <input
                    type="checkbox"
                    checked={isChecked(kod)}
                    onChange={() => toggleCriterion(kod)}
                    className="mt-1 size-4 shrink-0 accent-urzad"
                  />
                  <span className="font-mono text-urzad">{kod}</span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{opis}</span>
                </label>
              ))}
            </div>
            {!saved && <p role="alert" className="mt-2 text-sm text-pieczatka">Nie udało się zapisać zaznaczeń w przeglądarce.</p>}
          </section>

          <section id="zadania" className={cn(PANEL, "scroll-mt-6")}>
            <div className="mb-4 flex items-baseline justify-between gap-2"><h2 className={TITLE}>Zadania</h2><span className="text-xs text-grafit">{exam.plan.zadania.length} części arkusza</span></div>
            <p className="mb-4 text-sm leading-relaxed text-grafit">{exam.subtitle}</p>
            <ol className="m-0 list-none divide-y divide-linia border-y border-linia p-0">
              {exam.plan.zadania.map((task, index) => <li key={`${index}-${task.slice(0, 24)}`} className="grid grid-cols-[2rem_1fr] gap-3 py-4"><span className="font-mono text-xs text-doba">{String(index + 1).padStart(2, "0")}</span><p className="m-0 text-sm leading-relaxed text-atrament">{task}</p></li>)}
            </ol>
          </section>

          <section id="pliki" className={cn(PANEL, "scroll-mt-6")}>
            <h2 className={TITLE}>Pliki i wymagania <FungusWhisper /></h2>
            <div className="mt-5 space-y-5">
              <div>
                <h3 className="text-sm font-medium">Pliki wymienione w arkuszu</h3>
                <ul className="mt-2 space-y-1 font-mono text-sm text-grafit [overflow-wrap:anywhere]">
                  {exam.plan.pliki.map((file) => <li key={file}>{file}</li>)}
                </ul>
              </div>
              {(exam.zipZalaczniki || exam.zipRemote) && (
                <div className="flex flex-wrap items-center gap-3">
                  {exam.zipZalaczniki && <Button variant="secondary" size="sm" asChild><a href={exam.zipZalaczniki} download>Pobierz załączniki</a></Button>}
                  {exam.zipRemote && <a className="text-sm text-urzad underline underline-offset-4" href={exam.zipRemote} target="_blank" rel="noreferrer">Otwórz kopię z arkusze.pl</a>}
                </div>
              )}
              <div className="border-t border-linia pt-4">
                <h3 className="text-sm font-medium">Wymagania</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-grafit [overflow-wrap:anywhere]">
                  {exam.plan.wymagania.map((requirement) => <li key={requirement}>{requirement}</li>)}
                </ul>
              </div>
            </div>
          </section>

          <section id="narzedzia" className={cn(PANEL, "scroll-mt-6")}>
            <h2 className={TITLE}>Narzędzia <FungusWhisper /></h2>
            <div className="mt-5 space-y-4">
              <ExamTimer minutes={exam.czas} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
