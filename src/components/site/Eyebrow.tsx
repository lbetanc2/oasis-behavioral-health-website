import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The small spaced label with a rule that sits above headings. */
export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em]",
        tone === "light" ? "text-on-teal-gold" : "text-primary/80",
      )}
    >
      <span
        aria-hidden
        className={cn("h-px w-6", tone === "light" ? "bg-gold" : "bg-current opacity-60")}
      />
      {children}
    </p>
  );
}

/** Renders a title with its last word (or a given ending) as the italic accent. */
export function AccentTitle({
  title,
  accent,
  tone = "dark",
}: {
  title: string;
  accent?: string;
  tone?: "dark" | "light";
}) {
  const ending = accent ?? title.slice(title.lastIndexOf(" ") + 1);
  const start = title.endsWith(ending) ? title.slice(0, title.length - ending.length) : `${title} `;
  return (
    <>
      {start}
      <span className={tone === "light" ? "accent-word-light" : "accent-word"}>{ending}</span>
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-4xl text-primary-deep sm:text-5xl">
        <AccentTitle title={title} {...(accent ? { accent } : {})} />
      </h2>
    </div>
  );
}
