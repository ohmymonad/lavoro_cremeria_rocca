---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Home page (index.html)

Mode: Persuade. Visitor: a person in Lugo on a phone deciding where to get gelato or a cake. Action: come to the shop (map / call), secondary: order via cremeriadellarocca.company.site. Proof: four real reviews, real address and phones. Constraints: static HTML/CSS/JS, no build, hours unknown (reserved slot, never invented), no prices, the user's real photos and video in every scene, prefers-reduced-motion honored.

Revision (user, 2026-12-23): the first build (blue sugar paper + translucent glassine cards) was rejected on design; the animation was explicitly approved and must be kept. Instruction: remove everything from cards and put it directly on a white background instead of the blue.

## Direction contract

THESIS: Nine full-screen photographs that light up as the words clear out of the way, type set straight on them, tied together by baker's green-white twine and rubber-stamp labels. No cards, no panels. Where a scene has no photo it falls back to the white page the user asked for on 2026-12-23. It refuses the card-on-colour template and the pink gelateria default.

OWN-WORLD: Highly refined register (user request 2026-12-27): headlines in Bodoni Moda (didone serif, weight 500, optical size fixed at the minimum (opsz 6) so the hairlines, e.g. the bar of the e, stay visible even on ordinary screens), UI and body in Hanken Grotesk. White type over photographs on dark cocoa (#1b130f); cocoa-ink type (#2b1f19) on white elsewhere; one light green (#8fd6a6) for twine, rope, stars and the primary action. Both fonts self-hosted. Hairline rules (not boxes) separate things; reviews are ruled columns, not cards. Recognizable with the content removed: full-screen scenes alternating left and right, green-white twine on the left edge, stamped labels, stacked sheets with round top corners.

STORY: The visitor understands in one screen that this is the artisanal gelateria in Piazza I Maggio, Lugo; believes it from four real reviews and the product families; and taps "Vieni a trovarci" (map) or the phone, with order-at-home as the secondary path.

FIRST VIEWPORT (390x844 first): fully transparent header (logo centred, Menu right on phones) that appears only on movement for one second and fades out at rest; the headline alternates "Il gelato per noi" and "La ricerca dell’eccellenza" (user request 2026-12-28), set very large in white over the chocolate video, then the address line, the green "Vieni a trovarci" button and the outlined "Chiama" button; green-white twine visible on the left edge from scroll 0; quick-action bar appears after the hero.

SCROLL (user request 2026-12-27): nine full-screen scenes, each pinned for a 60vh runway except the first and the last; the page ends where the last one (Dove ci trovi) is presented, no scrolling past it. During the runway the big title rises and shrinks to a fixed corner (top-left odd scenes, top-right even scenes) while the subtitle box beneath it (touching it, no margin) fades out by half the runway and the background media goes 50% -> 100% opacity; after it completes the next scene scrolls in. Progress is a pure function of window.scrollY only (js/main.js progressAt), so it is mirrored and independent of scroll event size. The first scene has no runway and its title never moves: it only fades out, from scroll 0, over the second (which stays still beneath it) instead of being covered; same pure-of-scrollY rule, mirrored on the way up. No CSS scroll-snap: free scrolling inside a runway, and when scrolling stops in the transit between two scenes the page settles (real scrollTo) to the nearest rest point, so scrollY always matches the visual state. Over media the ground is dark cocoa with white type, so contrast holds at every step.

MEDIA (user material, 2026-12-28): hero = poured chocolate video loop; Pronto da gustare = cone; Coppe = branded cup; Mono porzione = top-down grid; Torte = torched meringue roll; Orari = the artisan at work; ordering = tub being filled; Recensioni = pink gelato in the tub; Dove ci trovi = shop interior. Christmas cakes were left out because they date the page.

FORM: Own list position 1 world revised by the user to type on a bare ground with twine and stamps, then to full-screen photography (2026-12-28) (originally pick card "Carta da pasticceria"). seed:d7b8817046c72656

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
