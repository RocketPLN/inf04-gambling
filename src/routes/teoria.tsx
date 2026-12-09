import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "../components/ui/button.js";
import { Input } from "../components/ui/input.js";
import { THEORY_CATEGORIES, THEORY_QUESTIONS, type TheoryQuestion } from "../data/theory.js";
import "../theory.css";

const TEST_SIZE = 40;
const CATEGORY_NAMES: Readonly<Record<string, string>> = {
  oop: "Programowanie obiektowe",
  sql: "SQL i bazy danych",
  testy: "Testowanie",
  algo: "Algorytmy",
  mobile: "Aplikacje mobilne",
  cpp: "Czytanie kodu",
  web: "Aplikacje webowe",
  sieci: "Sieci",
  sprzet: "Sprzęt",
  bhp: "BHP i prawo",
  projekt: "Projektowanie",
};
const CATEGORIES = new Map(THEORY_CATEGORIES.map(({ id, label }) => [id, CATEGORY_NAMES[id] ?? label]));
const QUESTION_POOLS = [
  { id: "", name: "Cała baza", questions: THEORY_QUESTIONS },
  ...Array.from(CATEGORIES, ([id, name]) => ({
    id,
    name,
    questions: THEORY_QUESTIONS.filter((question) => question.kat === id),
  })),
];

interface QuizQuestion {
  question: TheoryQuestion;
  order: number[];
}

interface AnsweredQuestion extends QuizQuestion {
  selected: number;
}

type StudyMode = "practice" | "ordered" | "test";

type Session =
  | { kind: "setup" }
  | { kind: "question"; mode: StudyMode; current: QuizQuestion; remaining: QuizQuestion[]; answered: AnsweredQuestion[] }
  | { kind: "result"; mode: Exclude<StudyMode, "practice">; answered: AnsweredQuestion[] };

function AnswerSheet({ session }: { session: Session }) {
  if (session.kind === "setup" || session.mode !== "test") return null;

  const { answered } = session;
  const total = answered.length + (session.kind === "question" ? session.remaining.length + 1 : 0);

  return (
    <aside className="theory-sheet" aria-labelledby="theory-sheet-title">
      <h2 id="theory-sheet-title">Karta odpowiedzi</h2>
      <p className="theory-sheet-caption">
        Zapisane odpowiedzi {answered.length} z {total}
      </p>
      <div className="theory-sheet-grid" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => {
          const answer = answered[index];
          const state = session.kind === "result" && answer
            ? answer.selected === answer.question.poprawna ? "correct" : "incorrect"
            : answer ? "answered" : session.kind === "question" && index === answered.length ? "current" : "empty";
          return <span key={index} data-state={state}>{index + 1}</span>;
        })}
      </div>
      {session.kind === "result" && (
        <p className="theory-sheet-caption theory-sheet-legend">
          <span><i data-state="correct" /> Poprawna</span>
          <span><i data-state="incorrect" /> Błędna</span>
        </p>
      )}
    </aside>
  );
}

function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function QuestionMedia({ media, loading }: { media: NonNullable<TheoryQuestion["media"]>; loading?: "lazy" }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <p className="mt-4 text-sm text-grafit">Nie udało się wczytać pliku do pytania.</p>;
  if (media.kind === "image") {
    return (
      <img
        src={media.src}
        alt="Ilustracja do pytania"
        loading={loading}
        onError={() => setFailed(true)}
        className="mt-4 max-h-96 max-w-full rounded-md border border-linia object-contain"
      />
    );
  }

  return (
    <video
      aria-label="Film do pytania"
      className="mt-4 max-h-96 max-w-full rounded-md border border-linia"
      controls
      playsInline
      preload="none"
      src={media.src}
      onError={() => setFailed(true)}
    />
  );
}

