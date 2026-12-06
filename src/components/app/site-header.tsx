import { Link, useRouterState } from "@tanstack/react-router";
import { FileCode, Moon, Sun } from "lucide-react";
import { DEFAULT_SEARCH } from "@/lib/search.js";
import { cn } from "@/lib/utils";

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
      className="theme-control ml-auto grid size-10 cursor-pointer place-items-center rounded-md border border-nav-border text-nav-foreground hover:bg-nav-foreground/10 focus-visible:outline-nav-accent"
    >
      <span className="theme-to-dark">
        <Moon className="size-4.5" aria-hidden="true" />
        <span className="sr-only">Włącz ciemny motyw</span>
      </span>
      <span className="theme-to-light">
        <Sun className="size-4.5" aria-hidden="true" />
        <span className="sr-only">Włącz jasny motyw</span>
      </span>
    </button>
  );
}

const navLink = "relative inline-flex h-full items-center px-2 text-sm font-medium text-nav-muted hover:text-nav-foreground focus-visible:outline-nav-accent sm:px-4";
const activeLink = "text-nav-foreground after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-nav-accent sm:after:inset-x-4";

export function SiteHeader() {
  const isExam = useRouterState({ select: (state) => state.location.pathname.startsWith("/egzamin/") });

  return (
    <header className="border-b border-nav-border bg-nav text-nav-foreground">
      <div className="mx-auto flex min-h-16 max-w-[1240px] items-center gap-x-2.5 px-4 sm:gap-x-7 sm:px-6">
        <Link to="/" search={DEFAULT_SEARCH} className="flex shrink-0 items-center gap-1.5 rounded-sm focus-visible:outline-nav-accent sm:gap-2.5">
          <span className="site-logo grid size-8 shrink-0 place-items-center text-nav-accent">
            <FileCode className="size-6" aria-hidden="true" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight sm:text-base">INF.04</span>
        </Link>

        <nav className="flex self-stretch sm:border-l sm:border-nav-border sm:pl-3" aria-label="Nawigacja główna">
          <Link
            to="/"
            search={DEFAULT_SEARCH}
            activeOptions={{ exact: true, includeSearch: false }}
            className={cn(navLink, isExam && activeLink)}
            activeProps={{ className: activeLink }}
          >
            Arkusze
          </Link>
          <Link
            to="/teoria"
            search={DEFAULT_SEARCH}
            activeOptions={{ exact: true, includeSearch: false }}
            className={navLink}
            activeProps={{ className: activeLink }}
          >
            Teoria
          </Link>
        </nav>
        <ThemeControl />
      </div>
    </header>
  );
}
