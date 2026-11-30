import { useEffect } from "react";
import { links, profile } from "@/content";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  /** 404 and other soft errors should not be indexed. */
  index?: boolean;
};

const upsertMeta = (attribute: "name" | "property", key: string, content: string) => {
  const selector = `meta[${attribute}="${key}"]`;
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

/**
 * Keeps the document head aligned with the page after client-side navigation.
 * Google renders JavaScript, but each route still needs its own title, snippet and canonical URL.
 */
const Seo = ({ title, description, path, index = true }: SeoProps) => {
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "robots", index ? "index, follow" : "noindex, follow");

    const canonical = `${window.location.origin}${path}`;
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
    upsertMeta("property", "og:url", canonical);

    const scriptId = "seo-jsonld";
    const existing = document.getElementById(scriptId);
    if (!index) {
      existing?.remove();
      return;
    }

    const data = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        name: `${profile.firstName} ${profile.lastName}`,
        jobTitle: profile.title,
        description: profile.summary,
        url: canonical,
        email: profile.email,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location,
          addressCountry: "SG",
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Multimedia University" },
        knowsAbout: ["C#", "ASP.NET Core", "Microsoft SQL Server", "Kubernetes", "Docker"],
        sameAs: [links.linkedin, links.github],
      },
    };
    const script = existing ?? document.createElement("script");
    script.id = scriptId;
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(data);
    if (!existing) document.head.appendChild(script);
  }, [title, description, path, index]);

  return null;
};

export default Seo;
