---
name: Cremeria della Rocca
description: "Artisan gelateria in Lugo, highly refined: full-screen photographs that light up on scroll, white Bodoni titles set straight on them, green-white baker's twine and rubber stamps."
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
  button-ghost-on-media:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 22px"
  button-ghost-on-media-hover:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.cocoa-ink}"
  stamp-on-media:
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "0.55em 0.7em 0.5em"
  review-column-on-media:
    textColor: "{colors.paper-white}"
    typography: "{typography.title}"
    padding: "18px 0 0"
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

**Creative North Star: "Lights Up on the Counter"**

Nine full-screen scenes, one product or one fact each. A scene arrives in half-light: a photograph over dark cocoa, a large white Bodoni title and a few lines beneath it. As the visitor scrolls, the words clear out of the way and the picture lights up, like the lamp coming on over the counter. The gelato is the star; type introduces it and then steps aside.

The register is highly refined: restraint, thin rules, calm motion, one accent colour. There are no cards and no panels. Type sits straight on the photograph, held legible by soft cocoa veils that belong to the whole scene, never by a box around the words. Green-white baker's twine down the left edge, two rope dividers and tilted rubber stamps carry the pastry-shop character.

The white page is the resting state of the system. A scene with no photo falls back to cocoa type on white, and white remains the ground of the quick-action bar and the phone menu.

**Key Characteristics:**
- Full-screen photographs and one video over a dark cocoa ground, with white type.
- Every scene is two touching boxes: title and subtitle.
- Titles rise to a corner while subtitles fade and the photo lights up, all driven by scroll position alone.
- Oversized Bodoni Moda at medium weight against a quiet grotesque for everything functional.
- One light green for the action, the twine, the rope and the stars.
- Hairlines and ruled columns instead of boxes.

## Colors

One light green against warm cocoa and white; no secondary hue. Colour variety comes from the food.

### Primary
- **Meadow Green** (`{colors.green}`): fills. The primary button, the order entry in the phone menu, text selection, and review stars over a photo. Type on it is Cocoa Ink, never white.
- **Meadow Green, Pressed** (`{colors.green-deep}`): hover state of green fills.
- **Twine Green** (`{colors.green-line}`): the stripes of twine and rope, and the scrollbar thumb.
- **Stamp Green** (`{colors.green-text}`): green as text or thin line on white only: stamps, stars, map pin and focus ring in a scene without a photo.

### Neutral
- **Cocoa Night** (`{colors.cocoa-night}`): the ground under every photo and video, and the scrollbar track over them. A slightly darker cocoa (rgb 20 12 8) makes the veils.
- **Paper White** (`{colors.paper-white}`): all type, outlines, stamps and focus rings over photos (supporting text at 92%, footer at 85%); the ground of the quick-action bar (96% opacity), of the phone menu and of any scene without a photo.
- **Cocoa Ink** (`{colors.cocoa-ink}`): type on green and on white, and outlines on white.
- **Soft Cocoa** (`{colors.cocoa-soft}`): supporting text on white.
- **Hairline** (`{colors.hairline}`): 1px borders on white (quick-action bar, menu). Over a photo the footer hairline is white at 28%.

### Named Rules
**The One Green Rule.** Green is the only interface hue. It marks the way (twine, rope), the action (button) and the stars; it is never a heading colour and never washes a scene.
**The Bare Ground Rule.** Text sits on the photograph or on white. It never sits on a tinted, translucent or blurred box.
**The Refinement Rule.** Add space or remove an element before adding an ornament, fill or effect.

## Typography

**Display Font:** Bodoni Moda (with Bodoni 72, Didot, Times New Roman, serif), self-hosted variable, weight 400 to 900, optical size 6 to 96
**Body and UI Font:** Hanken Grotesk (with system-ui, sans-serif), self-hosted variable 100 to 900

**Character:** Bodoni Moda is an elegant, high-contrast didone, set at medium weight with tight tracking; Hanken is plain and readable. The serif speaks in headlines, quotes and the address; the sans does every functional job.

