import { Link, useRouterState, useSearch } from "@tanstack/react-router";
import { BookOpen, Files, Moon, SquareTerminal, Sun } from "lucide-react";
import { DEFAULT_SEARCH } from "@/lib/search.js";
import { cn } from "@/lib/utils.js";

function ThemeControl() {
  function toggleTheme() {
    const root = document.documentElement;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = root.dataset.theme === "dark" || (root.dataset.theme === undefined && prefersDark);
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem("inf04.theme", next);
    } catch {
      // The control still works when storage is disabled.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-control grid size-11 justify-self-end cursor-pointer place-items-center rounded-full border border-nav-foreground/25 text-nav-foreground hover:bg-nav-foreground/10 focus-visible:outline-nav-accent"
    >
      <span className="theme-to-dark">
        <Moon className="size-5" aria-hidden="true" />
        <span className="sr-only">Włącz ciemny motyw</span>
      </span>
      <span className="theme-to-light">
        <Sun className="size-5" aria-hidden="true" />
        <span className="sr-only">Włącz jasny motyw</span>
      </span>
    </button>
  );
}

const navLink = "flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-medium text-nav-muted transition-colors hover:bg-white/10 hover:text-nav-foreground focus-visible:outline-nav-accent sm:px-5 sm:text-base";
const activeLink = "bg-nav-accent/15 text-nav-foreground";

export function SiteHeader() {
  const search = useSearch({ from: "__root__" });
  const isExam = useRouterState({ select: (state) => state.location.pathname.startsWith("/egzamin/") });

  return (
    <header className="bg-nav text-nav-foreground">
      <div className="mx-auto grid min-h-16 max-w-[1240px] grid-cols-[auto_1fr_auto] items-center gap-1 px-3 sm:min-h-[76px] sm:grid-cols-[1fr_auto_1fr] sm:px-6">
        <Link to="/" search={DEFAULT_SEARCH} className="flex min-h-11 items-center gap-2 justify-self-start rounded-sm focus-visible:outline-nav-accent">
          <SquareTerminal className="site-logo size-7 text-nav-accent max-[360px]:hidden sm:size-8" aria-hidden="true" />
          <span className="font-mono text-lg font-semibold tracking-tight sm:text-[22px]">INF.04</span>
        </Link>
        <nav className="flex justify-self-center gap-1" aria-label="Nawigacja główna">
          <Link
            to="/"
            search={search}
            activeOptions={{ exact: true, includeSearch: false }}
            className={cn(navLink, isExam && activeLink)}
            activeProps={{ className: activeLink }}
          >
            <Files className="hidden size-[18px] sm:block" aria-hidden="true" />
            Arkusze
          </Link>
          <Link
            to="/teoria"
            search={search}
            activeOptions={{ exact: true, includeSearch: false }}
            className={navLink}
            activeProps={{ className: activeLink }}
          >
            <BookOpen className="hidden size-[18px] sm:block" aria-hidden="true" />
            Teoria
          </Link>
        </nav>
        <ThemeControl />
      </div>
    </header>
  );
}
