import { createFileRoute } from "@tanstack/react-router";
import { exams } from "../data/exams.js";

export const Route = createFileRoute("/pobierz/$examId")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const exam = exams.find(({ id }) => id === params.examId);
        if (!exam) return new Response("Nie znaleziono arkusza.", { status: 404 });

        // Cross-origin links ignore the download attribute. Stream only catalogued PDFs.
        const response = await fetch(exam.pdfArkusz, { signal: request.signal }).catch(() => null);
        if (!response?.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
          return new Response("Nie udało się pobrać arkusza.", { status: 502 });
        }
        return new Response(response.body, {
          headers: {
            "Content-Type": "application/pdf",
            "Cache-Control": "public, max-age=3600",
            "Content-Disposition": `attachment; filename="${exam.id}-arkusz.pdf"`,
          },
        });
      },
    },
  },
});
