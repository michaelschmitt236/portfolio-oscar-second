import { Link } from "react-router-dom";
import { pageMeta, profile } from "@/content";
import { usePageMeta } from "@/hooks/usePageMeta";

const NotFound = () => {
  usePageMeta(pageMeta.notFound.title, pageMeta.notFound.description);

  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="max-w-lg text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">404</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-5xl">Page not found</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          This address is not part of {profile.firstName} {profile.lastName}’s portfolio.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary"
        >
          Back to {profile.firstName} {profile.lastName}’s portfolio
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
