/**
 * All portfolio copy lives here so components only handle layout.
 *
 * Accuracy rule: every claim below comes from the résumé or from the public
 * product sites. Anything not supplied is left `undefined` and rendered as a
 * dev-only "missing" note (see components/Missing.tsx) — never invented.
 */
import BtcPayImg from "@/assets/projects/btcpay.webp";
import BytebaseImg from "@/assets/projects/bytebase.webp";
import KargoImg from "@/assets/projects/kargo.webp";
import OneDevImg from "@/assets/projects/onedev.webp";
import MicrocksImg from "@/assets/projects/microcks.webp";
import HealthchecksImg from "@/assets/projects/healthchecks.webp";

export const profile = {
  firstName: "Wei Qing",
  lastName: "O.",
  initials: "WO",
  title: ".NET Backend & DevOps Engineer",
  specialization: "ASP.NET Core · Kubernetes",
  statement:
    "Senior software engineer with 8+ years in commercial software, including 5+ years building and supporting C# banking services. I own ASP.NET Core APIs from database design through Kubernetes rollout and on-call support. I cut peak-hour response time for a reconciliation queue from 1.8 seconds to 620 milliseconds at the 95th percentile.",
  summary:
    "Senior software engineer with 8+ years in commercial software, including 5+ years building and supporting C# banking services. Owns ASP.NET Core APIs from database design through Kubernetes rollout and on-call support. Cut peak-hour response time for a reconciliation queue from 1.8 seconds to 620 milliseconds at the 95th percentile.",
  location: "Singapore",
  email: "weiqing@gmail.com",
  phone: "342-129-1230",
  phoneHref: "tel:342-129-1230",
  /** Not on the résumé. */
  availability: undefined as string | undefined,
};

/** External profiles. `undefined` = not supplied yet (flagged in dev). */
export const links = {
  resume: "/resume",
  github: "https://github.com/weiqing",
  linkedin: "https://www.linkedin.com/in/wei-qing-o-739092b8/",
};

export const heroStats = [
  { value: "620ms", label: "Peak-hour p95 queue response, down from 1.8s", source: "Crédit Agricole CIB" },
  { value: "8+", label: "Years in commercial software", source: "5+ years of C# banking services" },
  { value: "2016", label: "ICORAS Best Paper Award for a voice activity detector", source: "Multimedia University" },
  { value: "2017", label: "ICISPC Recommended Paper Award", source: "Multimedia University" },
];

export type Annotation = { x: number; y: number; note: string };

export type Project = {
  title: string;
  category: string;
  link: string;
  image: string;
  /** The problem the product solves, in one line. */
  problem: string;
  /** What the product does, in one sentence. */
  summary?: string;
  /** Your personal contribution (renders when supplied). */
  contribution?: string;
  /** A result you can share (renders when supplied). */
  outcome?: string;
  /** Numbered notes pinned on the screenshot (percent coordinates). */
  annotations?: Annotation[];
};

