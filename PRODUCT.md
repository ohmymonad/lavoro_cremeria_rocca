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
- Language: Italian. The current cookie notice is in English and needs to be Italian.
- Photos and videos are drop-in slots (assets/media/manifest.json); a scene without one falls back to the white page.

## Brand Commitments

- Name: Cremeria della Rocca (the current site title is "CremeriaDellaRocca | Gelateria Artigianale | Lugo (Ra)").
- The existing logo (brown) is kept as an asset: https://www.cremeriadellarocca.it/wp-content/uploads/2020/05/Senza-titolo-2-marrone-1.png.
- Apart from the logo, the user gave full freedom over visual identity.
- Requested direction (binding): much more modern, mobile-first, more animation (even light) and cinematic/scenic effects over future full-bleed photo/video backgrounds. The transparent panels of the original request were dropped by the user on 2026-12-23: text sits directly on the page or on the media.
- Style (binding, added 2026-12-27): highly refined and elegant. Headlines use a high-contrast Italian didone serif (Bodoni Moda) set large; everything functional (buttons, labels, navigation, body) stays in a clean humanist sans (Hanken Grotesk). Generous white space, thin rules, calm motion, one accent colour (light green). No playful or cartoonish type, no decorative flourishes without a job.
- Scroll choreography (binding, added 2026-12-27): every section except the first and the last is a full-screen scene that stays pinned for a fixed stretch of scroll (the "runway", 60vh). Over that stretch the big title rises and shrinks to a fixed corner (top-left in odd-numbered scenes, top-right in even-numbered ones) while the background photo or video goes from 50% to 100% opacity; when it completes, the next section scrolls in. Every section, the first included, is made of a title box and a subtitle box (both flex, touching, no margin; added 2026-12-28); in every section except the first and the last the title box rises as described while the subtitle box fades out with the same scroll progress at double speed, fully gone halfway through the runway. The animation is a pure function of the single linear scroll depth (window.scrollY), never of the size, speed or count of individual scroll events: it is mirrored (scrolling back retraces it exactly) and identical however the user scrolls. The function is documented in js/main.js (progressAt). Scrolling is free inside a runway (that is what moves the titles). In the transit stretch where one scene covers the next, when scrolling stops the page settles to the nearest rest point (end of the previous runway or start of the next one) with a real window.scrollTo, so the global scroll value always matches the visual state one-to-one. There is no CSS scroll-snap. Exception (binding, added 2026-12-27): the first section has no runway and its title never rises or shrinks; its only animation on scroll is a fade, starting from the first pixel of scroll. It is also the only section not covered by the next: its transition to the second is that fade (the second scene sits still beneath it and the first fades out, and fades back in when scrolling up), with the same pure-of-scrollY rule; every other transition keeps the covering behaviour. End of page (binding, added 2026-12-28): once the last section (Dove ci trovi) is presented, downward scrolling is fully blocked, both the real scroll and the global scroll value the animations read; nothing sits below it. Over photos the type is white on a dark cocoa ground, so the picture goes from dim to fully lit as the title rises.

## Evidence on Hand

Four real review excerpts on the current site: Facebook "Il migliore a Lugo e in provincia!"; Tripadvisor "Gelato buonissimo con gusti particolari che non deludono mai" (a customer of over five years, praising cakes and gelato); Foursquare "Gusti sempre buoni e spesso diversi (in base al periodo)"; Facebook "Il gelato fresco a tutte le ore e dei gusti che sono una delizia per il palato. bravissimi." (verified against the live site) Real photos and videos supplied by the user on 2026-12-28 (originals in raw_assets/, not in git; web versions in assets/media/). Do not invent customers, ratings, awards, flavours, prices or opening hours.

## Product Principles

1. The shop comes first: address, hours slot and "come and visit" reachable in one tap from any scroll position on a phone.
2. Media is the star: layouts are built around full-bleed photo/video backgrounds with type set directly on them (no panels), and must also look right while those assets are missing.
3. Motion is light and purposeful, and respects reduced-motion preferences.
4. Only real facts: unknown things stay marked as unknown.
5. Fast on mid-range phones over mobile data: video is optional, lazy, and has a still fallback.
6. Refinement is the style: elegant type, restraint, space and precision. When in doubt remove, enlarge the margin, or lighten the touch rather than add.
7. Scroll depth is the only clock: motion tied to scrolling reads one value (the linear scroll position) and nothing else, so it is mirrored and repeatable.

## Accessibility & Inclusion

Text over media stays legible whatever the background; honor prefers-reduced-motion; touch targets sized for thumbs; Italian-language semantics.
