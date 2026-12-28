# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no framework and no build step (user's choice). Replaces the current WordPress site at cremeriadellarocca.it. Deploy target not decided.

## Users

People in and around Lugo (Ra), mostly on a phone, deciding where to get gelato or a cake. Primary job: find the shop and walk in (address, opening times, how to get there, call). Secondary: order a tray, cake or semifreddo for home delivery, or call to book a cake for an occasion.

## Product Purpose

Cremeria della Rocca is an artisanal gelateria in Piazza I Maggio 8, 48022 Lugo (RA). The website makes people want to come to the shop and shows what is made there. Success is a visitor who taps "come to the shop" or calls, or goes through to the existing online order flow.

## Positioning

Tone and register: highly refined. The shop presents itself as a quiet, elegant, high-craft pasticceria-gelateria: restraint, precision and classical typographic elegance over playfulness, discounts or novelty. Refined does not mean cold or exclusive; it means every detail looks chosen.

Artisanal gelato, "solo materie prime selezionate", fresh at any hour of the day, with flavours that change by season ("gusti sempre buoni e spesso diversi in base al periodo"). Not only cones: coppe, mono porzioni, vaschette, cakes ("torte per ogni occasione") and semifreddi, with home delivery.

## Operating Context

The online ordering flow lives on a separate site, https://cremeriadellarocca.company.site/, which stays the destination of every order action. The shop is also reachable by phone and social channels.

## Capabilities and Constraints

- Sections that exist today (nine full-screen scenes): hero, four product categories (Pronto da gustare, Coppe, Mono porzione, Torte), Orari, home-delivery/order block, customer reviews, where to find us (with social links).
- Contact (from the current site, verbatim): Piazza I Maggio, 8, 48022 Lugo RA; info@cremeriadellarocca.it; 0545 1920146; 349 8477655. Social: facebook.com/cremeriadellaroccalugo, instagram.com/cremeriadellaroccalugo.
- Opening hours are NOT published on the current site and are undecided: the page must reserve a place for them without inventing times.
- No prices or product list on the current site (the menu lives on the external ordering site). None to be invented.
- Language: Italian. The old WordPress site has an English cookie notice; this site has none, and any future one must be in Italian.
- Photos and videos are drop-in slots (assets/media/manifest.json); a scene without one falls back to the white page.

## Brand Commitments

- Name: Cremeria della Rocca (the current site title is "CremeriaDellaRocca | Gelateria Artigianale | Lugo (Ra)").
- The existing logo (brown) is kept as an asset: https://www.cremeriadellarocca.it/wp-content/uploads/2020/05/Senza-titolo-2-marrone-1.png.
- Apart from the logo, the user gave full freedom over visual identity.
- Requested direction (binding): much more modern, mobile-first, more animation (even light) and cinematic/scenic effects over full-bleed photo/video backgrounds. The transparent panels of the original request were dropped by the user on 2026-12-23: text sits directly on the media, or on the white page where there is none.
- Style (binding, added 2026-12-27): highly refined and elegant. Headlines use a high-contrast Italian didone serif (Bodoni Moda) set large; everything functional (buttons, labels, navigation, body) stays in a clean humanist sans (Hanken Grotesk). Generous empty space, thin rules, calm motion, one accent colour (light green). No playful or cartoonish type, no decorative flourishes without a job.
- Hero headline (binding, added 2026-12-28): two lines alternate, "Il gelato per noi" and "La ricerca dell’eccellenza".

Scroll choreography (binding; user decisions of 2026-12-27 and 2026-12-28; exact values and per-section detail in DESIGN.md, Layout and Motion):

- Every section is one full-screen scene, and every section, the first included, is a title box and a subtitle box, both flex, touching, with no margin between them.
- In every section except the first and the last, scrolling moves the title box up to a corner on its own side (left in odd sections, right in even ones) while it shrinks, the subtitle fades out in half that scroll, and the background goes from 50% to 100% opacity. Then the next section slides over.
- The first section only fades, from the first pixel of scroll, over the second one waiting beneath it. Its title never rises.
- The last section (Dove ci trovi) ends the page: once it is presented, downward scrolling is fully blocked, both the real scroll and the global value the animations read. Nothing sits below it.
- Scroll animations depend only on the scroll position, never on the speed, size or number of scroll gestures; scrolling back retraces them exactly.
- When scrolling stops between two sections, the page settles on the nearer one with a real scroll. There is no CSS scroll-snap.

## Evidence on Hand

Four real review excerpts on the current site: Facebook "Il migliore a Lugo e in provincia!"; Tripadvisor "Gelato buonissimo con gusti particolari che non deludono mai" (a customer of over five years, praising cakes and gelato); Foursquare "Gusti sempre buoni e spesso diversi (in base al periodo)"; Facebook "Il gelato fresco a tutte le ore e dei gusti che sono una delizia per il palato. bravissimi." (verified against the live site). Real photos and videos supplied by the user on 2026-12-28 (originals in raw_assets/, not in git; web versions in assets/media/). Do not invent customers, ratings, awards, flavours, prices or opening hours.

## Product Principles

1. The shop comes first: address, hours slot and "come and visit" reachable in one tap from any scroll position on a phone.
2. Media is the star: layouts are built around full-bleed photo/video backgrounds with type set directly on them (no panels); a section without a photo must still look right on white.
3. Motion is light and purposeful, and respects reduced-motion preferences.
4. Only real facts: unknown things stay marked as unknown.
5. Fast on mid-range phones over mobile data: video is optional, lazy, and has a still fallback.
6. Refinement is the style: elegant type, restraint, space and precision. When in doubt remove, enlarge the margin, or lighten the touch rather than add.
7. Scroll depth is the only clock: motion tied to scrolling reads one value (the linear scroll position) and nothing else, so it is mirrored and repeatable.

## Accessibility & Inclusion

Text over media stays legible whatever the background; honor prefers-reduced-motion; touch targets sized for thumbs; Italian-language semantics.
