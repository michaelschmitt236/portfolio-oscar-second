import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects, moreProjects, type Project } from "@/content";
import { Reveal, SectionHeading } from "./Section";
import { cn } from "@/lib/utils";

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const openEase = [0.16, 0.84, 0.28, 1] as [number, number, number, number];
const turnEase = [0.4, 0.02, 0.18, 1] as [number, number, number, number];

const useWideBook = () => {
  const query = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return wide;
};

type Turn = { from: number; to: number; dir: 1 | -1 };

const leftShell =
  "overflow-hidden rounded-t-lg bg-card shadow-[inset_-26px_0_32px_-26px_rgba(0,0,0,0.85)] lg:h-full lg:rounded-l-lg lg:rounded-tr-none";
const rightShell =
  "overflow-hidden rounded-b-lg bg-card shadow-[inset_26px_0_32px_-26px_rgba(0,0,0,0.85)] lg:h-full lg:rounded-r-lg lg:rounded-bl-none lg:border-l lg:border-border/80";

const PageImage = ({ project }: { project: Project }) => (
  <figure className="flex h-full flex-col">
    <div className="relative overflow-hidden rounded-md border border-border bg-muted">
      <img
        src={project.image}
        alt={`${project.title} product page`}
        width={960}
        height={616}
        decoding="async"
        className="aspect-[960/616] w-full object-cover object-top"
      />
      {project.annotations?.map((a, i) => (
        <span
          key={a.note}
          aria-hidden
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
          className="absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary font-mono text-xs font-medium text-primary-foreground shadow-[0_0_0_4px_hsl(var(--primary)/0.25)]"
        >
          {i + 1}
        </span>
      ))}
    </div>
    {project.annotations && (
      <figcaption>
        <ol className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
          {project.annotations.map((a, i) => (
            <li key={a.note} className="flex gap-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary font-mono text-[10px] text-primary-foreground">
                {i + 1}
              </span>
              {a.note}
            </li>
          ))}
        </ol>
      </figcaption>
    )}
  </figure>
);

const PageCopy = ({ project, index, linked }: { project: Project; index: number; linked: boolean }) => (
  <div className="flex h-full flex-col">
    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
      <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
      <span aria-hidden> · </span>
      {project.category}
    </p>
    <h3 className="mt-3 font-sans text-2xl font-semibold leading-tight tracking-tight md:text-[1.75rem]">{project.title}</h3>
    <p className="mt-6 text-xl leading-snug text-foreground">{project.problem}</p>
    {project.summary && <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>}
    {project.contribution && (
      <p className="mt-4 leading-relaxed">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">My role · </span>
        {project.contribution}
      </p>
    )}
    {project.outcome && (
      <p className="mt-2 leading-relaxed">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">Result · </span>
        {project.outcome}
      </p>
    )}
    <div className="mt-auto flex items-end justify-between gap-4 pt-8">
      {linked ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
        >
          Visit {hostOf(project.link)}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 font-medium text-primary">
          Visit {hostOf(project.link)}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      )}
      <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
    </div>
  </div>
);

const PageFace = ({
  project,
  index,
  side,
  linked,
}: {
  project: Project;
  index: number;
  side: "left" | "right";
  linked: boolean;
}) => (
  <div className={cn(side === "left" ? leftShell : rightShell, "px-5 py-6 md:px-7 md:py-8")}>
    {side === "left" ? <PageImage project={project} /> : <PageCopy project={project} index={index} linked={linked} />}
  </div>
);

/** Tallest spread sets the book height so a turn does not resize the page. */
const SpreadSizer = () => (
  <div className="invisible col-start-1 row-start-1 hidden lg:grid" aria-hidden inert>
    {featuredProjects.map((project, index) => (
      <div key={project.title} className="col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-2">
        <PageFace side="left" project={project} index={index} linked={false} />
        <PageFace side="right" project={project} index={index} linked={false} />
      </div>
    ))}
  </div>
);

/**
 * One leaf rotates on the spine.
 * Forward: the right page turns onto the left, revealing the next spread.
 * Backward: the left page turns onto the right, revealing the previous spread.
 */
const TurningLeaf = ({ turn, onDone }: { turn: Turn; onDone: () => void }) => {
  const forward = turn.dir === 1;
  const from = featuredProjects[turn.from];
  const to = featuredProjects[turn.to];

  return (
    <motion.div
      className="absolute inset-y-0 z-20 w-1/2"
      style={{
        left: forward ? "50%" : "0%",
        transformOrigin: forward ? "left center" : "right center",
        transformStyle: "preserve-3d",
      }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: forward ? -180 : 180 }}
      transition={{ duration: 0.9, ease: turnEase }}
      onAnimationComplete={onDone}
    >
      <div
        className="absolute inset-0 bg-card"
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "translateZ(1px)" }}
      >
        <PageFace side={forward ? "right" : "left"} project={from} index={turn.from} linked={false} />
      </div>
      <div
        className="absolute inset-0 bg-card"
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg) translateZ(1px)",
        }}
      >
        <PageFace side={forward ? "left" : "right"} project={to} index={turn.to} linked={false} />
      </div>
    </motion.div>
  );
};

