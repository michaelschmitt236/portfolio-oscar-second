import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ArrowUpRight, ChevronDown, GraduationCap } from "lucide-react";
import { education, experiences, links, professionalDevelopment } from "@/content";
import { Chip, Reveal, SectionHeading } from "./Section";

const Experience = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // The timeline draws itself as the reader moves down the roles.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });

  return (
  <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="experience-title"
          index="03"
          label="Experience"
          title={
            <>
              Eight years, <span className="font-semibold text-primary">four roles.</span>
            </>
          }
          className="mb-0 md:mb-0"
        />
        <Link
          to={links.resume}
          className="group inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
        >
          Read the full résumé
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>

      <div ref={listRef} className="relative mt-12 md:mt-16">
        <div aria-hidden className="absolute bottom-0 left-0 top-0 hidden w-px bg-border md:block" />
        <motion.div
          aria-hidden
          style={reduce ? undefined : { scaleY: scrollYProgress }}
          className="absolute bottom-0 left-0 top-0 hidden w-px origin-top bg-primary md:block"
        />
      <AccordionPrimitive.Root type="multiple" className="border-b border-border md:pl-10">
        {experiences.map((exp) => (
          <AccordionPrimitive.Item key={exp.company} value={exp.company}>
            <Reveal as="article" className="relative grid gap-5 border-t border-border py-9 md:grid-cols-[10rem_1fr] md:gap-10">
              <span aria-hidden className="absolute -left-10 top-11 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:block" />
              <div>
                <p className="font-sans text-3xl font-semibold tabular-nums leading-none tracking-tight text-foreground/90" aria-hidden>
                  {exp.start}
                </p>
                <p className="mt-3 font-mono text-xs text-muted-foreground">{exp.period}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{exp.location}</p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight md:text-[1.7rem]">
                  {exp.role}
                  <span className="text-muted-foreground"> · </span>
                  <span className="text-primary">{exp.company}</span>
                </h3>
                <p className="mt-2 text-lg text-foreground/80">{exp.oneLine}</p>

                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Key results">
                  {exp.metrics.map((m) => (
                    <li key={m} className="flex items-center gap-2 text-sm font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                      {m}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {exp.tech.map((t) => (
                    <li key={t}>
                      <Chip>{t}</Chip>
                    </li>
                  ))}
                </ul>

                <AccordionPrimitive.Header asChild>
                  <div>
                  <AccordionPrimitive.Trigger className="group mt-6 inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm transition-colors duration-150 hover:border-foreground data-[state=open]:border-foreground">
                    <span className="group-data-[state=open]:hidden">All {exp.highlights.length} highlights</span>
                    <span className="hidden group-data-[state=open]:inline">Hide highlights</span>
                    <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden />
                  </AccordionPrimitive.Trigger>
                  </div>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <ul className="space-y-3 pt-6">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="relative max-w-3xl pl-6 leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-3 before:bg-foreground/40"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </AccordionPrimitive.Content>
              </div>
            </Reveal>
          </AccordionPrimitive.Item>
        ))}

        {education.map((item) => (
          <Reveal key={item.degree} as="article" className="relative grid gap-5 border-t border-border py-9 md:grid-cols-[10rem_1fr] md:gap-10">
            <span aria-hidden className="absolute -left-10 top-11 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:block" />
            <p className="font-sans text-3xl font-semibold tabular-nums leading-none tracking-tight text-foreground/90" aria-hidden>
              {item.year}
            </p>
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground" aria-hidden>
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{item.degree}</h3>
                <p className="mt-1 text-primary">{item.school}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.location ? `${item.location} · ` : ""}
                  {item.period}
                </p>
                {item.note && <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>}
              </div>
            </div>
          </Reveal>
        ))}
      </AccordionPrimitive.Root>
      </div>

      {professionalDevelopment.length > 0 && (
        <div className="mt-10 border-t border-border pt-8">
          <h3 className="font-sans text-lg font-semibold tracking-tight">Professional development</h3>
          <ul className="mt-4 space-y-3">
            {professionalDevelopment.map((item) => (
              <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-lg font-semibold tracking-tight">
                  {item.name}
                  <span className="font-normal text-primary"> · {item.provider}</span>
                </p>
                <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
  );
};

export default Experience;
