---
name: Cremeria della Rocca
description: Artisan gelateria in Lugo, highly refined: elegant Bodoni type set directly on white, thin rules, green-white baker's twine and rubber stamps.
colors:
  paper-white: "#ffffff"
  cocoa-ink: "#2b1f19"
  cocoa-soft: "#5a463c"
  cocoa-night: "#1b130f"
  hairline: "rgba(43, 31, 25, 0.16)"
  green: "#8fd6a6"
  green-deep: "#78c993"
  green-line: "#66c184"
  green-text: "#1f7a47"
typography:
  display:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "clamp(2.8rem, 13vw, 5.8rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 6"
  headline:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "clamp(2.4rem, 11vw, 4.8rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 6"
  title:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
    fontVariation: "'opsz' 6"
  address:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "clamp(1.6rem, 7vw, 2.6rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'opsz' 6"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  stamp: "5px"
  control: "10px"
  sheet: "22px"
spacing:
  twine: "6px"
  bar: "68px"
  gutter: "clamp(18px, 5vw, 40px)"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cocoa-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cocoa-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 22px"
  button-ghost-hover:
    backgroundColor: "{colors.cocoa-ink}"
    textColor: "{colors.paper-white}"
  stamp:
    textColor: "{colors.green-text}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "0.55em 0.7em 0.5em"
  review-column:
    textColor: "{colors.cocoa-ink}"
    typography: "{typography.title}"
    padding: "18px 0 0"
---

# Design System: Cremeria della Rocca

## Overview

**Creative North Star: "The Wrapped White Page"**

A white page where the type sits directly on the ground, like a pastry-shop counter wrapped for the day. The style is highly refined and elegant: restraint, generous white space and thin rules do the work that ornament would do elsewhere. There are no cards, no panels and no tinted fields. Structure comes from scale, hairline rules, a green-white twine running down the left edge, rope dividers between sections, and rubber-stamp labels. Large Bodoni Moda headings, light in colour and high in contrast, do the work a box would do elsewhere.

The page is dense in meaning and light in material: one ink (warm cocoa), one light green, white everywhere else. The green is the only colour and is spent on the twine, the single primary action and the stamps. Sections arrive as stacked sheets that pin and overlap on scroll, each with a soft shadow along its top edge, and unfold open when they enter the viewport.

When photos or video are supplied they do not sit in frames. They become the full-bleed background of their section, under a dark gradient, and the type on top turns white.

