# Build metavoq.com and migrate dmdgold.com into it (Next.js)

## Context

We are rebranding **DMD Gold** (jewellery ERP software, Pune, India — 25+ years, 500+ shops, Retailer and Wholesaler editions) to **METAVOQ**, and launching two new products:

| Product | Status | Route |
|---|---|---|
| Metavoq ERP (formerly DMD Gold) | Live | `/erp` |
| Metavoq Design (jewellery CAD) | Coming soon | `/design` |
| Metavoq AI (trained for precious metal & jewellery) | Live | `/ai` |

- **metavoq.com** is a new **Next.js (App Router, TypeScript)** marketing site, deployed on **Netlify**.
- **dmdgold.com** is the old marketing site, also a simple static site on **Netlify**. It has ranking pages that must be preserved with 301 redirects.
- The actual ERP **application runs on a separate server**. Do **not** touch it, its subdomains or its DNS records. This project is marketing pages only.

We chose **subfolders** (metavoq.com/erp, not erp.metavoq.com), so the SEO authority from dmdgold.com consolidates on metavoq.com and helps the new products launch.

## Files I'm giving you

The homepage design is already built. Put these in place first:

- `app/layout.tsx`: loads Michroma (display font, the METAVOQ brand font) and Inter Tight (body) via `next/font/google` as the CSS variables `--font-michroma` / `--font-inter-tight`, plus base metadata. Merge it with any existing layout.
- `app/page.tsx`: renders the homepage.
- `components/metavoq-home/MetavoqHome.tsx`: the homepage (client component; product tabs and AI demo chips use `useState`).
- `components/metavoq-home/metavoq-home.css`: colour tokens (`--mv-gold`, ivory, ink), keyframe animations, hover states, reduced-motion support.

Design language to keep consistent on every new page: warm ivory background `#F5F1E8`, alternate sections `#ECE6DA`, ink `#16130F`, secondary text `#4A443B`, muted `#665E52`, antique gold accent `var(--mv-gold)` (`#7C5E27`), slate `#545B65` for "coming soon". Michroma for headings, labels and numbers (one weight only, 400); Inter Tight for body. Thin 1px hairline borders `rgba(22,19,15,.12)`, pill buttons, generous whitespace, numbered section eyebrows ("02 — Metavoq ERP"). No gradients, no emoji, no stock-photo clutter.

## Tasks

