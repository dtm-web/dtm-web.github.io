# GEMINI.md — PT Digital Teknologi Multiguna (DTM) Company Profile

This document defines the project context, design rules, architecture, and technical standards for the **PT Digital Teknologi Multiguna (DTM)** company profile website. Every agent working in this repository must follow these rules.

---

## 1. Company & Brand Identity

- **Company Name**: PT Digital Teknologi Multiguna (**DTM**)
- **Established**: Mid-2020
- **Location**: BSD City, Tangerang Selatan, Banten, Indonesia
- **Positioning**: B2B/Corporate technology partner & digital solutions provider. This website is a **marketing & presentation tool** for prospective clients.
- **Brand Rule**: Use **DTM / PT Digital Teknologi Multiguna** identity exclusively across all copy, metadata, and UI. Do **not** reference or display any third-party/legacy brand names in the website copy.
- **Primary Logo**: `assets/DTM.png` (geometric bold `DTM` wordmark in charcoal/black with an electric-blue rectangular accent on the `D`, vertical divider, and `PT Digital Teknologi Multiguna` text).
- **Favicon / App Icon**: Cropped `DTM` monogram (or the `D` mark with the electric-blue accent).

---

## 2. Design Direction & Visual System (MUUUUU.ORG Reference)

The visual direction takes primary inspiration from **MUUUUU.ORG** (Japanese corporate & editorial vertical-scrolling web design):

- **Core Aesthetic**: Clean, high-contrast editorial minimalism with generous negative space (*Ma*), `1px` hairline borders, asymmetrical grids, and distinct layout variations across sections so the page never feels repetitive.
- **Vertical Text (`writing-mode: vertical-rl`)**:
  - Use vertical typography for section numbering (`01 / PHILOSOPHY`, `02 / SERVICES`), side-rail labels, scroll indicators, and editorial accents.
  - **Language constraint on vertical text**: Use **Indonesian or English only** (matching the active locale). Do **not** add Japanese characters.
  - Ensure clean responsive fallbacks (horizontal or compact alignment) on narrow mobile screens where `vertical-rl` would hurt readability.
- **Color Palette**:
  - **Default Theme**: **Light Mode** (`light` by default, with a **Light / Dark** toggle persisted in `localStorage` and applied before first paint to avoid flash).
  - **Light Mode**:
    - Background: `#FAFAFA` / `#FFFFFF`
    - Surface / Subtle Card: `#F4F4F6`
    - Primary Ink: `#141416`
    - Muted Ink: `#52525B`
    - Hairline Border: `#E4E4E7`
    - Brand Accent (from logo): Electric Blue `#1D6FF2` (hover `#1558C8`)
  - **Dark Mode**:
    - Background: `#0E1014`
    - Surface: `#161920`
    - Primary Ink: `#F4F4F5`
    - Muted Ink: `#A1A1AA`
    - Hairline Border: `#27272A`
    - Brand Accent: `#3B82F6`
- **Typography**:
  - Pair a crisp geometric sans-serif for body/UI (e.g., `Plus Jakarta Sans` or `Inter`) with a refined editorial display/serif or bold geometric display font for high-impact headings and vertical indices.
  - Use tabular numbers (`tabular-nums`) for section indices (`01`, `02`, `03`, ...).

---

## 3. Single-Page Structure & Content Scope

The site is a **single-page company profile** designed to be concise, scannable, and persuasive for prospective clients (no fluff):

1. **Header (Sticky / Minimal)**:
   - DTM Logo (links to top)
   - Anchor navigation (`About`, `Services`, `Works`, `Process`, `Contact`)
   - **Language Switcher** (`ID` / `EN`) with **flag icons** (Indonesia & English/UK)
   - **Theme Toggle** (Light / Dark)
2. **Hero Section**:
   - Bold value proposition for DTM, established 2020 in BSD City, primary CTA to consultation/contact, vertical scroll indicator, and asymmetric editorial framing.
