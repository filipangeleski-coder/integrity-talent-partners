# Integrity Talent Partners — PROJECT STATE

**What this is:** a website build for Daniel Spasevski's boutique recruitment + HR firm (a mate of Fil's). Separate project from FAR Workwear — its own folder + its own git repo. This file is the single source of truth for where the build is up to.

**Last updated:** S446 · 27 Jun 2026

---

## STATUS: live preview, ready to send to Daniel

**Live URL (GitHub Pages, public):** https://filipangeleski-coder.github.io/integrity-talent-partners/
**Repo:** github.com/filipangeleski-coder/integrity-talent-partners (gh authed as filipangeleski-coder)
**Local:** `c:\integrity-talent-partners\`
**Run locally:** double-click `index.html` (no build step; needs internet for GSAP/Lenis CDN)
**Deploy update:** commit + `git push` (Pages auto-builds main → root)

---

## THE BRIEF (from Daniel, emailed 22 Jun, Gmail subject "ITP - Website")

- Boutique recruitment + HR; wins on **trust, integrity, partnership — not volume**.
- Three design words: **polished, clean, sophisticated.** "Different, not loud."
- **Light, warm, spacious** — refined neutral base + **ONE considered accent**. Explicitly wants to go **lighter/warmer than dark-premium competitors** (named Ivory Group).
- Real editorial photography over cheesy stock. Characterful heading serif + clean sans body.
- Two audiences: **clients** (hiring + HR support) + **candidates** (treated as people).
- Structure: Home / For Clients / For Candidates / About / Contact.
- Mobile-first, fast, repeated clear CTAs, SEO foundations.
- Founders: Daniel Spasevski (MD) + Ruby Foster (Director). Wollongong / Canberra / Sydney.
- Tagline: "Building partnerships. Transforming futures." Phone 0488 100 847.

---

## DESIGN DECISIONS (locked)

- **Direction pivot (S437):** killed the original dark-cinematic v2 (archived in `_archive_dark_v2/`), rebuilt LIGHT/warm/spacious per the brief. The dark version contradicted Daniel's core instruction.
- **Brand is monochrome** — black "i" mark + letter-spaced wordmark (`assets/brand/`). B&W founder photography (`assets/img/daniel.webp`, `ruby.webp`, pulled from his live site).
- **Accent = deep OXBLOOD** (`#79333E`, Fil's pick S446). Used sparingly. One token in `css/site.css :root` → swap to re-skin. (Orange placeholder was rejected; mono + forest were the other options shown.)
- **Type:** Fraunces (display serif) + Inter (sans). Cream base `--paper #F6F2EB`, warm near-black ink.
- **Motion:** GSAP + ScrollTrigger + Lenis; restrained — a "two sides meet" hero motif + a fine scroll thread (the connective idea, dialled way down from the dark version). Fail-open, reduced-motion safe, mobile-first.

---

## WHAT'S BUILT (5 pages, all live + verified 200)

- `index.html` — Home (positioning, who-we-help, why-integrity, services, sectors, **founders trust section**, CTA)
- `clients.html` — For Clients (the problem, 4-step process, what you get, sectors)
- `candidates.html` — For Candidates (our promise, how it works, why register)
- `about.html` — About (the integrity story, values, team, locations)
- `contact.html` — Contact (enquiry form + "Book a call" slot + direct contact) — **form/booking are design-complete but NOT wired** (see below)

File map: `css/site.css` (whole design system), `js/site.js` (nav, smooth-scroll, reveals, thread), `assets/brand/` (logos), `assets/img/` (founder photos).

---

## BUSINESS TOOLING PLAN (researched S446, NOT yet wired)

Recommended stack for a boutique AU recruiter (honest, mostly free, ~**A$25–40/mo** or near-zero):

| Layer | Pick |
|---|---|
| Lead capture | **Fillout** — two forms: short client "hire with us" + multi-step candidate "submit CV" (file upload + consent) |
| CRM auto-add | **HubSpot Free** (Fillout native connector). ⚠️ Free = 1 pipeline + 1,000 contacts (not "unlimited") — upgrade trigger |
| Booking | **Microsoft Bookings** — Daniel's already on M365, free, syncs to Outlook, keeps PII onshore |
| Email/nurture | **Brevo** — separate client + candidate lists (job alert never hits a client) |
| Chat | **WhatsApp click-to-chat**, NOT an AI bot (a bot mis-answering fees kills a trust brand) |
| Analytics/SEO/proof | GA4 + Microsoft Clarity (mask fields) + **Google Business Profile** (3 cities) + reviews widget |

**Flow:** form → HubSpot auto-add → notify Daniel + auto-reply w/ Bookings link → Brevo nurture → GA4. Native everywhere except **Bookings→HubSpot** (needs Power Automate — the one bridge that can fail silently; test it).

**⚠️ Privacy (load-bearing):** candidate CVs are *sensitive* data under the Privacy Act; Fillout(US)/HubSpot(US)/Brevo(EU) store it **overseas** (cross-border disclosure, APP 8). The under-$3m small-business exemption **often doesn't cover recruiters.** Needs a lawyer-reviewed privacy policy + an unticked consent checkbox on every form before any real candidate data is collected. Mask all fields in Clarity. Deliver CVs as expiring links, not email attachments.

**Don't buy yet:** a recruitment ATS (JobAdder/Bullhorn) — a 2-person firm uses ~20% of it. Later, on placement volume.

Full research detail: workflow `wpl0okq3i` output (`tasks/wpl0okq3i.output` in the FAR session transcript dir) + FAR ledger `s446-itp-*`.

---

## NEXT MOVES (in order)

1. **Send the live URL to Daniel**, get reactions on look + copy (esp. hero line "Recruitment built on trust, not volume" + "You deal with us, directly").
2. **Account-free wiring I can do now** (no Daniel dependency): WhatsApp side-door button + tel/mailto CTAs; split the single Contact form into the two-form structure (client form on For Clients, CV form on For Candidates); add the consent line.
3. **Needs Daniel's accounts:** Fillout forms, HubSpot, his M365 Bookings, Brevo lists + domain SPF/DKIM/DMARC, GA4 ID, Google Business Profile. Wire once he's set up.
4. **Pre-production:** privacy policy (lawyer), real domain (his or new), SEO meta + OG images, optional vendor GSAP/Lenis locally for offline.

---

## OPEN QUESTIONS FOR DANIEL/FIL

- Final sign-off on hero/positioning copy across all 5 pages.
- Real domain for production (point Pages at it, or move host).
- Who owns the tooling accounts (Daniel) + budget appetite (~$0 to ~$40/mo to start).
- Sector imagery — keep text-only, or add real photography (the `.duotone` slots are ready).
