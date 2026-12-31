---
name: R RICH
description: Affordable-luxury body care storefront coloured from the amber bottle and the black-gold label.
colors:
  cream: "#efe9df"
  paper: "#f8f5f0"
  white: "#ffffff"
  amber: "#3b2414"
  amber-glass: "#9a531a"
  ink: "#161311"
  gold: "#c9951c"
  gold-deep: "#8f650b"
  gold-hi: "#e6bd62"
  lavender: "#8b80b6"
  text: "#221a14"
  muted: "#65564a"
  on-dark: "#f3ebdf"
  on-dark-muted: "#d2c3b0"
  line: "rgba(34, 26, 20, 0.14)"
  line-dark: "rgba(243, 235, 223, 0.18)"
  error: "#b5391b"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 6.8vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 3.3vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.02em"
  body:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)"
    fontWeight: 700
    lineHeight: 1.35
  label:
    fontFamily: "Mulish, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  badge: "3px"
  card: "6px"
  popup: "10px"
  pill: "999px"
spacing:
  gap: "20px"
  gutter: "clamp(18px, 4vw, 56px)"
  band: "clamp(56px, 8vw, 104px)"
  wrap: "1320px"
components:
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "48px"
  button-dark-hover:
    backgroundColor: "{colors.amber}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
  round-arrow:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.pill}"
    size: "40px"
  round-arrow-hover:
    backgroundColor: "{colors.amber}"
  price-pill:
    backgroundColor: "transparent"
    textColor: "{colors.gold-hi}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.badge}"
    padding: "5px 8px"
  badge-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "5px 8px"
  product-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "16px 16px 18px"
  input-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  announce-bar:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-dark}"
    height: "38px"
---

# Design System: R RICH

## Overview

**Creative North Star: "The Bottle on the Shelf"**

A light retail storefront modelled on the reference site the client asked for, painted entirely from the Libre Ombre packaging. The page ground is a warm cream; the sections alternate between that cream and full-width bands in bottle amber-brown and label black, so scrolling the homepage feels like turning the bottle in the hand: glass, label, glass. Gold is the foil on the label, so it shows up where foil would: prices, badges, thin rules and the active state of small controls. Lavender is the one note colour, borrowed from the scent, and it lives only where the scent is explained and on the journal covers.

The density is retail: condensed bold caps headings that stack tight, a friendly humanist sans for everything a shopper reads, white product surfaces with small square badges, and pill-shaped buttons with round arrow controls. Photography is the real bottle, cut out and set on its band with a soft drop shadow, never a stock lifestyle scene. Motion is slow and eased (one long ease-out curve everywhere), and every animation collapses under reduced motion.

The old dark aurora landing page is the confirmed anti-reference: no dark-mode-everywhere, no glow fields, no gradients as identity.

**Key Characteristics:**
- Cream ground, amber and ink full-bleed bands, white product surfaces.
- Gold as foil: prices, badges, rules, active dots. Never a field.
- Barlow Condensed caps for headings, Mulish for reading and controls.
- Pills for actions, circles for arrows, 6px corners for surfaces, 3px for badges.
- The real bottle is the hero image on every band that needs one.

## Colors

Packaging-derived: amber glass, black label, gold foil, on a cream that reads as paper rather than white.

### Primary
- **Bottle Amber** (amber): the brand colour. Announcement bar, footer, the story and video bands, slide 1, dark-button hover, round-arrow hover, scrollbar and `theme-color`. Text on it is always on-dark cream.
- **Label Black** (ink): the second band colour (ink bands, marquee, slide 2), the primary dark button, the round arrow buttons, the first badge and before/after labels.

### Secondary
- **Label Foil Gold** (gold): prices and price-adjacent marks, the second badge, the cart count, link underlines, the before/after divider and handle, active hotspots, star ratings, focus outlines. Always a mark, rule or small chip.
- **Foil Highlight** (gold-hi): the gold that sits on dark bands: the hero price pill, text selection, light-button hover.
- **Foil Shadow** (gold-deep): gold that must sit on cream with enough contrast, used for the demo labels and the text caret.

### Tertiary
- **Lavender Note** (lavender): the scent colour. The notes panel (mixed into ink with `color-mix`) and the single 4px rule under the heading block in the ink scent section, and the lavender journal cover. The note dots carry their own scent colours from product data (lavender, warm amber, vanilla) through a local variable.
- **Amber Glass Light** (amber-glass): the lit edge of the bottle; link hover and the "verified" line in review cards.