### 1. Install the homepage and extract shared pieces
1. Add the files above. Confirm `npm run build` passes.
2. Extract the **header** (logo, nav, "Book a demo") and **footer** from `MetavoqHome.tsx` into `components/site/Header.tsx` and `components/site/Footer.tsx`, use them in the root layout, and remove them from the homepage. Every page must share them, so visitors can always get back to the homepage and the other products.
3. Replace internal `<a href="/...">` with `next/link`.
4. Replace the `MvLogo` placeholder with the real logo (`public/metavoq-logo.svg`; ask me for the file if it's missing) using `next/image`.
5. Replace the `[YOUR PHONE]` / `mailto:[YOUR EMAIL]` placeholders in the closing CTA: "Book a demo" → `/contact`; ask me for the phone number.
6. Inline styles can stay for now. Optionally refactor repeated styles into CSS modules, without changing the visual result.

### 2. Migrate dmdgold.com content to /erp
1. Get the full list of dmdgold.com URLs: fetch `https://dmdgold.com/sitemap.xml` (if there's none, crawl the internal links from the homepage, nav and footer). Known pages include: Features, Our Story, Guides, Pricing, ~10 feature pages (Custom Order Management, Karigar Gold Tracking, HUID & Stock Tracking, GST Billing & E-Invoice, Wholesale Order App, Jewellery CRM, Purchase History, …), "Jewellery Software in Pune", "DMD Gold vs Tally", Careers, Privacy Policy and Terms of Service.
2. Write `docs/redirect-map.csv` with the columns `old_url,new_url,notes` **before** building pages. Suggested mapping:
   - `/` → `/erp`
   - feature pages → `/erp/<short-slug>` (e.g. `/erp/karigar-tracking`, `/erp/gst-billing`, `/erp/huid-tracking`, `/erp/custom-orders`, `/erp/crm`, `/erp/wholesale-app`, `/erp/purchase-history`)
   - `/features` → `/erp/features`, `/pricing` → `/erp/pricing`
   - guides → `/erp/guides/<slug>` (e.g. `/erp/guides/vs-tally`)
   - "Jewellery Software in Pune" → `/erp/jewellery-software-pune`
   - Our Story → `/about`, Careers → `/careers`, Privacy → `/privacy`, Terms → `/terms` (company pages sit at the root, not under /erp)
3. Build every new page in the METAVOQ design. **Carry over each old page's content, headings, FAQ and target keywords largely unchanged.** Change only the brand name: "DMD Gold" → "Metavoq ERP", plus a visible "Formerly DMD Gold" note on `/erp` and its subpages. Don't rewrite the copy for SEO yet; rankings should settle first.
4. `/erp` gets its own sub-nav (Overview · Features · Pricing · Guides · Book demo), so the ERP section feels like a complete site inside metavoq.com.
5. Keep the claims as they appear on dmdgold.com (25+ years, 500+ shops, 10M+ items tracked, 24/7 support, plans from ₹6,000/year). Don't invent new numbers or testimonials.

### 3. New pages
- `/design`: Metavoq Design, "Coming soon": jewellery CAD (parametric ring sizing, stone and setting libraries, weight estimates by alloy and purity, designs flow into the ERP catalogue) with a waitlist form.
- `/ai`: Metavoq AI: trained specifically for precious metal and jewellery, connected to the ERP (purity and hallmark knowledge, quotes with making charges and GST, karigar loss analysis, answers from your own data).
- `/about` (the company story: DMD Gold → METAVOQ), `/contact` (demo request form), `/careers`, `/privacy`, `/terms`.
- Forms: wire the demo and waitlist forms to Netlify Forms (or ask me which service to use). Add `noindex` to thank-you pages.

### 4. SEO
- Unique `title` + `description` per page via the `metadata` export, aimed at real searches: "jewellery billing software", "jewellery ERP software India", "karigar tracking software", "jewellery CAD software", "AI for jewellers".
- A canonical URL on every page (`alternates.canonical`); `metadataBase` is `https://metavoq.com`.
- `app/sitemap.ts` listing every page, and `app/robots.ts` pointing to it.
- JSON-LD: `Organization` on the homepage (name METAVOQ, `alternateName: "DMD Gold"`, url, logo, Pune address); `SoftwareApplication` on `/erp` and `/ai`; `FAQPage` wherever an FAQ was migrated.
- Open Graph images (a simple branded OG image per product is fine; `next/og` works for this).
- Semantic headings: one `<h1>` per page; keep the old pages' heading text on the migrated pages.
- Cross-link the products ("Pair Metavoq ERP with Metavoq AI").

### 5. Redirects for dmdgold.com (separate Netlify site)
Generate a `_redirects` file for the **dmdgold.com** Netlify site (put it in `migration/dmdgold/_redirects` here; I'll deploy it to that site myself) from `docs/redirect-map.csv`:

```
/                        https://metavoq.com/erp                    301!
/pricing                 https://metavoq.com/erp/pricing            301!
# …one line per old URL, specific rules first…
/*                       https://metavoq.com/erp/:splat             301!
```

Rules: permanent `301` with `!` (force, because the old files still exist on that site); exactly one hop (no chains); every old URL gets its closest matching new page, never the homepage; the catch-all comes last. Include every old path variant you found (with and without a trailing slash, `.html` versions if they exist).

Also write `scripts/check-redirects.mjs`: it reads the CSV, requests each old URL with `redirect: "manual"`, and reports any response that isn't a 301 to the expected new URL, or whose target doesn't return 200. I'll run it after deploying.

### 6. Netlify
- metavoq.com deploys on Netlify with the Next.js runtime (automatic; add `netlify.toml` only if needed).
- Redirect `www.metavoq.com` → `metavoq.com` (or the reverse; pick one and be consistent with the canonicals).

### 7. Before you finish
- `npm run build` passes with no type or lint errors.
- Every row in the redirect map has a live page at its `new_url`.
- Lighthouse on `/` and `/erp`: Accessibility and SEO ≥ 95, Performance ≥ 90 on desktop.
- Pages work at a 375px phone width (no horizontal scroll; the large METAVOQ wordmark scales down).
- Give me a short summary: the pages created, any old URL you couldn't map, any placeholder still waiting on me (logo, phone, email, form service).

## Do not
- Touch the ERP application server, its subdomains or its DNS.
- Deploy the dmdgold.com `_redirects` file. I'll do that once metavoq.com/erp is live.
- Invent statistics, customer names, testimonials or features that aren't on dmdgold.com or in this brief.
