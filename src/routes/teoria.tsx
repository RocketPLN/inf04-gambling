import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, ListOrdered, Shuffle } from "lucide-react";
import { Hero } from "../components/app/hero.js";
import { Button } from "../components/ui/button.js";
import { Input } from "../components/ui/input.js";
import {
  THEORY_CATEGORIES,
  THEORY_QUESTIONS,
  type TheoryQuestion,
} from "../data/theory.js";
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
const CATEGORIES = new Map(
  THEORY_CATEGORIES.map(({ id, label }) => [id, CATEGORY_NAMES[id] ?? label]),
);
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

const MODES = [
  {
    id: "test",
    title: "Test próbny",
    description: `${TEST_SIZE} różnych pytań. Wynik i wyjaśnienia na końcu.`,
    action: "Rozpocznij test",
    Icon: ClipboardList,
  },
  {
    id: "practice",
    title: "Losowe pytanie",
    description: "Po każdej odpowiedzi zobaczysz wyjaśnienie.",
    action: "Wylosuj pytanie",
    Icon: Shuffle,
  },
  {
    id: "ordered",
    title: "Pytania po kolei",
    description: "Zacznij od wybranego pytania i rozwiązuj kolejne.",
    action: "Rozwiązuj po kolei",
    Icon: ListOrdered,
  },
] as const;

type Session =
  | { kind: "setup" }
  | {
      kind: "question";
      mode: StudyMode;
      current: QuizQuestion;
      remaining: QuizQuestion[];
      answered: AnsweredQuestion[];
    }
  | {
      kind: "result";
      mode: Exclude<StudyMode, "practice">;
      answered: AnsweredQuestion[];
    };