### Neutral
- **Cream Ground** (cream): page background, cream bands, nav and quantity hover fill.
- **Paper** (paper): alternate light band (reviews, journal), cart drawer, idle form fields.
- **White** (white): header, product cards, feature panels, image frames, review cards, inputs.
- **Warm Ink Text** (text) and **Muted Umber** (muted): body text and secondary copy on light grounds.
- **On-Dark Cream** (on-dark) and **On-Dark Muted** (on-dark-muted): text on amber and ink bands.
- **Rule** (line) and **Rule on Dark** (line-dark): 1px hairlines between list rows, spec rows, header and drawer sections.
- **Error** (error): invalid field borders and error text on light grounds.

### Named Rules
**The Foil Rule.** Gold appears only as foil would on the label: prices, badges, thin rules, underlines, small active indicators. It is never a background field, never a band, never body text.

Known divergence in the current build, not part of the system: homepage slide 3 uses a full gold gradient field, and the marquee sets its words in foil highlight on ink. Both break the Foil Rule and should move back to amber or ink grounds.

**The One Note Rule.** Lavender is the only colour outside the packaging, and it belongs to the scent. Use it in the scent section and on scent-led journal covers; nowhere else.

**The Bottle Bands Rule.** Full-width colour bands are amber or ink, alternating with cream or paper. A band never uses a third hue.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), weights 600/700
**Body Font:** Mulish (with system-ui, sans-serif), weights 400 to 800

**Character:** Tall condensed caps that stack like label type, against a rounded, warm humanist sans that keeps the shop approachable. All headings are uppercase, balanced, and tightly leaded.

### Hierarchy
- **Display** (700, clamp(3rem, 6.8vw, 6rem), 0.9): slideshow headlines, max 11ch. The video band uses a larger step (clamp(3.4rem, 9vw, 6rem)).
- **Page** (700, clamp(2.4rem, 5vw, 4rem), 0.98): page titles on catalog, product, cart, journal.
- **Headline** (700, clamp(1.9rem, 3.3vw, 2.9rem), 0.98): section headings on every band.
- **Title** (700, 1.25rem, 0.02em tracking): footer column heads, card and drawer titles, icon-list items; accordion summaries and scent note names use the same face at 1.2 to 1.35rem.
- **Lede** (Mulish 700, clamp(1.15rem, 1.6vw, 1.35rem), 1.35): the one bold sentence under a section heading.
- **Body** (Mulish 400, 16px, 1.6): reading text, held to 44 to 68ch depending on context; article prose at 1.1rem / 1.75.
- **Label** (Mulish 800, 0.76 to 0.86rem, 0.06 to 0.08em, uppercase): buttons, nav links, announcement text, spec terms, dates.

### Named Rules
**The Two Voices Rule.** The condensed face speaks in caps and only for headings and names; anything a shopper reads as a sentence, a price or a control is Mulish.

**The Tabular Price Rule.** Every price, size, BPOM number and cart count is set with tabular numerals, weight 800.

## Layout

A centred container (1320px max) with fluid gutters (clamp(18px, 4vw, 56px)). The page is a stack of full-width bands, each padded clamp(56px, 8vw, 104px) top and bottom, alternating cream/paper with amber/ink. Inside a band, a section head row puts the headline left and a link or label right. Media-and-copy sections are two-column grids (roughly 1:1 to 1.15:1) with clamp gaps up to 96px, collapsing to one column at 860px with the image first. Product grids are 4 columns with 20px gaps, 3 at 1024px, 2 (12px gaps) at 860px. The homepage best-seller block is a horizontal snap rail once there are three products and a card-plus-feature spread while there is one.

Breakpoints: 1024px (grids thin), 860px (mobile header, single-column splits, sticky buy bar on product pages), 520px (tightest card and footer).

## Elevation & Depth