### Hierarchy
- **Display** (500, clamp(2.8rem, 13vw, 5.8rem), 1.04): the hero headline and the titles Pronto da gustare, Coppe, Mono porzione, Torte, Orari. The long ordering title is smaller, clamp(2.2rem, 9.5vw, 4.2rem), or clamp(2rem, 8vw, 3.4rem) on viewports up to 720px tall.
- **Headline** (500, clamp(2.4rem, 11vw, 4.8rem), 1.04): I nostri clienti dicono, Dove ci trovi.
- **Title** (500, 1.5rem, 1.3): review quotes.
- **Address** (500, clamp(1.6rem, 7vw, 2.6rem), 1.15): the address in Dove ci trovi.
- **Body** (Hanken 400, 1.0625rem, 1.55; 1.125rem from 760px): paragraphs, capped at 36ch. The hero address line is Hanken 700 at 1.1rem.
- **Button** (Hanken 700, 1rem, 0.01em): buttons. Header controls 0.95rem, menu rows 1.05rem, desktop nav links 600 at 0.95rem.
- **Label** (Hanken 800, 0.8rem, 0.1em, uppercase): stamps only. Review sources are Hanken 700, 0.9rem, 0.08em, uppercase.

### Named Rules
**The Two-Voice Rule.** Bodoni Moda for headlines, review quotes and the address only; Hanken Grotesk for everything functional. Do not swap them.
**The Low Optical Size Rule.** Keep Bodoni Moda `opsz` at its minimum, 6, at every size and viewport, with automatic optical sizing off. A higher optical size thins the hairlines until they vanish (the bar of the "e" disappears). This was tested; do not raise it.

## Layout

Mobile-first, designed at 390px. The page is a deck of nine scenes, each exactly one screen tall (100dvh, falling back to 100vh) and pinned while the next one arrives.

### Anatomy of a scene
Every scene, the first included, has the same skeleton:

```
scene                    one screen, pinned
├─ media                 photo or video, full-bleed, behind everything
└─ panel                 flex column, no gap
   ├─ title box          .scene__title  flex; the h1 or h2 only
   └─ subtitle box       .scene__sub    flex column; everything that is not the title
```

- **The two boxes touch.** There is no margin and no gap between them. Any air needed under the title is padding inside the subtitle box: 18px when it opens with a stamp, clamp(14px, 2.2vw, 28px) in the hero, so descenders never hit what follows.
- **Inside the subtitle box** items stack with a 16px gap (18px in the hero, 22px in Dove ci trovi; 10px and 12px on viewports up to 720px tall).
- **Odd scenes align left, even scenes align right.** In even scenes the title, the text and the buttons all align to the right edge; review columns keep left-aligned text.
- **Panel width** is capped at 560px, 720px in the hero, and is unlimited in Recensioni.
- **Position:** the panel sits at the bottom of the scene over a photo, and is vertically centred in a scene without one.

### The nine scenes

| # | Scene | Side | Title box | Subtitle box | Media |
|---|---|---|---|---|---|
| 1 | Hero | left | "Il gelato per noi" / "La ricerca dell’eccellenza", alternating | address line; Vieni a trovarci, Chiama | poured chocolate, video loop |
| 2 | Gelato | right | Pronto da gustare | stamp | cone |
| 3 | Coppe | left | Coppe | stamp | branded cup |
| 4 | Mono porzione | right | Mono porzione | none: title box only | top-down grid |
| 5 | Torte | left | Torte | stamp; one line; phone button | torched meringue roll |
| 6 | Orari | right | Orari | one paragraph; phone button | the artisan at work |
| 7 | Ordering | left | Fresco in ogni momento della giornata | one paragraph; Ordina qui | tub being filled |
| 8 | Recensioni | right | I nostri clienti dicono | four review columns | pink gelato in its tub |
| 9 | Dove ci trovi | left | Dove ci trovi | address; map and two phone buttons; mail, Instagram, Facebook | shop interior |

The footer is not a tenth scene: it sits at the bottom edge of scene 9 and adds no height. It is hidden on viewports up to 660px tall, where it would crowd the contacts.

### Spacing and responsive behaviour
- **Side padding:** the twine width plus the gutter on the left, the gutter on the right; 56px on both sides (plus the twine) from 1100px.
- **Top padding:** 92px, the 68px header zone plus 24px.
- **Bottom padding over a photo:** 108px, clearing the quick-action bar; 92px in Dove ci trovi, 28px there on viewports up to 660px tall. Without a photo: 72px, 96px from 760px wide, 40px on narrower viewports up to 720px tall.
- **Reviews:** a horizontal snap row on phones (columns 78vw, max 300px), four equal columns from 760px.
- **Buttons:** full width below 560px in the hero and in Dove ci trovi. Tap targets are 44px or taller.
- **Header:** the Menu button below 1000px, the full navigation from there up.
- **Known limit:** on a phone held sideways (about 375px tall) the last links of Dove ci trovi fall below the screen edge.

## Elevation & Depth

