import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Exam } from "@/data/exams.js";

function localPdf(examId: string): string {
  return `/pdfs/${examId}-arkusz.pdf`;
}

// Podgląd arkusza bez react-pdf: natywny viewer przeglądarki w <iframe>.
// react-pdf bundlował własną kopię Reacta (invalid hook call na <Document>),
// a iframe nie potrzebuje CORS ani workera pdf.js — działa i lokalnie, i z R2.
export function PdfViewer({ exam }: { exam: Exam }) {
  const local = localPdf(exam.id);
  const remote = exam.pdfArkusz;
  const [src, setSrc] = useState(local);
  const [checking, setChecking] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setChecking(true);
    setLoaded(false);
    // Same-origin HEAD: jest lokalna kopia w public/pdfs? Jak nie ma, ładuj oryginał.
    fetch(local, { method: "HEAD" })
      .then((r) => {
        if (cancelled) return;
        if (!r.ok) {
          setSrc(remote);
        } else {
          setSrc(local);
        }
        setChecking(false);
      })
      .catch(() => {
        if (cancelled) return;
        setSrc(remote);
        setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, [local, remote]);

  return (
    <section className="min-w-0 overflow-hidden border-y border-linia bg-kartka">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-linia px-3 py-2.5 sm:px-4">
        <h2 className="m-0 text-sm font-semibold text-atrament">Podgląd arkusza</h2>
        <div className="flex flex-wrap gap-3 text-xs text-urzad">
          <a href={src} download className="underline underline-offset-4">Pobierz PDF</a>
          <a href={remote} target="_blank" rel="noreferrer" className="underline underline-offset-4">Otwórz PDF</a>
        </div>
      </div>

      <div className="relative bg-muted">
        {(checking || !loaded) && (
          <div className="space-y-2 p-2 sm:p-3">
            <Skeleton className="h-[65vh] min-h-[380px] w-full sm:h-[80vh] sm:min-h-[540px]" />
            <p className="m-0 text-center font-mono text-xs text-grafit">Wczytywanie arkusza…</p>
          </div>
        )}
        {!checking && (
          <iframe
            key={`${exam.id}-${src}`}
            title="Arkusz egzaminacyjny (PDF)"
            src={src}
            className={`block h-[65vh] min-h-[380px] w-full border-0 bg-kartka sm:h-[80vh] sm:min-h-[540px] ${(checking || !loaded) ? "pointer-events-none absolute inset-0 opacity-0" : ""}`}
            onLoad={() => setLoaded(true)}
          />
        )}
      </div>
    </section>
  );
}
