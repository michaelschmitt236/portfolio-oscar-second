import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { links, profile } from "@/content";
import { Reveal, SectionHeading } from "./Section";

const rowClass =
  "group flex items-center gap-4 border-b border-border py-5 transition-colors duration-150 hover:bg-secondary/60 md:px-3";

const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1.5 text-xs font-medium transition-colors duration-150 hover:border-foreground active:scale-[0.97]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-20 md:py-28">
    <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          id="contact-title"
          index="04"
          label="Contact"
          title={
            <>
              ASP.NET Core APIs, from database design through{" "}
              <span className="font-semibold text-primary">Kubernetes and on-call.</span>
            </>
          }
          className="mb-0 md:mb-0"
        />
      <Reveal>
        {profile.email && (
          <p className="mb-5 text-lg text-muted-foreground">Email is the fastest way to reach me.</p>
        )}

        <ul className="border-t border-border">
          {profile.email && (
            <li className={rowClass}>
              <Mail className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 text-lg font-medium underline-offset-4 [overflow-wrap:anywhere] hover:text-primary hover:underline">
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </li>
          )}
          {profile.phone && profile.phoneHref && (
            <li>
              <a href={profile.phoneHref} className={rowClass}>
                <Phone className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 text-lg">{profile.phone}</span>
                <span className="sr-only">Call</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors duration-150 group-hover:text-foreground" aria-hidden />
              </a>
            </li>
          )}
          {links.linkedin && (
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <Linkedin className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 text-lg">LinkedIn profile</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" aria-hidden />
              </a>
            </li>
          )}
          {links.github && (
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <Github className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                <span className="flex-1 text-lg">GitHub profile</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" aria-hidden />
              </a>
            </li>
          )}
          <li>
            <Link to={links.resume} className={rowClass}>
              <FileText className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              <span className="flex-1 text-lg">Read the résumé</span>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors duration-150 group-hover:text-foreground" aria-hidden />
            </Link>
          </li>
          <li className="flex items-center gap-4 py-5 text-muted-foreground md:px-3">
            <MapPin className="h-5 w-5 shrink-0" aria-hidden />
            <span className="text-lg">{profile.location}</span>
          </li>
        </ul>

        {profile.email && (
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-foreground active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" aria-hidden /> Email me
          </a>
        )}
      </Reveal>
    </div>
  </section>
);

export default Contact;
