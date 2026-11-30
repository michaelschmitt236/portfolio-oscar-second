import { ArrowDown } from "lucide-react";
import { caseStudy, type CaseStep, type DiagramNode } from "@/content";
import { scrollToStep, useActiveStep } from "@/hooks/useActiveStep";
import { Chip, Eyebrow, Reveal, sectionTitleClass } from "./Section";
import CountUp from "./CountUp";
import { cn } from "@/lib/utils";

const stepIds = caseStudy.steps.map((s) => `case-${s.id}`);

/* ---------- Diagram: highlights the nodes the current step is about ---------- */

const Node = ({ id, title, sub, focus }: { id: DiagramNode; title: string; sub?: string; focus: DiagramNode[] }) => {
  const on = focus.includes(id);
  return (
    <div
      className={cn(
        "rounded-lg border px-3.5 py-2.5 transition-[opacity,border-color,background-color] duration-300",
        on ? "border-ink-accent/80 bg-ink-accent/10 opacity-100" : "border-ink-border bg-ink-raised opacity-40"
      )}
    >
      <p className={cn("text-sm font-semibold", on && "text-ink-accent")}>{title}</p>
      {sub && <p className="mt-0.5 font-mono text-[11px] leading-snug text-ink-muted">{sub}</p>}
    </div>
  );
};

const Down = () => <ArrowDown className="mx-auto h-3.5 w-3.5 text-ink-muted" aria-hidden />;

const Diagram = ({ focus }: { focus: DiagramNode[] }) => (
  <figure className="rounded-xl border border-ink-border bg-ink p-5">
    <p className="sr-only">
      System diagram: a daily import file enters a C# background service that keeps a unique source-record key so a
      retry does not reopen a case. An ASP.NET Core REST API serves an Angular work queue where analysts investigate
      and close unmatched transactions. SQL Server stores cases and their audit history. A filtered index stops the
      queue lookup from scanning closed cases. A status column is added, backfilled, and checked before readers switch,
      so old and new API versions run together. The API and worker are separate Docker images on Kubernetes, with
      readiness and liveness probes, CPU and memory limits, xUnit tests against SQL Server, and a CI/CD pipeline that
      promotes the tested image digest.
    </p>
    <div aria-hidden className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-x-4 gap-y-1.5">
      <Node id="files" title="Daily import file" sub="source-record key" focus={focus} />
      <Node id="queue" title="Angular work queue" sub="unmatched transactions" focus={focus} />
      <Down />
      <Down />
      <Node id="worker" title="C# background service" sub="daily file import" focus={focus} />
      <Node id="cases" title="SQL Server" sub="cases · audit history" focus={focus} />
      <Down />
      <Down />
      <Node id="api" title="ASP.NET Core API" sub="REST" focus={focus} />
      <Node id="index" title="Filtered index" sub="closed cases" focus={focus} />
      <Down />
      <span />
      <Node id="migrate" title="Two-release migration" sub="status column · backfill" focus={focus} />
      <span />
    </div>
    <div
      aria-hidden
      className={cn(
        "mt-4 rounded-lg border border-dashed px-3.5 py-2.5 transition-[opacity,border-color] duration-300",
        focus.includes("ops") ? "border-ink-accent/80 opacity-100" : "border-ink-border opacity-40"
      )}
    >
      <p className="font-mono text-[11px] leading-relaxed text-ink-foreground/85">
        Docker images · Kubernetes probes and limits · xUnit · CI/CD
      </p>
    </div>
  </figure>
);

const CaseTitle = ({ title, accent }: { title: string; accent?: string }) => {
  if (!accent) return <>{title}</>;
  const at = title.indexOf(accent);
  if (at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className="italic text-ink-accent">{accent}</span>
      {title.slice(at + accent.length)}
    </>
  );
};

/* ---------- Story steps ---------- */

