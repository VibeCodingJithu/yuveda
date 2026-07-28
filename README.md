# Yuveda

A step-by-step tutorial platform. Drop in a JSON file, get a fully SEO-optimized
static page. A Yubhian Technologies product.

Built with [Astro](https://astro.build) (static site generation). No database, no
server — every page is plain HTML, which is fast, free to host, and exactly what
Google crawls best.

---

## Quick start

You need [Node.js](https://nodejs.org) 18.20.8 or newer.

```bash
npm install      # install dependencies (one time)
npm run dev      # start the local dev server at http://localhost:4321
```

Open the URL and you'll see the homepage plus the sample GitHub tutorial.

To build the production site:

```bash
npm run build    # outputs static files to ./dist
npm run preview  # preview the built site locally
```

---

## How content works (the important part)

Every tutorial is a single JSON file in `src/content/tutorials/`.

Add a new tutorial = add a new `.json` file. On the next build, Astro:

1. validates it against the schema in `src/content/config.ts`,
2. generates a static page at `/{category}/{slug}`,
3. auto-writes its `<title>`, meta description, Open Graph tags,
4. auto-generates `HowTo` + `FAQ` structured data (JSON-LD) — the schemas Google
   uses for step-by-step and FAQ rich results,
5. adds it to `sitemap-index.xml`.

You never touch HTML or SEO by hand. You fill in the JSON.

### The JSON shape

See `src/content/tutorials/create-first-github-repository.json` for a full example.
Required fields: `title`, `slug`, `category`, `description`, `updated`, and at least
one `steps` entry. Optional: `keywords`, `difficulty`, `coverImage`, `faqs`, and
per-step `image` / `code`.

Images go in `public/images/...` and are referenced by path, e.g.
`"/images/github/step1.png"`.

---

## Project structure

```
src/
  content/
    config.ts                 # the JSON schema — single source of truth
    tutorials/*.json          # your content (one file = one page)
  components/
    Seo.astro                 # auto meta tags + JSON-LD
    Sidebar.astro             # category navigation
  layouts/
    DocsLayout.astro          # the article page shell (sidebar + TOC + steps)
  pages/
    index.astro               # homepage
    [category]/[slug].astro    # generates every tutorial page
  styles/
    global.css                # Yuveda brand tokens + docs layout
public/
  logo.svg, favicon.svg       # brand assets
  robots.txt
astro.config.mjs              # set your site URL here
```

---

## Deploying for free (Cloudflare Pages)

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard: Workers & Pages → Create → Pages → connect your repo.
3. Build command: `npm run build` — Output directory: `dist`.
4. Deploy. Every future `git push` rebuilds and redeploys automatically.

### Connect the subdomain

Point `yuveda.yubhiantechnologies.in` at the Pages project (Cloudflare → Custom
domains). Then update **two files** to that URL so SEO tags are correct:

- `astro.config.mjs` → `site: 'https://yuveda.yubhiantechnologies.in'`
- `public/robots.txt` → the `Sitemap:` line

### Tell Google about it

1. Add the site in [Google Search Console](https://search.google.com/search-console).
2. Submit `https://yuveda.yubhiantechnologies.in/sitemap-index.xml`.
3. Validate a tutorial page with the
   [Rich Results Test](https://search.google.com/test/rich-results) — you should
   see HowTo and FAQ detected.

---

## Agent guardrails

This repo ships a `.claude/settings.json` with deny rules that block Claude Code
from running destructive Bash commands (force-push, `rm -rf`, `git reset --hard`,
disabling git hooks, etc.) and from reading `.env`/secret files. Keep it in place
and extend it if you introduce new secret file patterns.

For an extra layer of protection, consider installing FailproofAI's policy pack:

```bash
npm i -g failproofai
failproofai policies --install
```

---

## Working with Claude Code

Open this folder in VS Code and run Claude Code. Prompts that work well:

- "Add a new tutorial: 'How to import an ARFF file into Weka'. Create the JSON in
  src/content/tutorials/ following the existing schema, with 5 steps and 2 FAQs."
- "Add a category landing page at /[category] that lists every tutorial in that
  category."
- "Add a client-side search box using Pagefind."
- "Add breadcrumb JSON-LD (BreadcrumbList) to every tutorial page."
- "Add a dark-mode toggle that respects prefers-color-scheme."

Because content is just JSON, you can even ask Claude Code to draft whole tutorials
as new JSON files.