Depth comes from light and from stacking, not from floating objects. Each scene from the third on slides over the previous one like a laid sheet: 22px round top corners, a 1px inner hairline and a 44px soft cocoa gradient along the top edge. The first two scenes are square and have no edge, because the first dissolves into the second.

Over photos, two cocoa veils span the scene. The bottom one holds the text and lightens from 80% to 25% as the subtitle fades; the top one deepens from 35% to 70% as the title arrives there.

### Shadow Vocabulary
- **Sheet edge** (`linear-gradient(rgba(43,31,25,0.14), transparent)`, 44px): top of scenes 3 to 9.
- **Rope lift** (`box-shadow: 0 2px 4px rgba(43,31,25,0.2)`): under the rope.
- **Twine edge** (`box-shadow: 1px 0 3px rgba(43,31,25,0.25)`): beside the twine.
- **Green button** (`box-shadow: 0 8px 16px -8px rgba(31,122,71,0.5)`, hover `0 12px 20px -8px rgba(31,122,71,0.6)`): primary buttons only.
- **Menu drop** (`box-shadow: 0 16px 32px -12px rgba(43,31,25,0.35)`): the phone menu only.
- **Header glow**: a soft halo behind logo and controls, cocoa over photos and white over white. It serves legibility and is not elevation.

### Named Rules
**The Flat Ground Rule.** Nothing outside this list casts a shadow. Shadows are soft and tinted, never hard or black.

## Shapes

Practical and lightly softened. Buttons and the Menu control have 10px corners, stamps 5px, stacked scenes 22px on the top corners only. Everything else is rectangular and ruled: 1px hairlines on bars and menu rows, a 2px rule above each review, 2px borders on outline buttons and stamps. Stamps are tilted -2.5deg. Twine and rope share a green-white diagonal stripe at -58deg (4px bands on the twine, 5px on the 10px rope).

## Components

### Buttons
- **Shape:** 10px corners, 52px tall (48px in the quick-action bar, 46px on viewports up to 720px tall), 2px border.
- **Primary:** Meadow Green with Cocoa Ink type and a soft green shadow. Hover deepens the green and lifts 2px; press returns it and scales to 0.98.
- **Ghost:** transparent with a 2px outline. White over photos, filling white with cocoa type on hover; cocoa on white, filling cocoa with white type on hover.
- **Icon:** square, for the phone action in the quick-action bar.
- **Focus:** a 3px ring offset by 3px, white over photos and Stamp Green on white.

### Header
A transparent fixed header with no background, blur or border. The logo is centred; the Menu control sits on the right below 1000px, and from there up the four section links sit on the left with an outlined "Ordina a casa" on the right. Over photos logo and controls are white; over white the logo keeps its brown and the controls are cocoa. The Menu control opens a white popover with 52px rows and a green order row.

### Quick-action bar
A white bar fixed to the bottom edge with a green map button and an outlined phone button. It is present from the middle of the hero fade until Dove ci trovi, where the same actions are already on screen.

### Stamp (signature)
A small uppercase label with a 2px border, tilted -2.5deg. White over photos, Stamp Green on white. It carries a real fact ("I gusti cambiano in base al periodo", "Per ogni occasione") and never decoration.

### Twine and rope (signature)
The twine is a fixed 6px column on the left edge whose stripes grow with the page scroll, never shorter than 88px. The rope is a 10px full-width stripe in two places only: before Recensioni and before Dove ci trovi.

### Review column
A 2px rule, five stars, a Bodoni quote and an uppercase source. Over photos the rule and type are white and the stars Meadow Green. No box, no fill.

### Media
- **Source:** `assets/media/manifest.json` assigns an image, an optional landscape crop, an optional video and the focal point to each scene. Portrait files serve portrait screens, landscape crops serve landscape ones.
- **Hero video:** a silent 3.9s seamless loop. On landscape screens it fills the right 62% and melts into the cocoa ground on its left.
- **Loading:** the hero image loads first, the others shortly before their scene; each fades in over 0.9s.
- **Fallbacks:** the video is skipped under reduced motion or data saver and its still image stays; it pauses once the hero is gone. A scene with no manifest entry becomes the white page.

### Motion: driven by scroll
These have no clock. Each value is a pure function of the scroll position (`progressAt` in js/main.js), so scrolling back retraces it exactly and the speed or size of a scroll gesture changes nothing. None of them has a transition.

`p` is a scene's progress, from 0 when it is pinned to 1 after its runway, a 60vh stretch of scroll. `f` is the hero fade, from 0 at the top of the page to 1 one screen later.

