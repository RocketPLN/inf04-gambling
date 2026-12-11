import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight, Download, ExternalLink, Maximize, Minimize, Minus, Plus, RefreshCw } from "lucide-react";
import type { PDFDocumentLoadingTask } from "pdfjs-dist";
import type { PDFViewer } from "pdfjs-dist/web/pdf_viewer.mjs";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Button } from "@/components/ui/button.js";
import type { Exam } from "@/data/exams.js";
import "./pdf-viewer.css";

const action = "inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-urzad transition-colors hover:bg-urzad-tlo disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent [&_svg]:size-[18px]";

async function localPdf(id: string, signal: AbortSignal) {
  const url = `/pdfs/${id}-arkusz.pdf`;
  const response = await fetch(url, {
    method: "HEAD",
    signal: AbortSignal.any([signal, AbortSignal.timeout(3000)]),
  }).catch(() => null);
  return response?.ok && response.headers.get("content-type")?.includes("application/pdf") ? url : null;
}

export function PdfViewer({ exam }: { exam: Exam }) {
  const panel = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const reader = useRef<PDFViewer | null>(null);
  const [local, setLocal] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [zoom, setZoom] = useState(100);
  const downloadUrl = `/pobierz/${exam.id}`;

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const controller = new AbortController();
    const { signal } = controller;
    let task: PDFDocumentLoadingTask | undefined;
    let resize: ResizeObserver | undefined;
    const deadline = window.setTimeout(() => {
      controller.abort();
      setStatus("error");
    }, 30000);

    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === panel.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    async function load(host: HTMLDivElement) {
      const [pdf, cached] = await Promise.all([import("pdfjs-dist"), localPdf(exam.id, signal)]);
      // The viewer module reads pdfjsLib when it is first evaluated.
      const { EventBus, PDFViewer } = await import("pdfjs-dist/web/pdf_viewer.mjs");
      if (signal.aborted) return;
      pdf.GlobalWorkerOptions.workerSrc = workerUrl;
      setCanExpand(document.fullscreenEnabled);
      setLocal(cached);

      // R2 serves the sheet without CORS headers. Read it through the same-origin download route.
      async function openDocument(url: string) {
        task = pdf.getDocument({ url });
        return task.promise;
      }

      const pdfDocument = await openDocument(cached ?? downloadUrl).catch(async (error: unknown) => {
        if (!cached || signal.aborted) throw error;
        await task?.destroy();
        signal.throwIfAborted();
        setLocal(null);
        return openDocument(downloadUrl);
      });
      if (signal.aborted) return;
      const eventBus = new EventBus();
      const options = {
        container: host,
        eventBus,
        abortSignal: signal,
        annotationEditorMode: pdf.AnnotationEditorType.DISABLE,
        enableAutoLinking: false,
      };
      const viewer = new PDFViewer(options);
      reader.current = viewer;
      eventBus.on("pagesinit", () => {
        if (signal.aborted) return;
        viewer.currentScaleValue = "page-width";
        setPages(viewer.pagesCount);
        setZoom(Math.round(viewer.currentScale * 100));
      });
      eventBus.on("pagechanging", () => setPage(viewer.currentPageNumber));
      eventBus.on("scalechanging", () => setZoom(Math.round(viewer.currentScale * 100)));
      eventBus.on("pagerendered", ({ error }: { error?: Error }) => {
        if (signal.aborted) return;
        window.clearTimeout(deadline);
        setStatus(error ? "error" : "ready");
      });

      resize = new ResizeObserver(() => {
        if (viewer.currentScaleValue === "page-width") viewer.currentScaleValue = "page-width";
        viewer.update();
      });
      resize.observe(host);
      viewer.setDocument(pdfDocument);
    }

    void load(host).catch(() => {
      window.clearTimeout(deadline);
      if (!signal.aborted) setStatus("error");
    });

    signal.addEventListener("abort", () => {
      resize?.disconnect();
      reader.current?.setDocument(null);
      reader.current = null;
      void task?.destroy();
    }, { once: true });

    return () => {
      window.clearTimeout(deadline);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      controller.abort();
    };
  }, [exam.id, downloadUrl, attempt]);

  async function toggleFullscreen() {
    try {
      if (fullscreen) await document.exitFullscreen();
      else await panel.current?.requestFullscreen();
    } catch {
      setCanExpand(false);
    }
  }

  function goToPage(number: number) {
    if (reader.current && number >= 1 && number <= pages) reader.current.currentPageNumber = number;
  }

  const ready = status === "ready";
  return (
    <section ref={panel} aria-label="Arkusz PDF" className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-linia bg-kartka fullscreen:rounded-none">
      <h2 className="sr-only">Arkusz PDF</h2>
      <div className="flex flex-wrap items-center justify-between border-b border-linia px-1 py-1 sm:px-3 sm:py-2">
        <div className="flex items-center">
          <button type="button" className={action} aria-label="Poprzednia strona" disabled={!ready || page <= 1} onClick={() => goToPage(page - 1)}><ChevronLeft /></button>
          <div className="flex items-center gap-1 font-mono text-sm tabular-nums">
            <select
              aria-label="Strona arkusza"
              className="h-9 cursor-pointer appearance-none rounded-md border border-linia bg-kartka px-2 text-center hover:border-urzad"
              value={page}
              disabled={!ready}
              onChange={(event) => goToPage(Number(event.target.value))}
            >
              {Array.from({ length: pages || 1 }, (_, index) => (
                <option key={index} value={index + 1}>{index + 1}</option>
              ))}
            </select>
            <span className="text-grafit">/ {pages || "–"}</span>
          </div>
          <button type="button" className={action} aria-label="Następna strona" disabled={!ready || page >= pages} onClick={() => goToPage(page + 1)}><ChevronRight /></button>
        </div>
        <div className="flex items-center max-[519px]:order-last max-[519px]:w-full max-[519px]:border-t max-[519px]:border-linia">
          <button type="button" className={action} aria-label="Pomniejsz" disabled={!ready || zoom <= 25} onClick={() => reader.current?.decreaseScale()}><Minus /></button>
          <span className="min-w-12 text-center font-mono text-sm tabular-nums">{ready ? `${zoom}%` : "–"}</span>
          <button type="button" className={action} aria-label="Powiększ" disabled={!ready || zoom >= 400} onClick={() => reader.current?.increaseScale()}><Plus /></button>
          <button type="button" className={`${action} max-[519px]:ml-auto max-[519px]:w-auto max-[519px]:gap-1.5 max-[519px]:px-2`} title="Dopasuj do szerokości" aria-label="Dopasuj do szerokości" disabled={!ready}
            onClick={() => { if (reader.current) reader.current.currentScaleValue = "page-width"; }}>
            <ArrowLeftRight /><span className="hidden text-sm font-medium max-[519px]:inline">Dopasuj</span>
          </button>
        </div>
        <div className="ml-auto flex items-center sm:ml-0">
          <a href={local ?? downloadUrl} download className={action} aria-label="Pobierz PDF" title="Pobierz PDF"><Download /></a>
          <a href={local ?? exam.pdfArkusz} target="_blank" rel="noreferrer" className={action} aria-label="Otwórz PDF w nowej karcie" title="Otwórz PDF w nowej karcie"><ExternalLink /></a>
          {canExpand && (
            <button type="button" className={action} onClick={toggleFullscreen}
              aria-label={fullscreen ? "Zamknij pełny ekran" : "Pełny ekran"} title={fullscreen ? "Zamknij pełny ekran" : "Pełny ekran"}>
              {fullscreen ? <Minimize /> : <Maximize />}
            </button>
          )}
        </div>
      </div>
      <div className="relative h-[72dvh] min-h-80 grow bg-muted">
        <div ref={container} tabIndex={0} role="region" aria-label="Strony arkusza" className="absolute inset-0 overflow-auto focus-visible:-outline-offset-2">
          <div className="pdfViewer" />
        </div>
        {!ready && (
          <div className="absolute inset-0 grid place-content-center gap-4 bg-muted p-5 text-center">
            {status === "loading" ? <p role="status" className="text-sm text-grafit">Wczytywanie arkusza…</p> : (
              <>
                <p role="alert">Nie udało się wczytać podglądu.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button asChild><a href={local ?? exam.pdfArkusz} target="_blank" rel="noreferrer">Otwórz PDF <ExternalLink /></a></Button>
                  <Button variant="ghost" onClick={() => {
                    setStatus("loading");
                    setPage(1);
                    setPages(0);
                    setAttempt((previous) => previous + 1);
                  }}><RefreshCw /> Spróbuj ponownie</Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