const StepBody = ({ step }: { step: CaseStep }) => (
  <div className="text-lg leading-relaxed text-ink-foreground/85">
    {step.headline && (
      <p className="font-sans text-5xl font-semibold tabular-nums leading-none tracking-tight text-ink-accent md:text-6xl">
        <CountUp value={step.headline} />
      </p>
    )}
    {step.body && <p className={cn(step.headline && "mt-3")}>{step.body}</p>}
    {step.list && (
      <ul className="space-y-3">
        {step.list.map((item) => (
          <li key={item} className="relative pl-6 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-3 before:bg-ink-accent">
            {item}
          </li>
        ))}
      </ul>
    )}
    {step.decisions && (
      <ol className="space-y-5">
        {step.decisions.map((d, i) => (
          <li key={d.title} className="grid grid-cols-[auto_1fr] gap-3">
            <span className="mt-1 grid h-6 w-6 place-items-center rounded-full border border-ink-accent/60 font-mono text-[11px] text-ink-accent">
              {String.fromCharCode(65 + i)}
            </span>
            <div>
              <p className="font-semibold text-ink-foreground">{d.title}</p>
              <p className="mt-1 text-base text-ink-muted">{d.tradeoff}</p>
            </div>
          </li>
        ))}
      </ol>
    )}
    {step.stats && (
      <dl
        className={cn(
          "grid gap-px overflow-hidden rounded-lg border border-ink-border bg-ink-border",
          step.stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2",
        )}
      >
        {step.stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 bg-ink-raised p-5">
            <dt className="order-last text-sm leading-snug text-ink-muted">{s.label}</dt>
            <dd className="font-sans text-4xl font-semibold tabular-nums leading-none text-ink-foreground">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    )}
  </div>
);

const CaseStudy = () => {
  const activeId = useActiveStep(stepIds);
  const activeIndex = Math.max(0, stepIds.indexOf(activeId));
  const active = caseStudy.steps[activeIndex];

  return (
    <section id="case-study" aria-labelledby="case-title" className="relative border-t border-border py-20 text-foreground md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <Eyebrow index="02" tone="ink">
            {caseStudy.eyebrow}
          </Eyebrow>
          <h2 id="case-title" className={sectionTitleClass}>
            <CaseTitle title={caseStudy.title} accent={caseStudy.titleAccent} />
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ink-muted">{caseStudy.lede}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
            {caseStudy.stack.map((t) => (
              <li key={t}>
                <Chip tone="ink">{t}</Chip>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* Story — scrolls normally */}
          <ol className="order-2 lg:order-1">
            {caseStudy.steps.map((step, i) => {
              const isActive = i === activeIndex;
              return (
                <li
                  key={step.id}
                  id={stepIds[i]}
                  className="flex flex-col justify-center border-t border-ink-border py-10 lg:min-h-[62vh] lg:py-16"
                >
                  <h3 className="flex items-baseline gap-3">
                    <span className={cn("font-mono text-xs transition-colors duration-300", isActive ? "text-ink-accent" : "text-ink-muted")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-2xl font-semibold tracking-tight">{step.label}</span>
                  </h3>
                  <div className={cn("mt-5 transition-opacity duration-300 lg:opacity-[0.55]", isActive && "lg:opacity-100")}>
                    <StepBody step={step} />
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Diagram — pinned on large screens while the story scrolls past */}
          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  <span className="text-ink-accent">{String(activeIndex + 1).padStart(2, "0")}</span> / 0
                  {caseStudy.steps.length} · {active.label}
                </p>
                <nav aria-label="Case study steps" className="hidden gap-1.5 lg:flex">
                  {caseStudy.steps.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollToStep(stepIds[i])}
                      aria-label={`Go to ${s.label}`}
                      aria-current={i === activeIndex ? "step" : undefined}
                      className={cn(
                        "h-2 rounded-full transition-all duration-200",
                        i === activeIndex ? "w-6 bg-ink-accent" : "w-2 bg-ink-border hover:bg-ink-muted"
                      )}
                    />
                  ))}
                </nav>
              </div>
              <Diagram focus={active.focus} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
