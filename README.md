# CAI Global — Website

Static website for **CAI | Canada–Asia Council for AI & Digital Innovation**.

Live site: `https://caiglobal.ai`

## Structure

```
.
├── index.html              # Home
├── team.html               # Team
├── content/index.html      # Content (News · Research · Books)
├── studio.html             # AI Venture Studio
├── studio/for-founders/    # Studio audience pages
├── studio/for-companies/
├── studio/for-partners/
├── portfolio.html          # Studio pipeline + advisory
├── ecosystem/index.html    # Hubs + trusted ecosystem
├── ecosystem/network/      # Full partner network
├── ecosystem/corridor/     # Hong Kong–Shenzhen case study
├── ecosystem/suzhou/       # Suzhou AI × Life Science case study
├── future-leaders/         # Future Leaders Initiative
├── connect.html            # Contact
├── meeting.html            # Meeting hub (/meeting); Zoom link from netlify/functions/meeting-config.mjs
├── terms.html · privacy.html
├── 404.html                # Not-found page (served automatically by Netlify)
├── robots.txt · sitemap.xml
├── news.html · news/       # Redirect → /content/
├── corridor.html · corridor/  # Redirect → /ecosystem/corridor/
├── partials/               # Footer + research banner (source for sync-chrome)
├── scripts/sync-chrome.mjs # Propagate partials to all HTML pages
├── package.json            # npm run sync-chrome
├── css/style.css           # Shared stylesheet
├── js/main.js              # Mobile nav, scroll reveal, team modal, scroll-spy
├── img/
│   ├── logo.png · logo-dark.png
│   ├── cai-favicon-dark.png
│   ├── books/ · content/ · ecosystem/ · team/
├── research/               # White paper PDFs
├── netlify/functions/      # meeting-config: serves NEXT_PUBLIC_CAI_ZOOM_MEETING_URL to /meeting
├── netlify.toml            # Netlify 301 redirects (no build settings)
├── CNAME                   # GitHub Pages leftover — unused on Netlify, kept as fallback
└── .nojekyll               # GitHub Pages leftover — unused on Netlify, kept as fallback
```

## Navigation

| Label     | Source file / link | Live URL |
|-----------|--------------------|----------|
| Team      | `/team.html`       | `/team` |
| Content   | `/content/`        | `/content/` |
| Studio    | `/studio.html`     | `/studio` |
| Portfolio | `/portfolio.html`  | `/portfolio` |
| Ecosystem | `/ecosystem/`      | `/ecosystem/` |
| Connect   | `/connect.html`    | `/connect` |

Footer adds Studio subpages, Future Leaders, Terms, Privacy, and social links.

## Content page (`/content/`)

Three sections with sticky sub-navigation:

- **News** — CAI Nexus roundtables + Luma archive link
- **Research** — CAI × HFTC AI Governance White Paper, with PDF downloads
- **Books** — Translation and contribution publications

## Site-wide features

- **White paper banner** — Inline HTML on content pages (EN/CN PDF + link to `/content/#research`)
- **Logo & favicon** — PNG assets in `img/`; paths are root-relative (`/img/...`)
- **Redirects** — `/news`, `/news.html` → Content; `/corridor`, `/corridor.html` → `/ecosystem/corridor/`
- **Legacy** — `/studio/for-investors/` redirects to `/studio/for-partners/`
- On Netlify these are real 301s from `netlify.toml`; the HTML redirect stubs remain as a fallback for other hosts.

## Hosting and deployment (Netlify)

The live site is served by **Netlify** (verified Dec 2026: DNS for `caiglobal.ai` points to Netlify, responses carry `Server: Netlify`). It is **not** served by GitHub Pages, even though `CNAME` and `.nojekyll` are still in the repo.

- **Source:** this repository, branch `main`, published from the repository root. There is no build step.
- **Deploy:** the live site matches the latest commit on `main`, which suggests Netlify auto-deploys on push. Confirm in the Netlify dashboard (Site configuration → Build & deploy) before relying on it.
- **Configuration:** `netlify.toml` holds only redirect rules. Publish directory and build settings stay in the Netlify UI.
- **Domain:** `caiglobal.ai` is the primary domain; `http://` and `www.` 301 to `https://caiglobal.ai/`. Domain and HTTPS are managed in Netlify (Domain management), not by `CNAME`.

### URL policy

Netlify's Pretty URLs option rewrites internal links at deploy time, so `/team.html` is served and linked as `/team`. Canonical URLs follow that:

- Root pages use clean URLs: `/team`, `/studio`, `/portfolio`, `/connect`, `/terms`, `/privacy`.
- Folder pages keep the trailing slash: `/content/`, `/ecosystem/`, `/studio/for-founders/`, etc.
- Source files keep `.html` links, so pages still work when opened locally. The `.html` addresses still return 200 on the live site; their canonical tag points search engines to the clean URL.
- When adding a page, add its canonical URL to `CANONICAL` in `scripts/sync-chrome.mjs` and to `sitemap.xml`.

## Meeting hub (`/meeting`)

The Join button reads the Zoom link at runtime from `/api/meeting-config`, a Netlify Function that returns the `NEXT_PUBLIC_CAI_ZOOM_MEETING_URL` environment variable (set it in Netlify → Site configuration → Environment variables, with the Functions scope). Only `https` links on Zoom domains are returned. If the variable is unset or invalid, or the page is opened locally, the page shows a message asking visitors to use their invitation instead of a button.

- Never put a Zoom host key, passcode or other credential in the repository.
- Prefer a per-event meeting link with a waiting room over a permanent Personal Meeting ID; clear the variable when no public meeting is running.

## Design system

Brand palette (CSS custom properties in `css/style.css`):

| Token | Value | Use |
|---|---|---|
| `--navy` | `#0A1B33` | Hero, quote breaks, footer |
| `--accent` | `#0D47A1` | Buttons, links, tags |
| `--bg` | `#F7F9FC` | Light background |
| `--ink` | `#0F1117` | Headings on light background |

Typography: **Space Grotesk** (display), **Inter** (body), **IBM Plex Mono** (labels).

## Maintenance notes

- **Shared chrome:** Edit `partials/footer.html` or `partials/research-banner.html`, then run `npm run sync-chrome` (requires Node.js) to propagate across all pages.
- Header, research banner, and footer are duplicated in HTML until sync is run — the partials + script reduce drift risk.
