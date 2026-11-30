# Wei Qing O. – Portfolio

Personal portfolio for Wei Qing O., .NET Backend & DevOps Engineer.
Vite, React, TypeScript, Tailwind, Radix primitives and Framer Motion.

```sh
npm install
npm run dev     # http://localhost:8080
npm run build   # production build in dist/
```

## Editing content

All copy lives in [`src/content.ts`](src/content.ts): profile, featured and other projects,
the case study, pipeline-explorer stages, principles, experience, skills and links.
Components only handle layout.

Some optional fields render only when filled in: `contribution` and `outcome` on each
project, `caseStudy.evaluationMethod`, and `links.github` / `links.linkedin`.
Leave a field `undefined` and the site simply omits it.

## Routes

- `/` – the portfolio. Sections support direct links (`/#work`, `/#case-study`, …).
- `/resume` – printable résumé generated from the same content.

`/resume` is a client-side route. When deploying to a static host, configure an SPA
fallback so unknown paths serve `index.html`. For example, Netlify `_redirects`:
`/* /index.html 200`. Vercel, Cloudflare Pages and `vite preview` handle this automatically.