3. **`01` — About / Philosophy**:
   - Split-screen layout with vertical section label, concise company story (PT Digital Teknologi Multiguna, founded mid-2020 in BSD City), and key credibility metrics/pillars.
4. **`02` — Core Services (Strictly 4 Services)**:
   - Focus exclusively on DTM's 4 core IT & Software capabilities:
     1. **Web Development** (Custom websites, web portals, e-commerce, SEO-ready architecture)
     2. **Mobile App Development** (Android & iOS applications, user-centric & scalable)
     3. **Custom Software & Information Systems** (Tailored ERP/internal systems, digitalizing conventional workflows)
     4. **System Integration** (Integrating business frameworks, APIs, infrastructure, and ongoing maintenance)
   - Present using a varied Japanese editorial layout (e.g., numbered interactive index or staggered grid with hairline dividers).
5. **`03` — Selected Works / Case Studies**:
   - Staggered editorial grid showcasing representative project types using **structured placeholders** (images + realistic B2B case-study summaries ready to be replaced with real client assets later).
6. **`04` — Work Process**:
   - Clear 4-step engagement flow (Discovery → Architecture & Design → Development → Deployment & Support) so prospective clients understand how DTM delivers.
7. **`05` — Contact & Footer**:
   - Direct CTA for project inquiries, interactive inquiry form (client-side validated / ready for static form endpoint or mailto/WhatsApp fallback), and company contact details.

---

## 4. Temporary Contact Details

Until DTM's dedicated domain/contact details are finalized, use the following contact information in the Contact & Footer sections:

- **Address**: BSD City, Jl. Komp. BSD Sektor 14, Kec. Serpong, Kota Tangerang Selatan, Banten 15111
- **Phone / WhatsApp**: `0838-7755-1000` / `(021) 5316-0529`
- **Email**: `info@ilisium.co.id`

---

## 5. Tech Stack, i18n & Deployment Rules

- **Framework**: **Astro** (Static Site Generation / SSG) + **Tailwind CSS**.
- **Performance**: Keep JavaScript minimal (vanilla JS for language/theme toggles, smooth anchor scrolling, and `IntersectionObserver` scroll reveals). No heavy runtime bundles.
- **i18n**:
  - Supported languages: **Indonesian (`id`)** and **English (`en`)**.
  - **Default language**: **Indonesian (`id`)** at root `/` (and `/en/` for English).
  - All UI copy, headings, vertical labels, navigation, and metadata must exist in both `id` and `en` translation dictionaries.
  - Language switcher must display **flag icons** alongside `ID` / `EN`.
- **Assets**:
  - Use `assets/DTM.png` as the source logo (copy/optimize into `public/` or `src/assets/` as needed, and generate a cropped favicon/icon).
  - Use clean SVG/CSS or high-quality placeholder visuals for photos until real photography is provided.
- **Deployment**:
  - Output must be a pure static build (`dist/`) compatible with **Vercel**, **GitHub Pages**, and **GitLab Pages**.

---

## 6. Zero External CDN / Self-Hosted Assets

- **No External CDN Links**: Do **not** load external scripts, stylesheets, fonts, or media from third-party CDNs (e.g., Google Fonts CDN, unpkg, jsDelivr, cdnjs, external image CDNs).
- **Local Dependencies Only**: If a plugin, library, icon set, or font is needed, install it via `npm` (e.g., `@fontsource/*`) or store it locally inside `public/` or `src/assets/` so the site works fully self-contained.

---

## 7. Web Security Standards (`SEC-xx`)

Every change must comply with standard web application security practices (`SEC-xx`):

