# Eko Babang Project — Landing Page PRD

## Original Problem Statement
Build a responsive business website (landing page) for "Eko Babang Project" — a local Indonesian Wedding Organizer (UMKM). The site must build trust, drive WhatsApp inquiries (+6282267109720), and showcase services elegantly. Modern Minimalist + Wedding Elegance style. Champagne Gold / Soft Cream / Charcoal Grey palette. Playfair Display + Montserrat. Bilingual ID/EN. SEO-optimized.

## User Personas
- **The Bride/Groom (primary)**: 25–35 y/o, planning wedding 6–12 months out, comparing WO options on mobile, budget-conscious but values trust/portfolio.
- **The Family Decision-Maker**: Parents/relatives sharing recommendations, accessing the site to verify legitimacy.

## Core Requirements (static)
1. Floating WhatsApp button (bottom-right, persistent on every section) → wa.me/6282267109720 + pre-filled ID message.
2. Every CTA (Konsultasi, Cek Harga, Book Now) → same WhatsApp link.
3. Sections: Hero · Services (3 cards) · Why Choose Us (3) · Portfolio · Testimonials (Cerita Bahagia) · Footer.
4. Visual: Champagne Gold accents, Soft Cream bg, Charcoal text. Playfair Display (display) + Montserrat (body).
5. Fully responsive (mobile-first), SEO meta tags.

## Tech Stack
- Frontend: React 19 + CRA + Tailwind + framer-motion + lucide-react
- Backend: FastAPI (untouched, default hello-world)
- DB: MongoDB (unused — pure static site)

## Implemented (2025-12)
- ✅ Bilingual (ID default + EN toggle) via `LanguageContext`
- ✅ Sticky Navbar with smooth-scroll, lang toggle, mobile drawer
- ✅ Hero — eyebrow, animated headline, dual CTA (WhatsApp + Explore), 3 stat counters
- ✅ Services — 3 cards (Paket Akad / Intimate / Full WO) with feature lists + per-package WA CTA
- ✅ Why Choose Us — 3 highlights with icons (sticky-left layout on desktop)
- ✅ Portfolio — 4-image bento grid with hover zoom + WA CTA
- ✅ Testimonials — 3 cards (Cerita Bahagia) on charcoal section
- ✅ Footer — text logo, IG & TikTok, contact info, SEO keyword strip
- ✅ Floating WhatsApp button (animated pulse, tip bubble, positioned above Emergent badge)
- ✅ SEO: title, description, keywords, OG tags + runtime `document.title` sync per language
- ✅ Verified by testing_agent_v3 — all 7 WA CTAs encode the correct ID pre-filled message

## Architecture
```
/app/frontend/src/
├── App.js                     # Composes sections + DocumentTitle hook
├── contexts/LanguageContext   # ID/EN state
├── lib/translations.js        # i18n + whatsappLink() helper
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── Services.jsx
    ├── WhyChooseUs.jsx
    ├── Portfolio.jsx
    ├── Testimonials.jsx
    ├── Footer.jsx
    └── WhatsAppFloating.jsx
```

## Prioritized Backlog
### P1 (next session, if requested)
- Add real client testimonials & portfolio photos (replace Unsplash placeholders)
- Pricing/Package comparison table
- FAQ accordion section
- Booking form (date + budget) submitting to backend → WhatsApp deep-link prefilled with answers

### P2
- Blog / wedding tips section (SEO long-tail)
- Vendor partners showcase
- Google Maps embed in Contact
- Instagram feed embed
- `sitemap.xml` + `robots.txt` for production SEO
- Schema.org LocalBusiness JSON-LD

## Next Tasks
- Provide real photo assets and copy for production launch
- Wire actual IG/TikTok handles (currently placeholders @ekobabangproject)