function AnswerSheet({ session }: { session: Session }) {
  if (session.kind === "setup" || session.mode !== "test") return null;

  const { answered } = session;
  const total =
    answered.length +
    (session.kind === "question" ? session.remaining.length + 1 : 0);

  return (
    <aside className="theory-sheet" aria-labelledby="theory-sheet-title">
      <h2 id="theory-sheet-title">Karta odpowiedzi</h2>
      <p className="theory-sheet-caption">
        Zapisane odpowiedzi {answered.length} z {total}
      </p>
      <div className="theory-sheet-grid">
        {Array.from({ length: total }, (_, index) => {
          const answer = answered[index];
          if (session.kind === "result") {
            const correct = answer.selected === answer.question.poprawna;
            return (
              <button
                key={index}
                type="button"
                data-state={correct ? "correct" : "incorrect"}
                aria-label={`Pytanie ${index + 1}, odpowiedź ${correct ? "poprawna" : "błędna"}`}
                onClick={() => {
                  const details = document.getElementById(`answer-${index}`);
                  if (details instanceof HTMLDetailsElement) {
                    details.open = true;
                    details.querySelector("summary")?.focus();
                    details.scrollIntoView({ block: "start" });
                  }
                }}
              >
                {index + 1}
              </button>
            );
          }
          const state = answer
            ? "answered"
            : index === answered.length
              ? "current"
              : "empty";
          return (
            <span key={index} aria-hidden="true" data-state={state}>
              {index + 1}
            </span>
          );
        })}
      </div>
      {session.kind === "result" && (
        <p className="theory-sheet-caption theory-sheet-legend">
          <span>
            <i data-state="correct" /> Poprawna
          </span>
          <span>
            <i data-state="incorrect" /> Błędna
          </span>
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

function QuestionMedia({
  media,
  loading,
}: {
  media: NonNullable<TheoryQuestion["media"]>;
  loading?: "lazy";
}) {
  const [failed, setFailed] = useState(false);

  if (failed)
    return (
      <p className="mt-4 text-sm text-grafit">
        Nie udało się wczytać pliku do pytania.
      </p>
    );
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
  const [mode, setMode] = useState<StudyMode>("test");
  const [pool, setPool] = useState(QUESTION_POOLS[0]);
  const [session, setSession] = useState<Session>({ kind: "setup" });
  const [selected, setSelected] = useState<number | null>(null);
  const [startingId, setStartingId] = useState("");
  const [invalidStartingId, setInvalidStartingId] = useState(false);
  const focusStep = useCallback((element: HTMLElement | null) => {
    element?.focus();
  }, []);
  const canStartTest = pool.questions.length >= TEST_SIZE;
  const showsImmediateFeedback =
    session.kind === "question" && session.mode !== "test";
  const showPracticeResult = showsImmediateFeedback && selected !== null;

  function changePool(option: typeof pool) {
    setPool(option);
    setInvalidStartingId(false);
  }

  function start(mode: StudyMode, startIndex = 0) {
    if (mode === "test" && !canStartTest) return;
    const previousId =
      session.kind === "question" ? session.current.question.id : null;
    const questions =
      mode === "practice" && pool.questions.length > 1
        ? pool.questions.filter((question) => question.id !== previousId)
        : pool.questions;
    const planned =
      mode === "ordered"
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
    const startIndex = id
      ? pool.questions.findIndex((question) => question.id === id)
      : 0;
    if (startIndex < 0) {
      setInvalidStartingId(true);
      return;
    }
    start("ordered", startIndex);
  }

  function submit() {
    if (
      session.kind !== "question" ||
      session.mode === "practice" ||
      selected === null
    )
      return;
    const { mode, current: question, remaining: queue } = session;
    const answered = [...session.answered, { ...question, selected }];
    const [current, ...remaining] = queue;
    setSession(
      current
        ? { kind: "question", mode, current, remaining, answered }
        : { kind: "result", mode, answered },
    );
    setSelected(null);
  }

  const correctCount =
    session.kind === "result"
      ? session.answered.filter(
          ({ question, selected }) => selected === question.poprawna,
        ).length
      : 0;

  return (
    <div className="theory">
      {session.kind === "setup" ? (
        <Hero
          title="Teoria INF.04"
          description={`Baza zawiera ${THEORY_QUESTIONS.length} pytań z ${CATEGORIES.size} kategorii.`}
        />
      ) : (
        <h1 className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">
          {MODES.find(({ id }) => id === session.mode)?.title}
        </h1>
      )}

      <div className="theory-layout">
        {session.kind === "setup" && (
          <form
            className="theory-setup"
            onSubmit={(event) => {
              event.preventDefault();
              if (mode === "ordered") startOrdered();
              else start(mode);
            }}
          >
            <fieldset className="min-w-0">
              <legend className="mb-4 text-xl font-semibold tracking-tight">
                Tryb nauki
              </legend>
              <div className="grid gap-3">
                {MODES.map(({ id, title, description, Icon }) => (
                  <label key={id} className="theory-mode">
                    <Icon className="size-6 text-urzad" aria-hidden="true" />
                    <span>
                      <span className="block text-base font-semibold">
                        {title}
                      </span>
                      <span className="mt-1 block text-sm text-grafit">
                        {description}
                      </span>
                    </span>
                    <input
                      type="radio"
                      name="mode"
                      className="size-4 accent-urzad"
                      checked={mode === id}
                      onChange={() => setMode(id)}
                    />
                  </label>
                ))}
              </div>
              {mode === "ordered" && (
                <div className="mt-4 space-y-2">
                  <label
                    className="text-sm font-medium"
                    htmlFor="theory-start-id"
                  >
                    ID pierwszego pytania (opcjonalnie)
                  </label>
                  <Input
                    id="theory-start-id"
                    list="theory-pool-ids"
                    value={startingId}
                    placeholder={`np. ${pool.questions[0]?.id ?? ""}`}
                    aria-invalid={invalidStartingId}
                    aria-describedby="theory-start-id-message"
                    onChange={(event) => {
                      setStartingId(event.target.value);
                      setInvalidStartingId(false);
                    }}
                  />
                  <datalist id="theory-pool-ids">
                    {pool.questions.map(({ id }) => (
                      <option key={id} value={id} />
                    ))}
                  </datalist>
                  <p
                    id="theory-start-id-message"
                    role="status"
                    className="text-sm text-grafit"
                  >
                    {invalidStartingId ? (
                      <span className="text-pieczatka">
                        W wybranej puli nie ma pytania o tym ID.
                      </span>
                    ) : (
                      "Zostaw puste, aby zacząć od pierwszego pytania z puli."
                    )}
                  </p>
                </div>
              )}
            </fieldset>
            <fieldset className="min-w-0">
              <legend className="mb-4 text-xl font-semibold tracking-tight">
                Pula pytań
              </legend>
              <div className="theory-pool-list">
                {QUESTION_POOLS.map((option) => (
                  <label key={option.id} className="theory-pool">
                    <input
                      type="radio"
                      name="theory-pool"
                      className="size-4 accent-urzad"
                      checked={pool.id === option.id}
                      onChange={() => changePool(option)}
                    />
                    <span>{option.name}</span>
                    <span className="theory-pool-count">
                      {option.questions.length}
                      <span className="sr-only"> w puli</span>
                    </span>
                  </label>
                ))}
              </div>
              <select
                aria-label="Pula pytań"
                value={pool.id}
                className="theory-pool-select"
                onChange={(event) =>
                  changePool(QUESTION_POOLS[event.target.selectedIndex])
                }
              >
                {QUESTION_POOLS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name} ({option.questions.length})
                  </option>
                ))}
              </select>
            </fieldset>
            <div className="theory-start">
              <div aria-live="polite">
                {mode === "test" && !canStartTest ? (
                  <p className="text-sm text-sygnal">
                    Test wymaga {TEST_SIZE} pytań. Wybierz większą pulę lub{" "}
                    <button
                      className="cursor-pointer underline underline-offset-4"
                      type="button"
                      onClick={() => setMode("practice")}
                    >
                      ćwicz po jednym pytaniu
                    </button>
                    .
                  </p>
                ) : (
                  <p className="text-sm text-grafit">
                    <strong className="text-atrament">{pool.name}</strong> ·{" "}
                    {pool.questions.length} pytań w puli
                  </p>
                )}
              </div>
              <Button
                className="min-h-12 px-6"
                type="submit"
                disabled={
                  !pool.questions.length || (mode === "test" && !canStartTest)
                }
              >
                {MODES.find(({ id }) => id === mode)?.action}{" "}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </form>
        )}

        {session.kind === "question" && (
          <form
            className="theory-main"
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <div className="theory-question-meta">
              <p aria-live="polite">
                {session.mode === "practice"
                  ? "Jedno pytanie"
                  : `Pytanie ${session.answered.length + 1} z ${session.answered.length + 1 + session.remaining.length}`}
              </p>
              {session.mode === "ordered" && (
                <p className="font-mono">ID {session.current.question.id}</p>
              )}
              <p>{CATEGORIES.get(session.current.question.kat)}</p>
            </div>
            {session.mode !== "practice" && (
              <progress
                className="mb-5 block h-1.5 w-full accent-urzad"
                aria-label="Ukończone pytania"
                value={session.answered.length}
                max={session.answered.length + 1 + session.remaining.length}
              />
            )}
            <fieldset
              key={session.current.question.id}
              className="min-w-0"
              aria-labelledby="theory-question"
            >
              <div
                id="theory-question"
                ref={focusStep}
                tabIndex={-1}
                className="theory-question-title"
              >
                {session.current.question.trescHtml ? (
                  <div
                    className="theory-question-content"
                    dangerouslySetInnerHTML={{
                      __html: session.current.question.trescHtml,
                    }}
                  />
                ) : (
                  session.current.question.tresc
                )}
              </div>
              {session.current.question.media && (
                <QuestionMedia media={session.current.question.media} />
              )}
              <div className="theory-answers">
                {session.current.order.map((index, position) => {
                  const content = (
                    <>
                      <span className="theory-answer-letter" aria-hidden="true">
                        {String.fromCharCode(65 + position)}
                      </span>
                      <span className="min-w-0 whitespace-pre-wrap break-words">
                        {session.current.question.odpowiedzi[index]}
                      </span>
                    </>
                  );
                  if (showsImmediateFeedback) {
                    const state =
                      showPracticeResult &&
                      index === session.current.question.poprawna
                        ? "correct"
                        : showPracticeResult && index === selected
                          ? "incorrect"
                          : undefined;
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
              <div
                className="theory-practice-result"
                tabIndex={-1}
                ref={focusStep}
              >
                <p
                  className={
                    selected === session.current.question.poprawna
                      ? "text-doba"
                      : "text-pieczatka"
                  }
                >
                  <strong>
                    {selected === session.current.question.poprawna
                      ? "Dobra odpowiedź."
                      : "Błędna odpowiedź."}
                  </strong>
                </p>
                <p className="whitespace-pre-wrap break-words">
                  <strong>Poprawna odpowiedź:</strong>{" "}
                  {
                    session.current.question.odpowiedzi[
                      session.current.question.poprawna
                    ]
                  }
                </p>
                <p className="whitespace-pre-wrap break-words text-grafit">
                  {session.current.question.wyjasnienie}
                </p>
              </div>
            )}
            <div className="theory-actions">
              {session.mode === "practice" && showPracticeResult && (
                <Button
                  className="theory-primary"
                  type="button"
                  onClick={() => start("practice")}
                >
                  Następne pytanie
                </Button>
              )}
              {session.mode === "ordered" && showPracticeResult && (
                <Button className="theory-primary" type="submit">
                  {session.remaining.length
                    ? "Następne pytanie"
                    : "Zobacz podsumowanie"}
                </Button>
              )}
              {session.mode === "test" && (
                <Button
                  className="theory-primary"
                  type="submit"
                  disabled={selected === null}
                >
                  {session.remaining.length
                    ? "Zatwierdź i przejdź dalej"
                    : "Sprawdź wynik"}
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                onClick={() => setSession({ kind: "setup" })}
              >
                Wróć do wyboru
              </Button>
            </div>
          </form>
        )}

        {session.kind === "result" && (
          <section className="theory-main" aria-labelledby="quiz-result">
            <h2
              id="quiz-result"
              ref={focusStep}
              tabIndex={-1}
              className="theory-question-title"
            >
              Wynik
            </h2>
            <p className="theory-score" role="status">
              <strong>
                {correctCount}
                <span> / {session.answered.length}</span>
              </strong>
              <span>
                Poprawne odpowiedzi ·{" "}
                {Math.round((correctCount * 100) / session.answered.length)}%
              </span>
            </p>
            <div className="theory-actions">
              <Button
                className="theory-primary"
                onClick={() => start(session.mode)}
              >
                {session.mode === "test"
                  ? "Rozpocznij kolejny test"
                  : "Zacznij od początku"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setSession({ kind: "setup" })}
              >
                Wróć do wyboru
              </Button>
            </div>
            <h3 className="theory-review-title">Przegląd odpowiedzi</h3>
            <ol className="theory-review" aria-label="Przegląd odpowiedzi">
              {session.answered.map(({ question, selected }, index) => (
                <li key={question.id}>
                  <details id={`answer-${index}`}>
                    <summary>
                      <span
                        className={
                          selected === question.poprawna
                            ? "text-doba"
                            : "text-pieczatka"
                        }
                      >
                        {index + 1}.{" "}
                        {selected === question.poprawna ? "Poprawna" : "Błędna"}
                      </span>
                      <span className="theory-review-question">
                        {question.tresc}
                      </span>
                    </summary>
                    <div className="space-y-2 border-t border-linia p-3 text-sm">
                      {question.trescHtml && (
                        <div
                          className="theory-question-content"
                          dangerouslySetInnerHTML={{
                            __html: question.trescHtml,
                          }}
                        />
                      )}
                      {question.media && (
                        <QuestionMedia media={question.media} loading="lazy" />
                      )}
                      <p className="whitespace-pre-wrap break-words">
                        <strong>Twoja odpowiedź:</strong>{" "}
                        {question.odpowiedzi[selected]}
                      </p>
                      <p className="whitespace-pre-wrap break-words">
                        <strong>Poprawna odpowiedź:</strong>{" "}
                        {question.odpowiedzi[question.poprawna]}
                      </p>
                      <p className="whitespace-pre-wrap break-words text-grafit">
                        {question.wyjasnienie}
                      </p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        )}
        <AnswerSheet session={session} />
      </div>
    </div>
  );
}

export const Route = createFileRoute("/teoria")({
  component: TheoryPage,
  head: () => ({ meta: [{ title: "Teoria INF.04 — pytania i test" }] }),
});