- **`SEC-01` (XSS & Injection Prevention)**: Never inject unsanitized user input into DOM (`innerHTML`) or HTML templates; rely on Astro's automatic escaping and safe DOM APIs.
- **`SEC-02` (Safe External Links)**: Any external link opening in a new tab (`target="_blank"`) must include `rel="noopener noreferrer"`.
- **`SEC-03` (Minimal Inline Scripts & CSP Readiness)**: Keep client-side JavaScript minimal, deterministic, and free of `eval()`, `new Function()`, or dynamic script injection.
- **`SEC-04` (Input Validation & Sanitization)**: Validate and sanitize all form inputs client-side before constructing `mailto:` or API payloads.
- **`SEC-05` (No Hardcoded Secrets)**: Never commit API keys, tokens, credentials, or `.env` files to the repository.
- **`SEC-06` (Dependency Hygiene)**: Keep `package.json` minimal, avoid unmaintained/vulnerable packages, and verify builds cleanly.

---

## 8. Coding Style & Project Structure Best Practices

- Follow official **Astro** and **Tailwind CSS** conventions for file/folder structure (`src/pages/`, `src/layouts/`, `src/components/`, `src/styles/`, `src/i18n/`, `public/`).
- Keep **TypeScript** strict (`astro/tsconfigs/strict`), type all component `Props`, and centralize shared interfaces and i18n dictionaries.
- Keep components modular, single-purpose, semantic (proper HTML5 landmarks & headings), and accessible (`aria-label`, `hreflang`, keyboard focus).

---

## 9. Bilingual Work History Log (`docs/PROJECT_GUIDE_ID.md` & `docs/PROJECT_GUIDE_EN.md`)

- Always record every development session, feature addition, refactor, or rule update in **both**:
  - `docs/PROJECT_GUIDE_ID.md` (Indonesian)
  - `docs/PROJECT_GUIDE_EN.md` (English)
- Use a complete Markdown table format with the following columns:
  - `Author` (default: `ardana.wirasakti`)
  - `Tanggal` / `Date` (`YYYY-MM-DD`)
  - `Waktu` / `Time` (`HH:mm WIB`)
  - `Deskripsi Perubahan` / `Change Description` (concise summary of what was added or modified)

---

## 10. Verification Gate Before Completion

- Every agent must run `npm run build` after completing code or configuration changes and verify a clean exit (`0` errors) before reporting completion.
- Do not claim a build or check passes without observing its output after the final edit.

---

## 11. SEO & Social Metadata Standard

- Include essential static SEO tags in the document `<head>`: `canonical`, `hreflang` alternates (`id` and `en`), Open Graph (`og:title`, `og:description`, `og:type`, `og:locale`, `og:image`), and Twitter/X card metadata.
- Maintain a clean `public/robots.txt` for static deployment.

---

## 12. Accessibility (WCAG AA) & Responsive Integrity

- Maintain a minimum **4.5:1** text contrast ratio across both **Light Mode** and **Dark Mode**.
- Preserve clear keyboard focus indicators (`focus-visible`), semantic HTML5 landmarks (`header`, `main`, `section`, `footer`), and descriptive `aria-label` attributes.
- Ensure vertical text (`writing-mode: vertical-rl`) gracefully adapts on narrow mobile viewports (`< 768px`) without horizontal overflow.

---

## 13. Asset & Performance Budget

- Optimize media assets (SVG, WebP/AVIF, or compressed PNG) and always specify explicit `width` and `height` attributes on `<img>` elements to prevent Cumulative Layout Shift (CLS).
- Avoid adding heavy JavaScript libraries unless strictly required; prefer CSS and lightweight vanilla JS.

---

## 14. Informative Error Handler Pages (`404`, `500`, etc.)

- Every project must include informative, user-friendly, and brand-consistent error pages for HTTP error states (at minimum `src/pages/404.astro` and `src/pages/500.astro`).
- Error pages must match the site's visual system (Light/Dark theme, bilingual `ID`/`EN` support, and navigation chrome) and provide clear recovery actions (return to Home, view Services, or contact support).
- Never expose stack traces, internal file paths, or sensitive server/environment details on error pages (`SEC-xx`).