export const featuredProjects: Project[] = [
  {
    title: "BTCPay Server",
    category: "Invoices · REST API",
    link: "https://btcpayserver.org/",
    image: BtcPayImg,
    problem: "Fulfillment should wait until a signed webhook confirms the invoice was paid.",
    summary:
      "Merchants issue invoices, track payments, and connect checkout to their own applications. The Greenfield REST API can create an invoice, and a signed webhook can confirm payment before fulfillment.",
    annotations: [
      { x: 56, y: 17, note: "An invoice awaiting payment." },
      { x: 80, y: 36, note: "Invoices tracked on the server." },
    ],
  },
  {
    title: "Bytebase",
    category: "SQL Server · Migrations",
    link: "https://www.bytebase.com/databases/sql-server/schema-migration/",
    image: BytebaseImg,
    problem: "The same migration has to move through development, staging, and production, and stop when a stage fails.",
    summary:
      "Engineers submit a migration, review the SQL, approve its rollout, and see which version ran in each environment. A failed stage stops the migration from advancing.",
    annotations: [
      { x: 16, y: 38, note: "The SQL is reviewed before it runs." },
      { x: 58, y: 66, note: "The applied version is recorded for each environment." },
    ],
  },
  {
    title: "Kargo",
    category: "Promotion · Rollback",
    link: "https://akuity.io/platform/promote",
    image: KargoImg,
    problem: "A release needs a record of which version reached staging, and which known-good version production should recover to.",
    summary:
      "Kargo promotes versioned artifacts, such as a container image and Helm chart, together through deployment stages. Kargo Enterprise can return a stage to its last verified version when a check fails.",
    annotations: [
      { x: 73, y: 54, note: "A version moving into the next stage." },
      { x: 90, y: 50, note: "Artifacts promoted together." },
    ],
  },
  {
    title: "OneDev",
    category: "CI · Job debugging",
    link: "https://onedev.io/",
    image: OneDevImg,
    problem: "A pipeline failure in the build environment can be hard to reproduce on a local machine.",
    summary:
      "Teams configure CI jobs visually, run them in containers or on Kubernetes, and inspect a paused job through a web terminal. The interface also displays coverage and code problems.",
    annotations: [{ x: 74, y: 38, note: "A paused build job in the web terminal." }],
  },
  {
    title: "Microcks",
    category: "REST · Contract testing",
    link: "https://microcks.io/",
    image: MicrocksImg,
    problem: "An API change needs a mock for its consumers and a check that the running service still matches the specification.",
    summary:
      "Teams turn an OpenAPI specification into a mock service and test a running API against that specification. The checks can run in CI.",
  },
  {
    title: "Healthchecks.io",
    category: "Workers · Heartbeats",
    link: "https://healthchecks.io/",
    image: HealthchecksImg,
    problem: "A web API can stay reachable after a scheduled worker has stopped processing.",
    summary:
      "A scheduled job sends a heartbeat to a unique URL. The dashboard shows its last check-in and event history, and alerts the operator when an expected run is late or missing.",
    annotations: [
      { x: 56, y: 58, note: "A job checking in on its ping URL." },
      { x: 83, y: 52, note: "An alert when that check-in is late." },
    ],
  },
];

export const moreProjects: Project[] = [];

/* ------------------------------------------------------------------ */
/* Case study — built only from the Crédit Agricole CIB résumé entry.  */
/* ------------------------------------------------------------------ */

export type DiagramNode =
  | "files"
  | "worker"
  | "api"
  | "queue"
  | "cases"
  | "index"
  | "migrate"
  | "ops";

export type CaseStep = {
  id: string;
  label: string;
  /** Diagram nodes highlighted while this step is being read. */
  focus: DiagramNode[];
  body?: string;
  list?: string[];
  decisions?: { title: string; tradeoff: string }[];
  stats?: { value: string; label: string }[];
  headline?: string;
};