function TheoryPage() {
  const [pool, setPool] = useState(QUESTION_POOLS[0]);
  const [session, setSession] = useState<Session>({ kind: "setup" });
  const [selected, setSelected] = useState<number | null>(null);
  const [startingId, setStartingId] = useState("");
  const [invalidStartingId, setInvalidStartingId] = useState(false);
  const focusStep = useCallback((element: HTMLElement | null) => {
    element?.focus();
  }, []);
  const canStartTest = pool.questions.length >= TEST_SIZE;
  const showsImmediateFeedback = session.kind === "question" && session.mode !== "test";
  const showPracticeResult = showsImmediateFeedback && selected !== null;

  function start(mode: StudyMode, startIndex = 0) {
    if (mode === "test" && !canStartTest) return;
    const previousId = session.kind === "question" ? session.current.question.id : null;
    const questions = mode === "practice" && pool.questions.length > 1
      ? pool.questions.filter((question) => question.id !== previousId)
      : pool.questions;
    const planned = mode === "ordered"
      ? questions.slice(startIndex)
      : shuffled(questions).slice(0, mode === "test" ? TEST_SIZE : 1);
    const [current, ...remaining] = planned.map((question) => ({
      question,
      order: shuffled(question.odpowiedzi.map((_, index) => index)),
    }));
    if (!current) return;
    setSelected(null);
    setSession({ kind: "question", mode, current, remaining, answered: [] });
  }

  function startOrdered() {
    const value = startingId.trim().toLowerCase();
    const id = /^\d+$/.test(value) ? `inf04-${value}` : value;
    const startIndex = id ? pool.questions.findIndex((question) => question.id === id) : 0;
    if (startIndex < 0) {
      setInvalidStartingId(true);
      return;
    }
    start("ordered", startIndex);
  }

  function submit() {
    if (session.kind !== "question" || session.mode === "practice" || selected === null) return;
    const { mode, current: question, remaining: queue } = session;
    const answered = [...session.answered, { ...question, selected }];
    const [current, ...remaining] = queue;
    setSession(current ? { kind: "question", mode, current, remaining, answered } : { kind: "result", mode, answered });
    setSelected(null);
  }

  const correctCount = session.kind === "result"
    ? session.answered.filter(({ question, selected }) => selected === question.poprawna).length
    : 0;

  return (
    <div className="theory">
      <header className="theory-header">
        <h1>Teoria INF.04</h1>
      </header>

      <div className={`theory-layout${session.kind === "setup" ? " theory-layout-setup" : ""}`}>
        {session.kind === "setup" && (
          <section className="theory-main">
            <div className="theory-modes-pane">
              <p className="theory-kicker">Wybierz sposób nauki</p>
              <div className="theory-modes">
                <div className="theory-mode">
                  <div>
                    <h2>Test</h2>
                    <p aria-live="polite">
                      {canStartTest ? "40 pytań bez powtórek. Wynik na końcu." : "Aby rozpocząć test, wybierz pulę z co najmniej 40 pytaniami."}
                    </p>
                  </div>
                  <Button className="theory-primary" onClick={() => start("test")} disabled={!canStartTest}>Rozpocznij test</Button>
                </div>
                <div className="theory-mode">
                  <div><h2>Jedno pytanie</h2><p>Sprawdź odpowiedź od razu.</p></div>
                  <Button variant="outline" onClick={() => start("practice")} disabled={pool.questions.length === 0}>Wylosuj pytanie</Button>
                </div>
                <form className="theory-mode" onSubmit={(event) => { event.preventDefault(); startOrdered(); }}>
                  <div><h2>Pytania po kolei</h2><p>Przejdź przez wybraną pulę i sprawdzaj odpowiedzi od razu.</p></div>
                  <div className="w-full space-y-1">
                    <label className="text-sm font-medium" htmlFor="theory-start-id">ID pytania (opcjonalnie)</label>
                    <Input
                      id="theory-start-id"
                      list="theory-pool-ids"
                      value={startingId}
                      placeholder="np. 42"
                      aria-invalid={invalidStartingId}
                      aria-describedby="theory-start-id-message"
                      onChange={(event) => {
                        setStartingId(event.target.value);
                        setInvalidStartingId(false);
                      }}
                    />
                    <datalist id="theory-pool-ids">
                      {pool.questions.map(({ id }) => <option key={id} value={id} />)}
                    </datalist>
                    <p id="theory-start-id-message" role="status">
                      {invalidStartingId
                        ? <span className="text-pieczatka">W wybranej puli nie ma pytania o tym ID.</span>
                        : "Zostaw puste, aby zacząć od pierwszego pytania."}
                    </p>
                  </div>
                  <Button variant="outline" type="submit" disabled={pool.questions.length === 0}>Rozwiązuj po kolei</Button>
                </form>
              </div>
            </div>
            <fieldset className="theory-pools">
              <legend>Wybierz pulę pytań</legend>
              <p className="theory-pool-current" aria-live="polite">Wybrana pula: <strong>{pool.name}</strong></p>
              <div className="theory-pool-list">
                {QUESTION_POOLS.map((option) => (
                  <label key={option.id} className={option.id === "" ? "theory-pool theory-pool-all" : "theory-pool"}>
                    <input
                      type="radio"
                      name="theory-pool"
                      checked={pool.id === option.id}
                      onChange={() => {
                        setPool(option);
                        setInvalidStartingId(false);
                      }}
                    />
                    <span>{option.name}</span>
                    <span className="theory-pool-count">{option.questions.length}<span className="sr-only"> w puli</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>
        )}

        {session.kind === "question" && (
          <form className="theory-main" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <div className="theory-question-meta">
              <p aria-live="polite">
                {session.mode === "practice" ? "Jedno pytanie" : `Pytanie ${session.answered.length + 1} z ${session.answered.length + 1 + session.remaining.length}`}
              </p>
              {session.mode === "ordered" && <p className="font-mono">ID {session.current.question.id}</p>}
              <p>{CATEGORIES.get(session.current.question.kat)}</p>
            </div>
            <fieldset key={session.current.question.id} className="min-w-0" aria-labelledby="theory-question">
              <div
                id="theory-question"
                ref={focusStep}
                tabIndex={-1}
                className="theory-question-title"
              >
                {session.current.question.trescHtml ? (
                  <div className="theory-question-content" dangerouslySetInnerHTML={{ __html: session.current.question.trescHtml }} />
                ) : session.current.question.tresc}
              </div>
              {session.current.question.media && <QuestionMedia media={session.current.question.media} />}
              <div className="theory-answers">
                {session.current.order.map((index, position) => {
                  const content = (
                    <>
                      <span className="theory-answer-letter" aria-hidden="true">{String.fromCharCode(65 + position)}</span>
                      <span className="min-w-0 whitespace-pre-wrap break-words">{session.current.question.odpowiedzi[index]}</span>
                    </>
                  );
                  if (showsImmediateFeedback) {
                    const state = showPracticeResult && index === session.current.question.poprawna
                      ? "correct"
                      : showPracticeResult && index === selected ? "incorrect" : undefined;
                    return (
                      <button
                        key={index}
                        type="button"
                        className="theory-answer"
                        data-state={state}
                        disabled={showPracticeResult}
                        onClick={() => setSelected(index)}
                      >
                        {content}
                      </button>
                    );
                  }
                  return (
                    <label key={index} className="theory-answer">
                      <input
                        className="sr-only"
                        type="radio"
                        name="answer"
                        checked={selected === index}
                        onChange={() => setSelected(index)}
                      />
                      {content}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {showPracticeResult && (
              <div className="theory-practice-result" tabIndex={-1} ref={focusStep}>
                <p className={selected === session.current.question.poprawna ? "text-doba" : "text-pieczatka"}>
                  <strong>{selected === session.current.question.poprawna ? "Dobra odpowiedź." : "Błędna odpowiedź."}</strong>
                </p>
                <p className="whitespace-pre-wrap break-words">
                  <strong>Poprawna odpowiedź:</strong> {session.current.question.odpowiedzi[session.current.question.poprawna]}
                </p>
                <p className="whitespace-pre-wrap break-words text-grafit">{session.current.question.wyjasnienie}</p>
              </div>
            )}
            <div className="theory-actions">
              {session.mode === "practice" && showPracticeResult && (
                <Button className="theory-primary" type="button" onClick={() => start("practice")}>Następne pytanie</Button>
              )}
              {session.mode === "ordered" && showPracticeResult && (
                <Button className="theory-primary" type="submit">
                  {session.remaining.length ? "Następne pytanie" : "Zobacz podsumowanie"}
                </Button>
              )}
              {session.mode === "test" && (
                <Button className="theory-primary" type="submit" disabled={selected === null}>
                  {session.remaining.length ? "Zatwierdź i przejdź dalej" : "Sprawdź wynik"}
                </Button>
              )}
              <Button type="button" variant="ghost" onClick={() => setSession({ kind: "setup" })}>Wróć do wyboru</Button>
            </div>
          </form>
        )}

        {session.kind === "result" && (
          <section className="theory-main" aria-labelledby="quiz-result">
            <h2 id="quiz-result" ref={focusStep} tabIndex={-1} className="theory-question-title">Wynik</h2>
            <p className="theory-score" role="status">
              <strong>{correctCount}<span> / {session.answered.length}</span></strong>
              <span>Poprawne odpowiedzi</span>
            </p>
            <div className="theory-actions">
              <Button className="theory-primary" onClick={() => start(session.mode)}>
                {session.mode === "test" ? "Rozpocznij kolejny test" : "Zacznij od początku"}
              </Button>
              <Button variant="outline" onClick={() => setSession({ kind: "setup" })}>Wróć do wyboru</Button>
            </div>
            <h3 className="theory-review-title">Przegląd odpowiedzi</h3>
            <ol className="theory-review" aria-label="Przegląd odpowiedzi">
              {session.answered.map(({ question, selected }, index) => (
                <li key={question.id}>
                  <details>
                    <summary>
                      <span className={selected === question.poprawna ? "text-doba" : "text-pieczatka"}>
                        {index + 1}. {selected === question.poprawna ? "Poprawna" : "Błędna"}
                      </span>
                      <span className="theory-review-question">{question.tresc}</span>
                    </summary>
                    <div className="space-y-2 border-t border-linia p-3 text-sm">
                      {question.trescHtml && <div className="theory-question-content" dangerouslySetInnerHTML={{ __html: question.trescHtml }} />}
                      {question.media && <QuestionMedia media={question.media} loading="lazy" />}
                      <p className="whitespace-pre-wrap break-words"><strong>Twoja odpowiedź:</strong> {question.odpowiedzi[selected]}</p>
                      <p className="whitespace-pre-wrap break-words"><strong>Poprawna odpowiedź:</strong> {question.odpowiedzi[question.poprawna]}</p>
                      <p className="whitespace-pre-wrap break-words text-grafit">{question.wyjasnienie}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        )}
        <AnswerSheet session={session} />
      </div>

      <p className="theory-source">
        Pytania, odpowiedzi i wyjaśnienia pochodzą z{" "}
        <a className="text-urzad underline" href="https://ogarnijegzamin.pl/quiz/inf-04">Ogarnij Egzamin</a>.
        Pytania INF.04 znajdziesz też na{" "}
        <a className="text-urzad underline" href="https://zawodowe.edu.pl/technik-programista/INF.04/">zawodowe.edu.pl</a>.
      </p>
    </div>
  );
}

export const Route = createFileRoute("/teoria")({
  component: TheoryPage,
  head: () => ({ meta: [{ title: "Teoria INF.04 — pytania i test" }] }),
});
