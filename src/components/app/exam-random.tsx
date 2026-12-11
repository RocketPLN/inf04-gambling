import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button.js";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog.js";
import type { Exam } from "@/data/exams.js";
import { drawRandom } from "@/lib/exam-kind.js";
import type { ExamSearch } from "@/lib/search.js";

export function ExamRandomizer({ pool, search }: { pool: Exam[]; search: ExamSearch }) {
  const [result, setResult] = useState<Exam | null>(null);
  const draw = () => setResult(drawRandom(pool, result?.id));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button onClick={draw} disabled={!pool.length} className="min-h-11 px-5">
          <Shuffle aria-hidden="true" /> Losuj arkusz
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-xl border-linia">
        <DialogHeader className="bg-kartka py-4 pl-6 [&_button]:size-9">
          <DialogTitle className="text-left text-base">Losowanie z wybranych arkuszy</DialogTitle>
        </DialogHeader>
        {result && (
          <DialogBody className="p-6">
            <div aria-live="polite">
              <h2 className="text-2xl font-semibold tracking-tight">{result.topic}</h2>
              <DialogDescription className="mt-1 px-0 text-left text-sm">
                {result.title.replace(" – egzamin praktyczny", "")}
              </DialogDescription>
              <p className="mt-3 text-sm text-grafit">{result.tech.join(" · ")}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild>
                <Link to="/egzamin/$examId" params={{ examId: result.id }} search={search}>
                  Otwórz arkusz <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              {pool.length > 1 && <Button variant="ghost" onClick={draw}>Losuj ponownie</Button>}
            </div>
          </DialogBody>
        )}
      </DialogContent>
    </Dialog>
  );
}
