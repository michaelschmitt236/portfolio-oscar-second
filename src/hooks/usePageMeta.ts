import { useEffect } from "react";

const setMeta = (selector: string, content: string) => {
  const el = document.querySelector(selector);
  const previous = el?.getAttribute("content") ?? "";
  el?.setAttribute("content", content);
  return previous;
};

/** Aligns the document title and descriptions with the page the visitor is on. */
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const previousDescription = setMeta('meta[name="description"]', description);
    const previousOgTitle = setMeta('meta[property="og:title"]', title);
    const previousOgDescription = setMeta('meta[property="og:description"]', description);
    return () => {
      document.title = previousTitle;
      setMeta('meta[name="description"]', previousDescription);
      setMeta('meta[property="og:title"]', previousOgTitle);
      setMeta('meta[property="og:description"]', previousOgDescription);
    };
  }, [title, description]);
};