| Animation | Where | What happens |
|---|---|---|
| Title rise | scenes 2 to 8 | The title box moves from its place to a corner 8px below the header zone, top left in odd scenes and top right in even ones, shrinking to 26px type (34px from 760px). Complete at p = 1. |
| Subtitle fade | scenes 2 to 8 | The subtitle box fades at double speed, opacity 1 - 2p: gone at p = 0.5, after 30vh. It stops taking clicks past p = 0.25; keyboard focus on it returns to the start of the scene. |
| Photo lights up | scenes 2 to 8 | Opacity 0.5 to 1 and scale 1.1 to 1, while the veils shift from bottom to top. |
| Hero fade | scene 1 | The hero stays still and dissolves, opacity 1 - f, over the second scene already waiting beneath. Its text is gone at f = 0.5 and the second scene's text appears from there, so the two never overlap. |
| Twine | whole page | Grows with the global scroll progress, 0 to 1. |

**Scene by scene:** the hero has no runway, so its title never moves and its video is at full strength from the start. Scenes 2 to 8 follow the full pattern, and each of scenes 3 to 9 slides over the one before. Dove ci trovi has no runway either: title and contacts stay put over a photo held at 60%.

**End of page:** nothing follows Dove ci trovi, so the scroll and the global progress both end exactly where it is presented. Elastic overscroll is off there.

**Settling:** scrolling is free inside a runway. If it stops between two scenes, after 140ms the page scrolls to the nearer resting point: the end of one runway or the start of the next scene. It never does so while a finger is down, and it is a real scroll, so every value above stays true. There is no CSS scroll-snap.

### Motion: driven by time
All use `cubic-bezier(0.16, 1, 0.3, 1)` unless noted.

| Animation | Where | What happens |
|---|---|---|
| Headline swap | scene 1 | The two lines take turns in the same place, 4.5s each in a 9s loop. One leaves completely (fade, 0.22em rise, 8px blur) before the other enters; both share one cell, so nothing below shifts. Pauses once the hero is gone. |
| Unfold | every scene, once | The panel opens downwards with an 18px rise in 0.9s (hero 1s after 0.25s), when its scene is 0.8 screens away; the second scene's opens halfway through the hero fade. It is clipped only from below, so a title already rising is never cut. |
| Header | whole page | Appears on scroll, touch, pointer or key, fades in 0.45s with a 10px drop, and leaves 1s after the last movement. Stays while hovered, focused or with the menu open. |
| Quick-action bar | scenes 2 to 8 | Slides up in 0.55s. |
| Photo load | every scene, once | 0.9s fade, plain ease. |
| Button feedback | buttons | 0.25s lift, 0.2s colour. |

### Motion: reduced
Under `prefers-reduced-motion: reduce` runways collapse to nothing, so titles and subtitles stay put and visible; photos hold at 70% (60% in Dove ci trovi); the two hero lines are shown together, stacked; the video is replaced by its still image; the unfold is off; the header only fades; the page settles without gliding. The hero fade remains, since it is a dissolve and not a movement.

## Do's and Don'ts

### Do:
- **Do** build every new scene from a title box and a subtitle box that touch, and alternate its side with the previous one.
- **Do** set white type straight on the photograph and let the scene's veils carry legibility.
- **Do** choose photos with one clear subject and a quiet background, and set a focal point for both portrait and landscape.
- **Do** set headlines, review quotes and the address in Bodoni Moda 500 at `opsz` 6, and everything functional in Hanken Grotesk.
- **Do** use Meadow Green fills with Cocoa Ink type, and Stamp Green only on white.
- **Do** keep at most one green button inside a scene.
- **Do** drive any new scroll animation from `p`, `f` or the global progress, with no transition on it.
- **Do** give every animation a reduced-motion state.
- **Do** keep unknown facts (hours, prices) as honest reserved text.

### Don't:
- **Don't** wrap content in cards, panels, tinted, translucent or blurred boxes.
- **Don't** put a margin or gap between the title box and the subtitle box; use padding inside the subtitle box.
- **Don't** frame photos; they run full-bleed behind the scene.
- **Don't** add anything below Dove ci trovi that makes the page scroll further.
- **Don't** add CSS scroll-snap, or motion that reads time or gesture speed, to the scroll scenes.
- **Don't** use Bodoni Moda for buttons, navigation, stamps or paragraphs, and don't raise its optical size.
- **Don't** put white type on green, use green for headings or wash a scene in green.
- **Don't** use blue, pink, pastel or cream as an interface ground.
- **Don't** use hard-offset or black shadows.
