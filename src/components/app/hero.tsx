import type { ReactNode } from "react";

interface HeroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function Hero({ title, description, children }: HeroProps) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
      <div>
        <h1 className="text-[clamp(2rem,4vw,2.875rem)] leading-[1.1] font-semibold tracking-[-0.045em]">{title}</h1>
        <p className="mt-2 text-sm text-grafit sm:text-base">{description}</p>
      </div>
      {children}
    </header>
  );
}
