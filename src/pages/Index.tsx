import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { pageMeta } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import CaseStudy from "@/components/CaseStudy";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * Honour direct links like /#case-study when the page first mounts (including
 * arriving from /resume). Later in-page anchor clicks are left to the browser.
 */
const useScrollToHashOnMount = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    el?.scrollIntoView({ block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

const Index = () => {
  usePageMeta(pageMeta.home.title, pageMeta.home.description);
  useScrollToHashOnMount();

  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        <Hero />
        <Work />
        <CaseStudy />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Index;
