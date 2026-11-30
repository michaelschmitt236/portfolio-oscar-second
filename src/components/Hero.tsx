import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { heroStats, profile } from "@/content";
import CountUp from "@/components/CountUp";

const lines = [
  { key: "SRC-10482", amount: "18420.00", tag: "unmatched" },
  { key: "SRC-10483", amount: "920.50", tag: "unmatched" },
  { key: "SRC-10482", amount: "18420.00", tag: "retry" },
];

/** Where each line starts in the 8.8s read, as a fraction of that loop. */
const beats = {
  title: 0.02,
  rows: [0.16, 0.3, 0.44],
  note: 0.58,
} as const;

/** Highlighter that fills a line from the left, the way a line is read. */
const ReadingSweep = ({ start }: { start: number }) => (
  <span
    aria-hidden
    className="reading-sweep pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/30"
    style={{ animationDelay: `${start * 8.8}s` }}
  >
    <span className="absolute inset-y-0 right-0 w-px bg-primary" />
  </span>
);

const Marker = ({ n, className = "" }: { n: number; className?: string }) => (
  <span
    aria-hidden
    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary font-mono text-[10px] font-medium text-primary-foreground ${className}`}
  >
    {n}
  </span>
);

/** Input → output example of the daily import described in the Crédit Agricole experience. */
const ImportToCases = () => (
  <figure className="relative">
    <div className="grid overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-24px_rgba(0,0,0,0.65)] sm:grid-cols-[minmax(0,1.12fr)_auto_minmax(0,0.88fr)]">
      {/* Input: a daily import file */}
      <div className="p-5">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Input · daily_import.csv</p>
        <div className="rounded-md border border-border bg-background p-4 pl-5 text-[11px] leading-tight text-foreground/80">
          <div className="flex items-start justify-between gap-3">
            <div className="relative rounded-sm px-2 py-1.5 ring-1 ring-primary/60">
              <ReadingSweep start={beats.title} />
              <p className="relative font-semibold tracking-wide text-foreground">DAILY IMPORT</p>
              <p className="relative text-muted-foreground">Unmatched rows</p>
              <Marker n={1} className="absolute -left-2.5 -top-2.5" />
            </div>
            <p className="whitespace-nowrap text-right font-mono">
              ROWS
              <br />
              <span className="text-foreground">3</span>
            </p>
          </div>
          <div className="relative mt-4 space-y-1.5 rounded-sm px-2 py-2 font-mono ring-1 ring-primary/60">
            <Marker n={2} className="absolute -left-2.5 -top-2.5" />
            {lines.map((l, i) => (
              <div key={`${l.key}-${l.tag}`} className="relative grid grid-cols-[6.2rem_minmax(0,1fr)_auto] gap-2">
                <ReadingSweep start={beats.rows[i]} />
                <span className="relative">{l.key}</span>
                <span className="relative truncate font-sans">{l.amount}</span>
                <span className="relative whitespace-nowrap">{l.tag}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end border-t border-dashed border-border pt-2.5">
            <span className="relative rounded-sm px-2 py-1 font-mono font-semibold text-foreground ring-1 ring-primary/60">
              <ReadingSweep start={beats.note} />
              <span className="relative">Retry did not reopen</span>
              <Marker n={3} className="absolute -right-2.5 -top-2.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <div className="flex items-center justify-center border-y border-border bg-secondary/50 px-3 py-2 sm:border-x sm:border-y-0">
        <ArrowRight className="hidden h-4 w-4 text-primary sm:block" aria-hidden />
        <ArrowDown className="h-4 w-4 text-primary sm:hidden" aria-hidden />
      </div>

      {/* Output: cases opened from the file */}
      <div className="p-5">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Output · cases</p>
        <pre className="overflow-x-auto font-mono text-[11px] leading-[1.7] text-muted-foreground">
          <span className="block">{"{"}</span>
          <span className="relative block">
            <ReadingSweep start={beats.title} />
            <span className="relative">
              {"  "}
              <Ann n={1} />
              "file": <V>"daily.csv"</V>,
            </span>
          </span>
          <span className="block">
            {"  "}
            <Ann n={2} />
            "rows": [
          </span>
          {lines.map((l, i) => (
            <span key={`${l.key}-${l.tag}`} className="relative block">
              <ReadingSweep start={beats.rows[i]} />
              <span className="relative">
                {"    "}[<V>"{l.key}"</V>, <V>"{l.amount}"</V>, <V>"{l.tag}"</V>]
                {i < lines.length - 1 ? "," : ""}
              </span>
            </span>
          ))}
          <span className="block">{"  "}],</span>
          <span className="relative block">
            <ReadingSweep start={beats.note} />
            <span className="relative">
              {"  "}
              <Ann n={3} />
              "reopened": <V>false</V>
            </span>
          </span>
          <span className="block">{"}"}</span>
        </pre>
      </div>
    </div>

    <figcaption className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-3">
      <span className="flex gap-2"><Marker n={1} /> Source key on each import row</span>
      <span className="flex gap-2"><Marker n={2} /> Amount kept with that key</span>
      <span className="flex gap-2"><Marker n={3} /> A retry does not reopen the case</span>
    </figcaption>
    <p className="mt-2 font-mono text-[11px] text-muted-foreground/80">
      Illustrative sample data, not a live import.
    </p>
  </figure>
);

const V = ({ children }: { children: React.ReactNode }) => <span className="text-primary">{children}</span>;
const Ann = ({ n }: { n: number }) => (
  <span aria-hidden className="mr-1 inline-grid h-3.5 w-3.5 translate-y-[-1px] place-items-center rounded-full bg-primary align-middle text-[8px] text-primary-foreground">
    {n}
  </span>
);

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-24 md:pt-28">
    <div
      aria-hidden
      className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,black_20%,transparent_75%)]"
    />

    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
          {profile.availability && (
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              {profile.availability}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {profile.location}
          </span>
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-xl font-display text-[clamp(3rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-tight"
        >
          {profile.firstName} <span className="italic text-primary">{profile.lastName}</span>
          <span className="mt-3 block max-w-md font-sans text-[clamp(1.35rem,2.2vw,1.7rem)] font-semibold not-italic leading-snug tracking-normal text-foreground">
            {profile.title}
          </span>
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{profile.specialization}</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85">{profile.statement}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary active:scale-[0.98]"
          >
            Explore my work
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-input bg-card px-6 py-3 text-sm font-medium transition-colors duration-150 hover:border-foreground active:scale-[0.98]"
          >
            Contact {profile.firstName} {profile.lastName}
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <ImportToCases />
      </motion.div>
    </div>

    {/* Results band — each number names the role it came from */}
    <div className="mx-auto mt-12 max-w-6xl px-5 md:mt-14 md:px-8">
      <dl className="grid grid-cols-2 border-t border-border lg:grid-cols-4">
        {heroStats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col gap-2 border-b border-border py-6 pr-4 lg:border-b-0 ${
              i % 2 === 1 ? "pl-4 border-l lg:pl-6" : i > 0 ? "lg:border-l lg:pl-6" : ""
            }`}
          >
            <dt className="text-sm leading-snug text-muted-foreground">
              {s.label}
              <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-foreground/60">
                {s.source}
              </span>
            </dt>
            <dd className="order-first font-sans text-4xl font-semibold tabular-nums leading-none tracking-tight md:text-5xl">
              <CountUp value={s.value} delay={0.12 + i * 0.1} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