export const caseStudy = {
  eyebrow: "Case study · Crédit Agricole CIB · 2021 – Present",
  title: "Closing unmatched transactions in a reconciliation queue",
  /** Phrase inside `title` drawn in the accent italic. */
  titleAccent: "reconciliation queue",
  lede: "An ASP.NET Core REST API for an Angular work queue, with a C# background service that imports daily files. Peak-hour p95 response time fell from 1.8 seconds to 620 milliseconds.",
  stack: ["C#", "ASP.NET Core", "SQL Server", "Angular", "Docker", "Kubernetes", "xUnit", "CI/CD"],
  steps: [
    {
      id: "problem",
      label: "Problem",
      focus: ["files", "queue"],
      body: "Reconciliation analysts investigated and closed unmatched transactions in an Angular work queue. A slow lookup of that queue was scanning closed cases, and peak-hour p95 response time was 1.8 seconds.",
    },
    {
      id: "constraints",
      label: "Constraints",
      focus: ["worker", "cases", "migrate"],
      list: [
        "A retried import had to not reopen a case.",
        "The queue lookup was scanning closed cases.",
        "Old and new API versions had to run together across a schema change.",
      ],
    },
    {
      id: "decisions",
      label: "Key decisions",
      focus: ["worker", "api", "cases", "index", "migrate", "ops"],
      decisions: [
        {
          title: "Unique source-record key on the import",
          tradeoff:
            "A C# background service imported daily files. A unique source-record key kept retried imports from reopening cases.",
        },
        {
          title: "Filtered index on the closed-case scan",
          tradeoff:
            "SQL Server tables held cases and their audit history. Across two comparable month-end weeks, peak-hour p95 response time fell from 1.8 seconds to 620 milliseconds.",
        },
        {
          title: "Schema migration in two releases",
          tradeoff:
            "The new status column was added first, backfilled in batches, and row counts were checked before readers switched, so old and new API versions could run together.",
        },
        {
          title: "Separate images, probes, and limits",
          tradeoff:
            "The API and worker shipped as separate Docker images. Kubernetes readiness and liveness probes were configured, and CPU and memory requests and limits were set from load tests covering the month-end import peak.",
        },
      ],
    },
    {
      id: "evaluation",
      label: "Evaluation",
      focus: ["index", "queue", "api"],
      body: "The before-and-after comparison used two comparable month-end weeks. The CI/CD pipeline ran xUnit integration tests against SQL Server, built each image once, and promoted the tested digest after staging smoke tests.",
      stats: [
        { value: "1.8s", label: "peak-hour p95 before the filtered index" },
        { value: "620ms", label: "peak-hour p95 after the filtered index" },
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      focus: ["worker", "ops"],
      headline: "620ms",
      body: "Peak-hour p95 response time for the reconciliation queue, down from 1.8 seconds. A later stalled import was restored by rolling back the worker deployment. Pod termination events, memory metrics, and logs pointed to a new parser loading entire files into memory. It was replaced with a streaming reader, and the failing file size was added to the regression suite.",
    },
    {
      id: "lessons",
      label: "Lessons",
      focus: ["files", "worker", "api", "queue", "cases", "index", "migrate", "ops"],
      list: [
        "A unique source-record key kept retried imports from reopening cases.",
        "A filtered index on the closed-case scan cut peak-hour p95 from 1.8 seconds to 620 milliseconds across two comparable month-end weeks.",
        "Adding the status column, backfilling in batches, and checking row counts let old and new API versions run together.",
        "Readiness and liveness probes, plus CPU and memory limits from month-end load tests, bounded the import peak. A parser that loaded entire files into memory was replaced with a streaming reader after a rollback.",
      ],
    },
  ] as CaseStep[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiences = [
  {
    company: "Crédit Agricole CIB",
    role: "Software Engineer",
    location: "Singapore",
    period: "Mar 2021 – Present",
    start: "2021",
    oneLine: "An ASP.NET Core REST API and a C# import worker for an Angular reconciliation queue, packaged for Kubernetes.",
    metrics: ["1.8s to 620ms peak-hour p95"],
    tech: ["C#", "ASP.NET Core", "SQL Server", "Angular", "Docker", "Kubernetes", "xUnit"],
    highlights: [
      "Built an ASP.NET Core REST API for an Angular work queue where reconciliation analysts investigated and closed unmatched transactions. A C# background service imported daily files. A unique source-record key kept retried imports from reopening cases.",
      "Designed the SQL Server tables for cases and their audit history. Traced a slow queue lookup to a scan of closed cases and added a filtered index. Across two comparable month-end weeks, peak-hour p95 response time fell from 1.8 seconds to 620 milliseconds.",
      "Split a schema migration across two releases so old and new API versions could run together. Added the new status column first, backfilled it in batches and checked row counts before switching readers.",
      "Packaged the API and worker as separate Docker images. Configured Kubernetes readiness and liveness probes, then set CPU and memory requests and limits from load tests covering the month-end import peak.",
      "Maintained the CI/CD pipeline from Git commit to production. It ran xUnit integration tests against SQL Server, built each image once and promoted the tested digest after staging smoke tests. Coordinated deployment order and rollback checks with the database engineer.",
      "Restored a stalled import by rolling back the worker deployment. Pod termination events, memory metrics and logs pointed to a new parser loading entire files into memory. Replaced it with a streaming reader and added the failing file size to the regression suite.",
    ],
  },
  {
    company: "ST Engineering Electronics",
    role: "Software Engineer",
    location: "Singapore",
    period: "Sep 2019 – Mar 2021",
    start: "2019",
    oneLine: "C# services on .NET Framework that collect equipment status and keep event totals correct across reconnects.",
    metrics: ["Reconnects no longer double-count buffered messages"],
    tech: ["C#", ".NET Framework"],
    highlights: [
      "Built C# services on .NET Framework to collect equipment status for a monitoring application. Normalized vendor messages into a common event format so operators could follow a fault across devices.",
      "Fixed a reconnect bug that counted buffered messages twice. Stored the source sequence number with each event and replayed captured disconnects in integration tests to verify the totals.",
      "Worked with systems engineers on field releases. Reproduced reported faults against recorded input and documented the configuration and expected output for site acceptance tests.",
    ],
  },
  {
    company: "Vital Vision Technology",
    role: "Software Application Engineer",
    location: "Singapore",
    period: "Oct 2018 – Sep 2019",
    start: "2018",
    oneLine: "C# machine-vision applications for industrial inspection, from camera SDKs through feasibility trials on customer parts.",
    metrics: ["Missed defects and false rejects reported separately"],
    tech: ["C#", "Euresys", "Adaptive Vision"],
    highlights: [
      "Developed and supported C# machine-vision applications for industrial inspection. Integrated camera SDKs and drivers and tuned image-processing steps in Euresys and Adaptive Vision software.",
      "Ran feasibility trials on customer parts under different lighting and line speeds. Reported missed defects and false rejects separately so customers could choose an inspection threshold before installation.",
    ],
  },
  {
    company: "Multimedia University",
    role: "Research Scholar",
    location: "Melaka, Malaysia",
    period: "Sep 2015 – Sep 2017",
    start: "2015",
    oneLine: "A voice activity detector for noisy environments, prototyped in MATLAB and implemented in C++ on an ARM Cortex-M7.",
    metrics: ["ICORAS 2016 Best Paper", "ICISPC 2017 Recommended Paper"],
    tech: ["MATLAB", "C++", "ARM Cortex-M7"],
    highlights: [
      "Developed a voice activity detector for noisy environments during master’s research supported by a CREST R&D grant in collaboration with Motorola Solutions. Prototyped the algorithm in MATLAB and implemented it in C++ on an ARM Cortex-M7 processor.",
      "Evaluated detection errors on recorded speech and noise. Co-authored a paper in Entropy. The research also received the ICORAS 2016 Best Paper Award and the ICISPC 2017 Recommended Paper Award.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Engineering Science",
    school: "Multimedia University",
    location: undefined as string | undefined,
    /** Year shown as the timeline marker. */
    year: "2017",
    period: "2017",
    note: "Research focus in digital signal processing and speech processing.",
  },
  {
    degree: "Bachelor of Engineering (Hons) Electronics Majoring in Telecommunications",
    school: "Multimedia University",
    location: undefined as string | undefined,
    year: "2015",
    period: "2015",
    note: "First Class Honours.",
  },
];

export const professionalDevelopment: { name: string; provider: string; period: string }[] = [];

export const skillCategories = [
  {
    category: "Backend development",
    skills: ["C#", "ASP.NET Core", "REST API design", ".NET hosted services", ".NET Framework"],
  },
  {
    category: "Databases",
    skills: ["Microsoft SQL Server", "PostgreSQL", "Relational schema design", "Execution plans", "Indexes", "Migrations"],
  },
  {
    category: "Containers and operations",
    skills: ["Docker", "Kubernetes", "Health checks", "Resource limits", "Logs and metrics"],
  },
  {
    category: "Testing and delivery",
    skills: ["xUnit", "Integration testing", "Git", "CI/CD"],
  },
  {
    category: "Additional technologies",
    skills: ["Angular", "C", "C++", "MATLAB", "Python", "TypeScript"],
  },
];

/** Titles and descriptions are unique per URL. Home copy matches index.html. */
export const pageMeta = {
  home: {
    title: "Wei Qing O.: .NET Backend and DevOps Engineer",
    description:
      "Wei Qing O., .NET backend and DevOps engineer in Singapore. ASP.NET Core APIs, SQL Server, and Kubernetes for C# banking services.",
  },
  resume: {
    title: "Wei Qing O.: Résumé",
    description:
      "Résumé of Wei Qing O., .NET backend and DevOps engineer in Singapore. C# banking services, SQL Server, Docker, and Kubernetes.",
  },
  notFound: {
    title: "Page not found: Wei Qing O.",
    description: "This address is not a page on Wei Qing O.’s portfolio of .NET backend and DevOps work.",
  },
};

export const navItems = [
  { label: "Projects", id: "work" },
  { label: "Case study", id: "case-study" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
