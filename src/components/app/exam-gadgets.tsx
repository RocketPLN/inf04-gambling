import { useEffect, useState } from "react";
import { ChevronDown, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button.js";
import { useExamStorage } from "@/lib/use-exam-storage.js";
import { cn } from "@/lib/utils.js";

/** Timer egzaminacyjny: odlicza czas arkusza CKE, nic nie blokuje. */
export function ExamTimer({ minutes }: { minutes: number }) {
  const total = Math.max(1, Math.floor(minutes)) * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, left]);

  const safeLeft = Math.max(0, left);
  const hh = String(Math.floor(safeLeft / 3600)).padStart(2, "0");
  const mm = String(Math.floor((safeLeft % 3600) / 60)).padStart(2, "0");
  const ss = String(safeLeft % 60).padStart(2, "0");
  const timeUp = left <= 0;

  return (
    <div className="bg-kartka border border-linia rounded-lg shadow-[0_1px_2px_rgba(32,36,44,0.06),0_8px_24px_rgba(32,36,44,0.06)]">
      <div className="flex items-center justify-between border-b border-linia px-4 py-2.5">
        <h3 className="m-0 text-[13.5px] font-semibold text-atrament">Timer</h3>
      <span className="font-mono text-[11px] tabular-nums text-grafit">Limit: {minutes} min</span>
      </div>
      <div className="p-4 text-center">
        <div
          className={cn(
            "font-mono text-4xl font-medium tabular-nums tracking-tight",
            timeUp ? "text-pieczatka" : "text-atrament"
          )}
          role="timer"
        >
          {hh}:{mm}:{ss}
        </div>
        {timeUp ? (
          <p className="m-0 mt-2 text-[12.5px] font-medium text-pieczatka">
            Czas minął. Sprawdź zakres pracy i przejdź do dokumentacji.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Button variant="default" size="sm" onClick={() => setRunning((r) => !r)}>
              {running ? "Pauza" : "Start"}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { setRunning(false); setLeft(total); }}>
              Reset
            </Button>
          </div>
        )}
        <p className="m-0 mt-2 text-[11.5px] text-grafit">Licznik pomocniczy — nie blokuje strony.</p>
      </div>
    </div>
  );
}

export function Notepad({ examId }: { examId: string }) {
  const { value, saved, save } = useExamStorage(`inf04.notes.${examId}`);
  const [expanded, setExpanded] = useState(false);
  const id = `notatka-${examId}`;

  return (
    <div className="border-t border-linia px-4 lg:py-4">
      <h2 className="hidden items-center gap-2 text-sm font-semibold lg:flex">
        <NotebookPen className="size-4 text-urzad" aria-hidden="true" /> Notatka
      </h2>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-11 w-full cursor-pointer items-center gap-2 text-sm font-medium text-urzad lg:hidden"
      >
        <NotebookPen className="size-4" aria-hidden="true" />
        {value ? "Moja notatka" : "Dodaj notatkę"}
        <ChevronDown className={cn("ml-auto size-4", expanded && "rotate-180")} aria-hidden="true" />
      </button>
      <div id={id} className={cn("pb-4 lg:mt-3 lg:block lg:pb-0", !expanded && "hidden")}>
        <textarea
          aria-label="Notatka do arkusza"
          value={value}
          onChange={(event) => save(event.target.value)}
          rows={5}
          placeholder="Co zostało do zrobienia?"
          className="block w-full resize-y rounded-lg border border-linia bg-papier p-3 text-sm leading-relaxed focus:border-urzad"
        />
        <p role="status" className={cn("mt-2 text-xs", saved ? "text-grafit" : "text-pieczatka")}>
          {saved
            ? value ? "Zapisano w tej przeglądarce." : "Notatka zapisuje się w tej przeglądarce."
            : "Zapis niedostępny. Skopiuj notatkę przed wyjściem."}
        </p>
      </div>
    </div>
  );
}
