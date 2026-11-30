import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Short fade-up as content enters the viewport. Content is never gated on it for long. */
export const Reveal = ({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
};

/** Section titles stay smaller than the page H1 so one heading owns the page. */
export const sectionTitleClass =
  "mt-3 max-w-3xl font-sans text-[clamp(1.85rem,3.2vw,2.4rem)] font-semibold leading-snug tracking-tight";

/** Mono label like "02 — Projects". */
export const Eyebrow = ({
  index,
  children,
  tone = "paper",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "paper" | "ink";
  className?: string;
}) => (
  <p
    className={cn(
      "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]",
      tone === "ink" ? "text-ink-muted" : "text-muted-foreground",
      className
    )}
  >
    {index && (
      <>
        <span className={tone === "ink" ? "text-ink-accent" : "text-primary"}>{index}</span>
        <span aria-hidden className={cn("h-px w-8", tone === "ink" ? "bg-ink-border" : "bg-border")} />
      </>
    )}
    <span>{children}</span>
  </p>
);

export const SectionHeading = ({
  id,
  index,
  label,
  title,
  intro,
  tone = "paper",
  className,
}: {
  id?: string;
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "paper" | "ink";
  className?: string;
}) => (
  <Reveal className={cn("mb-12 md:mb-16", className)}>
    <p
      className={cn(
        "font-mono text-xs tracking-[0.16em]",
        tone === "ink" ? "text-ink-accent" : "text-primary"
      )}
    >
      {index}
    </p>
    <h2 id={id} className={sectionTitleClass}>
      {label}
    </h2>
    {title && (
      <p
        className={cn(
          "mt-3 max-w-2xl text-lg leading-relaxed",
          tone === "ink" ? "text-ink-muted" : "text-foreground/85"
        )}
      >
        {title}
      </p>
    )}
    {intro && (
      <p
        className={cn(
          "mt-3 max-w-2xl text-lg leading-relaxed",
          tone === "ink" ? "text-ink-muted" : "text-muted-foreground"
        )}
      >
        {intro}
      </p>
    )}
  </Reveal>
);

/** Technology tag attached to a specific piece of work. */
export const Chip = ({ children, tone = "paper" }: { children: ReactNode; tone?: "paper" | "ink" }) => (
  <span
    className={cn(
      "inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] leading-5",
      tone === "ink"
        ? "border-ink-border bg-ink-raised text-ink-foreground/80"
        : "border-border bg-secondary/70 text-foreground/75"
    )}
  >
    {children}
  </span>
);