const BookEdges = ({ children }: { children: ReactNode }) => (
  <div className="relative">
    <div aria-hidden className="pointer-events-none absolute bottom-3 right-[-7px] top-3 hidden w-[7px] rounded-r-md bg-[hsl(222_10%_30%)] ring-1 ring-border lg:block" />
    <div aria-hidden className="pointer-events-none absolute bottom-5 right-[-13px] top-5 hidden w-[6px] rounded-r-md bg-[hsl(222_10%_26%)] ring-1 ring-border lg:block" />
    <div className="relative rounded-xl bg-[hsl(222_11%_20%)] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_32px_64px_-36px_rgba(0,0,0,0.45)] ring-1 ring-border md:p-2.5">
      {children}
    </div>
  </div>
);

const Work = () => {
  const wide = useWideBook();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const turnRef = useRef<Turn | null>(null);
  turnRef.current = turn;

  const count = featuredProjects.length;
  const active = turn ? turn.to : index;
  const project = featuredProjects[index];

  const settle = () => {
    const current = turnRef.current;
    if (!current) return;
    setIndex(current.to);
    setTurn(null);
  };

  useEffect(() => {
    if (!wide && turnRef.current) settle();
  }, [wide]);

  const go = (next: number) => {
    if (next < 0 || next >= count || next === index || turn) return;
    if (reduce || !wide) {
      setIndex(next);
      return;
    }
    setTurn({ from: index, to: next, dir: next > index ? 1 : -1 });
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = i === count - 1 ? 0 : i + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = i === 0 ? count - 1 : i - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    if (turn || next === index) return;
    go(next);
    tabs.current[next]?.focus();
  };

  const leftIndex = turn ? (turn.dir === 1 ? turn.from : turn.to) : index;
  const rightIndex = turn ? (turn.dir === 1 ? turn.to : turn.from) : index;

  return (
    <section id="work" aria-labelledby="work-title" className="pb-20 pt-16 md:pb-28 md:pt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="work-title"
          index="01"
          label="Projects"
          title={
            <>
              APIs, migrations, and the <span className="font-semibold text-primary">release path</span> around them.
            </>
          }
        />

        <div
          role="tablist"
          aria-label="Selected projects"
          className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {featuredProjects.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.title}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                type="button"
                role="tab"
                id={`project-tab-${i}`}
                aria-selected={selected}
                aria-controls="project-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(event) => onTabKey(event, i)}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-left transition-colors duration-150",
                  selected
                    ? "border-primary/60 bg-accent text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                )}
              >
                <span className={cn("font-mono text-xs", selected ? "text-primary" : "text-muted-foreground")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium tracking-tight">{item.title}</span>
              </button>
            );
          })}
        </div>

        <div>
          <BookEdges>
            <div
              role="tabpanel"
              id="project-panel"
              aria-labelledby={`project-tab-${active}`}
              className="grid"
            >
              <SpreadSizer />
              <div className="col-start-1 row-start-1 h-full">
                {wide ? (
                  <div className="relative grid h-full grid-cols-1 lg:grid-cols-2" style={{ perspective: "2200px" }}>
                    <div aria-hidden={turn?.dir === 1 ? true : undefined} className="h-full">
                      <PageFace side="left" project={featuredProjects[leftIndex]} index={leftIndex} linked={!turn} />
                    </div>
                    <div aria-hidden={turn?.dir === -1 ? true : undefined} className="h-full">
                      <PageFace side="right" project={featuredProjects[rightIndex]} index={rightIndex} linked={!turn} />
                    </div>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-7 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/50 to-transparent lg:block"
                    />
                    {turn && <TurningLeaf turn={turn} onDone={settle} />}
                  </div>
                ) : (
                  <div style={{ perspective: "1400px" }}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={project.title}
                        initial={reduce ? { opacity: 0 } : { rotateY: -58 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { rotateY: 58, transition: { duration: 0.32, ease: turnEase } }}
                        transition={{ duration: 0.5, ease: openEase }}
                        style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                      >
                        <PageFace side="left" project={project} index={index} linked />
                        <PageFace side="right" project={project} index={index} linked />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
          </BookEdges>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={!!turn || index === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm transition-colors duration-150 hover:border-foreground/40 disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
              Previous
            </button>
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground">
              {String(active + 1).padStart(2, "0")}
              <span aria-hidden> / </span>
              <span className="sr-only"> of </span>
              {String(count).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={!!turn || index === count - 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm transition-colors duration-150 hover:border-foreground/40 disabled:pointer-events-none disabled:opacity-35"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        {moreProjects.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h3 className="font-sans text-xl font-semibold tracking-tight">Also built</h3>
            <ul className="mt-6 border-t border-border">
              {moreProjects.map((p) => (
                <Reveal as="li" key={p.title} className="border-b border-border">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4 transition-colors duration-150 hover:bg-secondary/60 md:grid-cols-[6rem_12rem_minmax(0,1fr)_auto] md:gap-6 md:px-2"
                  >
                    <img
                      src={p.image}
                      alt=""
                      width={96}
                      height={62}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[96/62] w-full rounded border border-border object-cover object-top"
                    />
                    <span>
                      <span className="block text-lg font-semibold tracking-tight">{p.title}</span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.category}</span>
                      <span className="mt-1 block text-sm text-muted-foreground md:hidden">{p.problem}</span>
                    </span>
                    <span className="hidden text-muted-foreground md:block">{p.problem}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors duration-150 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                      <span className="sr-only">Visit {p.title} (opens in a new tab)</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
