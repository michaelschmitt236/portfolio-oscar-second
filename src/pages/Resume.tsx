import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Printer } from "lucide-react";
import { education, experiences, links, pageMeta, professionalDevelopment, profile, skillCategories } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";

/** Printable résumé generated from the same content as the portfolio, so the two never drift apart. */
const resumeHeading = "border-b border-border pb-1 font-sans text-lg font-semibold tracking-tight text-foreground";

const Resume = () => {
  usePageMeta(pageMeta.resume.title, pageMeta.resume.description);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen py-6 print:bg-white print:py-0 md:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-[52rem] items-center justify-between gap-4 px-5">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to {profile.firstName} {profile.lastName}’s portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary active:scale-[0.98]"
        >
          <Printer className="h-4 w-4" aria-hidden /> Print / Save as PDF
        </button>
      </div>

      <main className="mx-auto max-w-[52rem] px-6 py-10 print:max-w-none print:px-0 print:py-0 md:px-14 md:py-14">
        <header className="border-b border-border pb-6">
          <h1 className="font-display text-4xl font-medium tracking-tight md:text-5xl">
            {profile.firstName} {profile.lastName}
            <span className="mt-2 block font-sans text-lg font-semibold not-italic tracking-normal text-foreground">
              {profile.title}
            </span>
          </h1>
          <div className="mt-4 space-y-1 text-sm text-muted-foreground">
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="hover:text-foreground">{profile.email}</a>
              )}
              {profile.phone && profile.phoneHref && (
                <a href={profile.phoneHref} className="hover:text-foreground">{profile.phone}</a>
              )}
            </p>
            {links.linkedin && (
              <p>
                <a href={links.linkedin} className="hover:text-foreground">
                  {links.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </p>
            )}
            {links.github && (
              <p>
                <a href={links.github} className="hover:text-foreground">
                  {links.github.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </p>
            )}
            <p>{profile.location}</p>
          </div>
        </header>

        <section aria-labelledby="r-summary" className="mt-7">
          <h2 id="r-summary" className={resumeHeading}>Summary</h2>
          <p className="mt-2 leading-relaxed">{profile.summary}</p>
        </section>

        <section aria-labelledby="r-exp" className="mt-8">
          <h2 id="r-exp" className={resumeHeading}>Experience</h2>
          <div className="mt-3 space-y-7">
            {experiences.map((exp) => (
              <article key={exp.company} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-semibold">
                    {exp.role} · <span className="text-primary">{exp.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">{exp.period}</p>
                </div>
                <p className="font-mono text-xs text-muted-foreground">{exp.location}</p>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed marker:text-muted-foreground">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="r-skills" className="mt-8 break-inside-avoid">
          <h2 id="r-skills" className={resumeHeading}>Skills</h2>
          <dl className="mt-3 space-y-1.5 text-[15px]">
            {skillCategories.map((c) => (
              <div key={c.category} className="grid gap-x-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-semibold">{c.category}</dt>
                <dd className="text-muted-foreground">{c.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="r-edu" className="mt-8 break-inside-avoid">
          <h2 id="r-edu" className={resumeHeading}>Education</h2>
          <div className="mt-2 space-y-3">
            {education.map((item) => (
              <div key={item.degree}>
                <p>
                  <span className="font-semibold">{item.degree}</span> · {item.school}
                  {item.location ? `, ${item.location}` : ""} · {item.period}
                </p>
                {item.note && <p className="mt-1 text-muted-foreground">{item.note}</p>}
              </div>
            ))}
          </div>
        </section>

        {professionalDevelopment.length > 0 && (
          <section aria-labelledby="r-pd" className="mt-8 break-inside-avoid">
            <h2 id="r-pd" className={resumeHeading}>Professional development</h2>
            <ul className="mt-2 space-y-1">
              {professionalDevelopment.map((item) => (
                <li key={item.name}>
                  <span className="font-semibold">{item.name}</span> · {item.provider} · {item.period}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
};

export default Resume;
