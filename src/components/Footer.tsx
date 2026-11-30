import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { links, profile } from "@/content";

const Footer = () => (
  <footer className="no-print border-t border-border text-muted-foreground">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-8">
      <p>
        © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · {profile.title}
      </p>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="#work" className="transition-colors duration-150 hover:text-foreground">Projects</a>
        <Link to={links.resume} className="transition-colors duration-150 hover:text-foreground">Résumé</Link>
        {profile.email && (
          <a href={`mailto:${profile.email}`} className="transition-colors duration-150 hover:text-foreground">Email {profile.firstName} {profile.lastName}</a>
        )}
        {links.linkedin && (
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-foreground">LinkedIn profile</a>
        )}
        {links.github && (
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-foreground">GitHub profile</a>
        )}
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground">
          Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
        </a>
      </nav>
    </div>
  </footer>
);

export default Footer;
