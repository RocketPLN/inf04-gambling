import { Link } from "@tanstack/react-router";
import { DEFAULT_SEARCH } from "@/lib/search.js";

export interface HeroProps {
  yearFrom: number;
  yearTo: number;
}

export function Hero({ yearFrom, yearTo }: HeroProps) {
  return (
    <section className="border-b border-linia pb-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-atrament">Arkusze INF.04</h1>
          <p className="m-0 mt-2 max-w-[58ch] text-sm leading-relaxed text-grafit">
            Egzaminy praktyczne technika programisty z lat {yearFrom}–{yearTo}.
          </p>
        </div>
        <Link to="/teoria" search={DEFAULT_SEARCH} className="text-sm font-medium text-urzad underline underline-offset-4 hover:text-atrament focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-urzad">
          Przejdź do ćwiczeń z teorii
        </Link>
      </div>
    </section>
  );
}
