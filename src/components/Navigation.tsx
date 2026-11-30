import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import { navItems, profile, links } from "@/content";
import { cn } from "@/lib/utils";

/** Tracks which section is under the upper-middle of the viewport. */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    // Clear the highlight while the hero is on screen.
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);
  return active;
};

const sectionIds = navItems.map((n) => n.id);

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200",
        scrolled || open
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.firstName} ${profile.lastName}, back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground font-mono text-[11px] font-medium text-background transition-colors duration-200 group-hover:bg-primary">
            {profile.initials}
          </span>
          <span className="hidden leading-tight lg:block">
            <span className="block text-sm font-semibold">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="block font-mono text-[11px] text-muted-foreground">{profile.specialization}</span>
          </span>
        </a>

        {/* Desktop: every section, with an active indicator */}
        <ul className="ml-auto hidden items-center md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative block px-3 py-2 text-sm transition-colors duration-150",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-200",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile: the three primary routes stay visible */}
        <div className="ml-auto flex items-center gap-1 md:hidden">
          <a href="#work" className="px-2.5 py-2 text-sm text-muted-foreground hover:text-foreground">
            Projects
          </a>
          <a href="#contact" className="px-2.5 py-2 text-sm text-muted-foreground hover:text-foreground">
            Contact
          </a>
        </div>

        <Link
          to={links.resume}
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary md:ml-2"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden />
          Résumé
        </Link>

        <button
          className="-mr-2 rounded-md p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close section menu" : "Open section menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Reading progress: tied to scroll position, not an animation */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
      />

      {open && (
        <ul id="mobile-menu" className="border-t border-border px-5 pb-4 md:hidden">
          {navItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "location" : undefined}
                className="flex items-center gap-3 border-b border-border py-3.5"
              >
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navigation;
