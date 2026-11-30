import { useEffect, useState } from "react";

/**
 * Returns the id of the step element currently crossing the middle band of the
 * viewport. Drives scroll-told sections without taking over scrolling.
 */
export const useActiveStep = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

/** Scrolls a step into the reading band, respecting reduced-motion preferences. */
export const scrollToStep = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
};
