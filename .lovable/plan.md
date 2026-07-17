# Homepage redesign — Bento Editorial

Rebuild the Makai's Holidays homepage in a bento-editorial style. Locked palette (royal purple #4A1259 / gold #C9A84C / cream #FDF6EE) and Syne + Plus Jakarta Sans typography, with content refreshed from the current makaisholidays.com site.

## Design tokens (src/styles.css)
- Load Syne (700/800) + Plus Jakarta Sans (400/500/600/700) via `<link>` in `__root.tsx`.
- Wire `--font-display: Syne`, `--font-sans: Plus Jakarta Sans`.
- Reuse existing purple/gold tokens; confirm cream `--background` (#FDF6EE) and body `--foreground` (#4A1259) match the prototype.

## Sections (in order)
1. **Navbar** — purple bar, boxed gold logo mark "MAKAI'S / HOLIDAYS", nav links, Call Now + Book Online CTAs.
2. **Hero** — 12-col split: left = kicker chip "Solapur's Premier Travel Agency", massive Syne headline "Beyond the Ordinary." with gold gradient on "Ordinary.", body copy, Explore Packages button + 500+ travelers social proof. Right = asymmetric image collage (3 rotated tiles + gold "150+ Destinations" stat card).
3. **Bento Destinations** — 4-col × 2-row grid on white: large featured tile (Golden Triangle / Thailand), Goa, Honeymoon Specials tall tile, Dubai. Hover scale, purple gradient overlays, gold accent labels.
4. **Featured Packages** — keep existing PackagesGrid but restyle cards to match rounded-3xl bento aesthetic.
5. **Why Choose Us / Trust strip** — refreshed with icon tiles on cream.
6. **Vehicle Rental** — keep, restyle to bento cards.
7. **Testimonials + Gallery** — keep, restyle.
8. **Inquiry Form** — keep functionality, restyle container to rounded-3xl cream card.
9. **Visit Us** — keep with map, restyle to bento.
10. **Footer (purple)** — 3-col: brand + socials / HQ contact / Vehicle Rentals CTA card. Bottom copyright bar.

## Content refresh (from makaisholidays.com)
- Tagline: "Makai's Holidays is your own passport to unforgettable journeys across dream destinations."
- Body: "From the vibrant streets to the serene beaches, Makai's Holidays curates unforgettable international travel experiences."
- Add Thailand focus to destinations (Bangkok, Pattaya, Coral Island, Safari World, Tiger Zoo, Nong Nooch, Alcazar Show) — expand `destinations.ts` and add a "Thailand Experiences" mini-section.
- Keep phone/WhatsApp +91 70834 80202, address Bhavani Peth Solapur.

## Image refresh
- Generate/replace hero collage images (Thailand longtail boat, Maldives aerial, European street) at premium quality.
- Regenerate destination hero tiles for Golden Triangle, Goa, Honeymoon, Dubai for the bento grid.
- Store as `.jpg` in `src/assets/`.

## Files to touch
- `src/routes/__root.tsx` — add font `<link>` tags.
- `src/styles.css` — font vars.
- `src/components/site/Navbar.tsx` — restyle to purple bar with boxed gold logo.
- `src/components/site/Hero.tsx` — rebuild as split hero with image collage.
- `src/components/site/PopularDestinations.tsx` — rebuild as 4×2 bento grid.
- `src/components/site/PackagesGrid.tsx`, `VehicleRental.tsx`, `WhyChooseUs.tsx`, `Testimonials.tsx`, `Gallery.tsx`, `InquiryForm.tsx`, `VisitUs.tsx`, `Footer.tsx` — restyle to match bento/rounded-3xl language.
- `src/data/destinations.ts` — add Thailand experiences + confirm ordering for bento layout.
- `src/lib/site.ts` — tagline copy tweak.
- New hero + destination images in `src/assets/`.

Everything else (routing, forms, WhatsApp/Call wiring) stays intact.
