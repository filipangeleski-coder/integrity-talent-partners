# Integrity Talent Partners — website

A light, multi-page site for Daniel Spasevski's boutique recruitment + HR firm.
Built to Daniel's brief: polished, clean, sophisticated; warm neutral base + one restrained accent.

## Run it

Double-click `index.html`. No build step. (Needs internet — GSAP + Lenis load from CDN.)

## Pages

- `index.html` — Home
- `clients.html` — For Clients
- `candidates.html` — For Candidates
- `about.html` — About (the integrity story + the team)
- `contact.html` — Contact (enquiry form + booking + direct contact)

## Design system

- Warm cream base (`--paper`), warm near-black ink, ONE restrained accent = **deep oxblood** (`--accent`, change in `css/site.css` `:root` to re-skin).
- Characterful serif headings (Fraunces) + clean sans body (Inter), matching the monochrome wordmark.
- Real brand logo (`assets/brand/`) + real B&W founder photos (`assets/img/`) — the brand is monochrome, so B&W photography fits by design.
- The connective-thread idea survives as a restrained motif (hero "two sides meet" + a fine scroll line), not the dark immersive version (archived in `_archive_dark_v2/`).
- GSAP + ScrollTrigger + Lenis, fail-open (no JS ⇒ all content shows), reduced-motion safe, mobile-first.

## Brand facts

- Tagline: "Building partnerships. Transforming futures."
- Founders: Daniel Spasevski (MD), Ruby Foster (Director)
- Sectors: Construction · Property · Professional Services · Civil & Engineering
- Locations: Wollongong · Canberra · Sydney
- Contact: 0488 100 847 · daniel@integritytalentpartners.com

## Pending — business tooling (research in progress)

The Contact form + "Book a call" are **design-complete, integration-pending**. To wire once the
tooling stack is chosen (lead capture provider, CRM auto-add, calendar booking, + more):

- `contact.html` — set `<form action>` to the chosen handler; wire CV upload + CRM auto-add
- `contact.html` — replace the `.booking-embed` placeholder with the chosen booking embed

## Before launch

- [ ] Ratify hero/positioning copy with Daniel ("Recruitment built on trust, not volume", etc.)
- [ ] Wire the tooling stack (form → CRM → booking → email) per the research recommendations
- [ ] Real photography for sectors if wanted (the `.duotone` wrapper / image slots are ready)
- [ ] SEO meta + OG images, GA4 / analytics, domain/hosting
- [ ] Optional: vendor GSAP + Lenis locally for fully-offline