Mostly flat: depth comes from band colour changes and from white surfaces sitting on cream. Shadows are soft, warm-tinted and reserved for things that lift or float.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 18px 40px -24px rgba(59, 36, 20, 0.45)`): product card on hover, with a 3px rise. At rest the card has only a 1px rule under it.
- **Button lift** (`box-shadow: 0 8px 22px -10px rgba(59, 36, 20, 0.7)`): dark button hover.
- **Bottle drop** (`filter: drop-shadow(0 40px 40px rgba(0, 0, 0, 0.45))`): cut-out bottle photography on bands.
- **Floating panel** (`box-shadow: 0 30px 60px -20px rgba(22, 19, 17, 0.5)`): newsletter popup.

### Named Rules
**The Lift-On-Intent Rule.** Surfaces are flat at rest. Shadows appear on hover, on floating layers, or under the bottle; never as a resting border substitute.

## Shapes

Three corner families with fixed jobs. Actions are fully round: pill buttons, pill inputs, the price pill, the quantity stepper, and circular 40px arrow buttons. Surfaces (cards, image frames, panels, covers) take a small 6px corner. Badges and status labels are near-square at 3px. The product line tag on a card is a half-pill flush to the right edge. Hairline 1px rules divide list rows; 1.5px strokes define outlined controls.

## Components

### Buttons
- **Shape:** pill (999px), 48px tall (40px small, 52px on the product page).
- **Dark:** ink fill, on-dark text, uppercase Mulish 800 label; hover shifts to bottle amber with a soft warm lift; active nudges down 1px.
- **Light:** white fill on dark bands; hover takes the foil highlight.
- **Outline:** 1.5px ink stroke, fills ink on hover. Used for card add-to-cart and secondary actions.
- **Round arrow:** 40px ink circle with a line arrow; hover goes amber and scales 1.06. On dark bands it becomes a transparent circle with a currentColor stroke.
- **Price pill:** transparent pill outlined and lettered in foil highlight, sitting beside the add-to-cart button on dark slides.

### Badges
- **Style:** square 3px chips, 0.66rem uppercase 800. The first is ink, the second gold with ink text. Top-left on product media, or inline above a product title.

### Cards / Containers
- **Product card:** white, 6px corners, square media well with the bottle contained and padded; hover crossfades front to back label and lifts. Body holds name, tabular price, and a full-width outline add button.
- **Feature panel / review card / image frame:** white on cream, 6px corners, generous clamp padding; review cards carry a 1px rule.
- **Journal cover:** a typographic tile (4:3, or 16:7 large) in lavender, amber or ink with the RR mark top-left and two or three stacked condensed-caps words bottom-left; on lavender all words are ink; on amber and ink the last word drops to on-dark muted. Covers carry no gold display type; the small RR mark is the only foil.

### Inputs / Fields
- **Pill input:** white, 1.5px rule stroke, 44px; focus darkens the stroke to ink (gold in the footer newsletter).
- **Block field:** paper fill, 6px corners, 1.5px rule stroke; focus turns white with an ink stroke; invalid takes the error colour.

### Navigation
- **Header:** sticky white bar, 72px (62px mobile), logo left, centred uppercase nav in pills that fill cream on hover, the current page underlined in gold. Search, account and cart icons right; the cart count is a gold pill. Below 860px the nav becomes a stacked list of condensed caps links.
- **Announcement bar:** 38px bottle-amber strip with rotating uppercase messages and small circular arrow controls.
- **Footer:** bottle-amber band, four columns, on-dark-muted links that whiten and underline on hover.

### Slideshow (signature)
Full-width, viewport-tall carousel of tone bands with the cut-out bottle right and the display headline left. Slides crossfade over 0.9s while copy rises 28px and the bottle rises and unblurs; the dots are short bars whose fill runs for the 7s interval, paused on hover or focus.

### Scent notes (signature)
A list of scent notes, each a coloured dot with a soft ring, a condensed-caps note name and a one-line description. In the ink scent section the heading takes one 4px lavender rule under the whole block (fit to its width, 16px below the text) and the list sits in a lavender-tinted panel; a compact variant sits on light grounds.

### Demo label
A dashed 1px gold-deep (gold-hi on dark) outline tag, 0.7rem uppercase, marking any sample content, unconnected form or placeholder slot. Required wherever invented proof or demo behaviour appears.

## Do's and Don'ts

### Do:
- **Do** build pages as alternating full-width bands: cream or paper, then amber or ink.
- **Do** keep gold to prices, badges, rules, underlines and small active states (The Foil Rule).
- **Do** keep lavender to the scent section and journal covers (The One Note Rule).
- **Do** set every heading in Barlow Condensed 700 uppercase and every sentence, price and control in Mulish.
- **Do** use pills for actions, 40px circles for arrows, 6px corners for surfaces, 3px for badges.
- **Do** show the real cut-out bottle with the bottle drop shadow rather than generic imagery.
- **Do** mark sample reviews, articles and unconnected flows with the dashed demo label.
- **Do** ease every transition on `cubic-bezier(0.16, 1, 0.3, 1)` and let reduced motion cancel it.

### Don't:
- **Don't** return to the dark aurora landing page: no all-dark pages, glow fields or gradient-as-identity.
- **Don't** fill a band, card or slide with gold.
- **Don't** introduce a band colour beyond amber and ink, or a second accent beside lavender.
- **Don't** use hard offset shadows; lift is soft, warm and blurred.
- **Don't** set headings in the body face or body copy in the condensed face.