**Key Characteristics:**
- Highly refined: restraint, white space and thin rules over decoration.
- White ground (#ffffff) with cocoa type set straight onto it, no containers.
- One light green used for twine, rope, the primary button and selection, with a deeper green for stamps, stars, icons and focus.
- Hairline rules and ruled columns instead of boxes.
- Oversized Bodoni Moda display at medium weight against a quiet grotesque body and functional UI.
- Stacked sticky sheets with round top corners and a soft top shadow.
- Media, when present, is a full-bleed section background with white type.

## Colors

A single light green on white with warm cocoa ink; no secondary hue.

### Primary
- **Meadow Green** (`{colors.green}`): fills only. The primary button, the order entry in the mobile menu, text selection. Type on it is Cocoa Ink, never white.
- **Meadow Green, Pressed** (`{colors.green-deep}`): hover and pressed state of green fills, including the order entry in the mobile menu.
- **Twine Green** (`{colors.green-line}`): stripes and solid lines. The left-edge twine (green-white), the horizontal rope dividers (green-white) and the scrollbar thumb.
- **Stamp Green** (`{colors.green-text}`): green used as text or thin line on white: stamp borders and lettering, review stars, map-pin icons, focus ring. Much deeper than the fills to keep contrast on white.

### Neutral
- **Paper White** (`{colors.paper-white}`): the page, every section, the quick-action bar (96% opacity). The header is not a bar at all: it has no background, blur or border.
- **Cocoa Ink** (`{colors.cocoa-ink}`): headings, body, outlined buttons, the rule above each review.
- **Soft Cocoa** (`{colors.cocoa-soft}`): supporting paragraphs, address line, review source, footer.
- **Cocoa Night** (`{colors.cocoa-night}`): the ground under every photo and video.
- **Hairline** (`{colors.hairline}`): 1px borders on the quick-action bar, menu popover and items, footer. A cocoa tint, never grey.

### Named Rules
**The One Green Rule.** Green is the only hue. It marks the way (twine), the action (button) and the label (stamp); it is never a heading colour and never washes a whole section. Light greens carry fills and stripes, the deep green carries anything read as text or thin line on white.
**The Bare Ground Rule.** Text sits on white or on a media background. It never sits on a tinted or translucent box.
**The Refinement Rule.** Refinement over decoration. Restraint, white space and thin rules (1px hairlines, a 2px cocoa rule above reviews) carry the design; add space or remove an element before adding an ornament, fill or effect.

## Typography

**Display Font:** Bodoni Moda (with Bodoni 72, Didot, Times New Roman, serif), self-hosted variable, weight 400 to 900, optical size 6 to 96
**Body and UI Font:** Hanken Grotesk (with system-ui, sans-serif), self-hosted variable 100 to 900

**Character:** Bodoni Moda is an elegant, high-contrast didone, set at medium weight (500) with tight tracking; Hanken is plain and readable. The serif speaks in headlines, quotes and the address; the sans explains and does every functional job.

### Hierarchy
- **Display** (500, clamp(2.8rem, 13vw, 5.8rem), 1.04, -0.02em): the hero h1 and the scene titles (Pronto da gustare, Coppe, Mono porzione, Torte, Orari). The long ordering title ("Fresco in ogni momento della giornata") is clamp(2.2rem, 9.5vw, 4.2rem), or clamp(2rem, 8vw, 3.4rem) on viewports up to 720px tall. Optical size is fixed by hand: `opsz` 6, the minimum, at every size (automatic optical sizing is off).
- **Headline** (500, clamp(2.4rem, 11vw, 4.8rem), 1.04, -0.02em): Recensioni and Dove ci trovi. Same opsz as Display.
- **Title** (Bodoni Moda 500, 1.5rem, 1.3, -0.01em, `opsz` 6): review quotes.
- **Address** (Bodoni Moda 500, clamp(1.6rem, 7vw, 2.6rem), 1.15, -0.01em, `opsz` 6): the address in Dove ci trovi.
- **Body** (Hanken 400, 1.0625rem, 1.55; 1.125rem from 760px): paragraphs in Soft Cocoa, capped at 36ch.
- **Button / nav / menu** (Hanken 700, 1rem, 0.01em; header buttons 0.95rem, menu rows 1.05rem; desktop nav links 600): all functional text.
- **Label** (Hanken 800, 0.8rem, 0.1em tracking, uppercase): stamps only. Review source is Hanken 700, 0.9rem, 0.08em, uppercase.

### Named Rules
**The Two-Voice Rule.** Bodoni Moda for headlines, review quotes and the address only; Hanken Grotesk for everything functional (buttons, nav, menu, stamps, paragraphs, links, footer). Do not swap them.
**The Low Optical Size Rule.** Keep Bodoni Moda `opsz` at its minimum, 6, for headlines, quotes and the address, at every size and viewport. A higher optical size thins the hairlines until they vanish (the bar of the "e" disappears). This was tested; do not raise it.

## Layout

Mobile-first, designed at 390px. A fixed 6px twine column sits at the left edge; every content block pads left by twine width plus gutter (clamp(18px, 5vw, 40px)), so type never touches the twine. From 1100px every scene uses a 56px side padding. Scenes pad 92px at the top (the 68px header zone plus 24px) and 72px at the bottom: 96px from 760px wide, 40px on narrower viewports up to 720px tall, always 108px when the scene has media.

The page is a deck of nine full-screen scenes (height var(--vh): 100dvh with a 100vh fallback), each pinned with position sticky and followed by a 60vh runway spacer (none after the hero, which only fades, nor after Dove ci trovi, which ends the page). Odd scenes (hero, Coppe, Torte, ordering, Dove ci trovi) align left; even scenes (Pronto da gustare, Mono porzione, Orari, Recensioni) align right and mirror text. Content is vertically centred (bottom-aligned when the scene has media). Orari and ordering are separate scenes. Every scene is built from two flex boxes stacked with no margin between them: the title box (`.scene__title`) and the subtitle box (`.scene__sub`), which holds everything that is not the title (stamp, text, buttons, reviews, contacts). Mono porzione has a title box only. When the subtitle opens with a stamp, 18px of padding inside its box keeps the tilted stamp off the title's descenders; the hero subtitle has the same kind of inner padding (14 to 28px). Content width is capped at 560px. Reviews are a horizontal scroll-snap row on phones (78vw columns, max 300px) and four equal columns from 760px. Below 560px, action buttons stretch full width. Tap targets are 44px or taller.

## Elevation & Depth

Depth is paper-stacking, not floating. The page itself is flat white. Sheets are pinned (position sticky, top 0) and overlap, with a 22px round on their top corners, a 1px inner hairline on the top edge and a 44px soft cocoa gradient (14% to transparent) just under that edge so each sheet reads as laid over the last.

### Shadow Vocabulary
- **Sheet edge** (`linear-gradient(rgba(43,31,25,0.14), transparent)`, 44px): top of every sheet.
- **Rope lift** (`box-shadow: 0 2px 4px rgba(43,31,25,0.2)`): under the rope divider.
- **Green button** (`0 8px 16px -8px rgba(31,122,71,0.5)`, `0 12px 20px -8px rgba(31,122,71,0.6)` on hover): only on primary buttons.
- **Menu drop** (`0 16px 32px -12px rgba(43,31,25,0.35)`): the mobile menu popover only.

### Named Rules
**The Flat Ground Rule.** Nothing but sheets, rope, the primary button and the menu casts a shadow. Shadows are soft, cocoa-tinted and offset downward, never hard or black.

## Shapes

Sharp-ish and practical. Buttons and menu toggle have 10px corners; stamps 5px; sheets 22px on the top corners only. Everything else is rectangular and ruled: 1px hairlines for the quick-action bar and menu items, 2px cocoa rule above each review, 2px borders on outline buttons and stamps. Stamps are tilted -2.5deg. The twine and rope use a repeating green-white diagonal stripe at -58deg (4px bands on the twine, 5px on the rope, 10px tall).

## Components

### Buttons
- **Shape:** 10px corners, 52px tall (48px in the quick-action bar), 22px side padding, Hanken 700 at 1rem, 2px border.
- **Primary (`.btn--primary`):** Meadow Green fill, Cocoa Ink type, soft green shadow. One per view. Hover: Pressed green, lifts 2px. Active: returns and scales to 0.98.
- **Ghost (secondary):** transparent, cocoa 2px outline and type; hover fills with Cocoa Ink and white type. On media backgrounds the outline and type turn white and the hover fills white.
- **Icon:** 52px square (48px in the dock), used for the phone action.

### Header bar
Completely transparent fixed header: no background, no blur, no border. The logo sits in the centre; on phones and tablets (below 1000px) a "Menu" outline button is on the right; from 1000px the four section links sit on the left and an outlined "Ordina a casa" button on the right. A soft white glow (text-shadow and drop-shadow, not a fill) keeps logo and controls legible over the white page; over a photo (`html.on-media`) logo and controls turn white with a soft cocoa glow. It is hidden at rest and wakes on movement (scroll, wheel, touch, pointer, keyboard): it fades in with a 10px drop, stays 1 second after the last movement, then dissolves again; it stays while hovered, focused or while the phone menu is open, and is always visible without JavaScript. Only opacity and transform animate, and under reduced motion it only fades. The "Menu" button opens a hairline-bordered popover with 52px rows and a green order row.

### Quick-action bar
Fixed bottom white bar (96% opacity, hairline above) with a green primary map button and an icon phone button. Slides up halfway through the hero fade and leaves when the Dove ci trovi section appears.

### Stamp (signature)
Small uppercase Hanken 800 label (0.8rem, 0.1em) in Stamp Green with a 2px border, 5px corners, tilted -2.5deg. Carries a real fact ("I gusti cambiano in base al periodo", "Per ogni occasione"). White on media backgrounds.

### Twine and rope (signature)
A fixed left-edge twine whose green-white fill grows with scroll progress (minimum 88px, so it shows at scroll 0). Rope is a 10px full-width stripe in two places only: before Recensioni and before Dove ci trovi.

### Review column
A top 2px cocoa rule, five Stamp Green stars, a Bodoni Moda quote (500, 1.5rem) and an uppercase source line, all on white. No box, no fill.

### Media stage
Every scene carries a full-bleed photo or video from `assets/media/manifest.json`. The stage ground becomes Cocoa Night (`#1b130f`) and all type turns white, stars go Meadow Green, ghost buttons go white. The picture lives in `.stage__shot`: 50% opacity and 1.1 scale on entry, 100% and 1.0 when the runway completes, both pure functions of `--p`, so the photo lights up as the title leaves it. Two cocoa veils keep type legible: the bottom one lightens with `--p` (0.8 to 0.25) as the subtitle fades, the top one deepens (0.35 to 0.7) as the title arrives. The hero is always at 100%; Dove ci trovi stays at 60% because its contacts never leave. Content is bottom-aligned. Portrait files serve portrait viewports and `wide` crops serve landscape ones; the portrait hero video takes the right 62% on landscape screens and melts into the ground. Photos load shortly before their scene; the video pauses once the hero is gone, and is skipped under reduced motion or data saver (its poster stays). Under reduced motion photos hold at 70%.

Without a manifest entry a scene falls back to the white page.

### Motion
Three things move, each with one rule.

**Scroll scenes (scrubbed, no clock).** Each scene gets a progress `--p` from 0 to 1, written by js/main.js as `p = progressAt(scrollY, start, runway) = clamp((scrollY - start) / runway, 0, 1)`. `start` is where the scene pins and `runway` is the height of the spacer after it (60vh). `p` is a pure function of the single linear scroll depth: it holds no state and never reads time, velocity, the size or count of individual scroll events, or inertia. The animation is therefore mirrored (reverse scrolling retraces the same values) and independent of how the user scrolls. CSS reads `--p`: the title box (`.scene__title[data-title]`) translates and scales from its natural position to a fixed corner, top-left in odd scenes and top-right in even scenes (8px under the 68px header zone, scaled to a 26px type size on phones and 34px from 760px, transform-origin at the corner); the subtitle box fades out twice as fast as the title moves, with `opacity = 1 - 2p` (gone at p = 0.5, half the runway), and stops taking clicks past p = 0.25 (keyboard focus on a faded subtitle returns to the start of its scene); the photo's opacity is `0.5 + 0.5 * p` and its scale `1.1 - 0.1 * p`. Nothing driven by `--p` has a transition or animation. When `p` reaches 1 the next scene scrolls in. Geometry is measured on load, resize, font-ready and media-load, never during scrolling. **First scene exception:** the hero has no runway: its title never moves or scales (`p` stays 0) and its only scroll animation is a fade that starts at scroll 0. It is not covered by the second scene. In the transit stretch (a `.fade-gap` of one viewport height) the second scene is already pinned at the top beneath it and the hero fades out with `opacity = 1 - f`, `f = progressAt(scrollY, 0, fade-gap height)`, then is hidden (`is-gone`) at f = 1; the two texts never overlap, because the hero's is gone at f = 0.5 and the second scene's appears from there; scrolling back up retraces the same values (a fade, never a slide). The second scene has square top corners and no top shadow, and the rope that used to mark that edge is gone. Every other transition keeps the covering sheet. **Last scene exception:** Dove ci trovi has no runway and nothing follows it, so the maximum `scrollY` is exactly the point where it is presented: scrolling down stops there, the real scroll and the global `--progress` (1) together. Its title and contacts stay put, elastic overscroll is off there (`html.at-end`), and the footer sits inside that last screen (hidden on viewports up to 660px tall, where it would crowd the contacts). There is no CSS scroll-snap. Instead, scrolling is free inside a runway (it drives the titles), and in the transit stretch where one scene covers the next, a stop settles to the nearest rest point (end of the previous runway, p = 1, or start of the next, p = 0) via `window.scrollTo` after 140ms without scrolling and never while a finger is down; the page end is itself a rest point. Because it is a real scroll, `scrollY`, the twine value and `--p` stay in one-to-one correspondence with what is on screen. Under `prefers-reduced-motion: reduce` the runways collapse to 0 and the titles stay put.

**Hero headline swap (timed).** Two lines take turns in the same place: "Il gelato per noi", then "La ricerca dell’eccellenza". 9s cycle, 4.5s each; a line leaves completely (fade, 0.22em rise, 8px blur) before the other enters, both share one grid cell so nothing below shifts, and it pauses once the hero is gone. Under reduced motion both lines are shown, stacked.

**Block unfold (timed, once per scene).** Blocks open by clip-path from the top with an 18px rise, 0.9s on `cubic-bezier(0.16, 1, 0.3, 1)` (hero 1s with a 0.25s delay), when their scene is about to enter (0.8 viewport heights before its pin; the second scene opens halfway through the hero fade). The clip only closes from below: its top and side edges sit a full viewport outside the panel, so a title that starts rising before the unfold ends is never cut; the clip-path is removed when it ends. Twine fill tracks scroll; scenes overlap by sticky positioning.

## Do's and Don'ts

### Do:
- **Do** pursue a highly refined look: restraint, white space and thin rules before any decoration.
- **Do** set headlines, review quotes and the address in Bodoni Moda 500 with a low optical size; set everything functional in Hanken Grotesk.
- **Do** set type directly on white (#ffffff) in Cocoa Ink (#2b1f19), with Soft Cocoa (#5a463c) for supporting text.
- **Do** separate things with hairline rules and ruled columns.
- **Do** use Meadow Green (#8fd6a6) for fills with Cocoa Ink type, Twine Green (#66c184) for stripes, and Stamp Green (#1f7a47) for green text, lines and icons.
- **Do** keep one green primary button per view, paired with a cocoa ghost button.
- **Do** put photos and video behind a whole section under the dark gradient and turn its type white.
- **Do** use `cubic-bezier(0.16, 1, 0.3, 1)` and honour `prefers-reduced-motion`.
- **Do** keep unknown facts (hours, prices) as honest reserved text.

### Don't:
- **Don't** use Bodoni Moda for buttons, nav, menu, stamps or paragraphs, and don't raise its optical size or weight above what the build uses (hairlines vanish).
- **Don't** add ornament, fills, heavy weights or effects to compensate for white space; refinement is the point.
- **Don't** wrap content in cards, panels, tinted or translucent boxes.
- **Don't** use blue, pink, pastel or cream grounds, or a centred hero over three cards.
- **Don't** put white type on the light green fills, and don't use green for headings or wash a section in green.
- **Don't** use hard-offset or black shadows.
- **Don't** frame photos in boxes; they run full-bleed behind the section.
