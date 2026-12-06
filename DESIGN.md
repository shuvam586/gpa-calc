---
name: gpa-calc
description: Every GPA printed as a plate on warm uncoated stock, registered by crosshairs and signed with a periwinkle seal.
colors:
  sheet: "#faf6f5"
  sheet-neutral: "#f5f4f6"
  sheet-cool: "#eef3ef"
  ink: "#16181a"
  card-stock: "#fdfbfa"
  wash: "#efebe8"
  muted-ink: "#5c5955"
  hairline: "#c9c7c4"
  input-rule: "#8e8b87"
  destructive: "#b3261e"
  seal: "#dcddf3"
  seal-ink: "#3d3f73"
  night-sheet: "#131416"
  night-sheet-neutral: "#121315"
  night-sheet-cool: "#111514"
  paper-text: "#eeeae6"
  night-card: "#17181b"
  night-wash: "#1f2124"
  night-muted: "#a3a09b"
  night-hairline: "#34363a"
  night-input-rule: "#6a6c71"
  night-destructive: "#f2726a"
  night-seal: "#2b2d4d"
  night-seal-ink: "#c9cbf0"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(5.5rem, 30vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\" 1, \"lnum\" 1"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 12vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 8vw, 3rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  dialog-title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
  control:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  seal: "9999px"
spacing:
  gutter-phone: "20px"
  gutter: "32px"
  column-gap: "32px"
  section: "48px"
  control: "44px"
  row: "64px"
  token-bar: "56px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-primary-large:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.wash}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    height: "44px"
  button-ghost-hover:
    backgroundColor: "{colors.wash}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "#ffffff"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    height: "44px"
  input:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "44px"
  plate:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px 20px 28px"
  seal:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.seal-ink}"
    rounded: "{rounded.seal}"
    size: "92px"
  token-bar:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0 20px"
    height: "56px"
  course-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "0 4px"
    height: "64px"
  dialog:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
    width: "448px"
---

# Design System: gpa-calc

## Overview

**Creative North Star: "The Printed Plate"**

Every number this app produces is treated as a plate in a design annual: one figure set at display scale on warm uncoated stock, registered by thin crosshairs at its corners and signed with a single periwinkle seal. The sheet is never flat white; it drifts warm at the base and cooler toward the far corners, as printed paper does under light. Ink is near-black, never pure black, and structure is drawn with 1px hairlines rather than boxes, fills or shadows.

The system is quiet and typographic. One grotesque carries both the giant figures and the body copy; a small tracked mono carries every metric label, column head, token and control. Density is low on the plate and tight in the rows: a CGPA gets the whole upper viewport, while courses are scanned as hairline rows of credits | name | grade. Corners are square everywhere except the seal, which is the one round, coloured object on the sheet.

Light and dark follow the device. Dark mode is an ink sheet with paper-coloured text, the same hairline logic, and a deep periwinkle seal with pale ring text. The system rejects the category's rounded-card dashboard with a blue accent.

**Key Characteristics:**
- Warm uncoated sheet with a two-corner tonal drift (fixed radial gradients).
- One figure per plate at display scale, tabular lining numerals always.
- Crosshair registration marks at plate corners (three or four).
- One periwinkle seal per screen, its text ring turning slowly.
- Square corners, 1px hairlines, no decorative shadow.
- Small mono uppercase labels for metrics, controls and tokens.
- Dot matrix only in empty voids.

## Colors

A warm paper-and-ink palette with exactly one chromatic accent, the periwinkle seal; red appears only for errors and destructive actions.

### Primary
- **Plate Ink** (`ink`): text, filled primary buttons, the 1px outline on secondary buttons, the underline of the active tab, the rule under a semester heading, focus outlines. In dark mode its role is taken by **Paper Text** (`paper-text`).

### Secondary
- **Periwinkle Seal** (`seal`) with **Seal Ink** (`seal-ink`): the seal's disc and its ring text, and text selection. Nothing else. Dark: `night-seal` / `night-seal-ink`.

### Tertiary
- **Proof Red** (`destructive`): delete buttons, invalid field borders, error text and error banners. Dark: `night-destructive`.

### Neutral
- **Warm Sheet** (`sheet`): the page ground and the text on filled buttons. Drifts toward **Neutral Sheet** (`sheet-neutral`, top-right) and **Cool Sheet** (`sheet-cool`, bottom-right). Dark: `night-sheet`, `night-sheet-neutral`, `night-sheet-cool`.
- **Card Stock** (`card-stock`): the plate (at 70% over the sheet), dialogs, popovers, and inputs (at 60%). Dark: `night-card`.
- **Wash** (`wash`): hover fill for ghost and outline buttons and rows (rows at 60%), secondary button fill. Dark: `night-wash`.
- **Muted Ink** (`muted-ink`): secondary text, column heads, inactive tabs, placeholders. Dark: `night-muted`.
- **Hairline** (`hairline`): every divider, plate border, row rule, scrollbar thumb, dot-matrix dots, and the empty-figure dash. Dark: `night-hairline`.
- **Input Rule** (`input-rule`): resting border of inputs and selects, and the dashed border of the guest link. Dark: `night-input-rule`.

### Named Rules
**The One Seal Rule.** The periwinkle is the only accent. It appears on the seal and in text selection, never on buttons, links, tabs or fills.

**The No Pure Black Rule.** Ink is `ink` (`#16181a`) in light and the sheet is `night-sheet` in dark; neither theme uses `#000` or `#fff` as a surface or text colour (the one `#fff` is text on a light-mode destructive button).

## Typography

**Display Font:** Hanken Grotesk (with ui-sans-serif, system-ui), self-hosted variable woff2
**Body Font:** Hanken Grotesk
**Label/Mono Font:** Martian Mono (with ui-monospace), self-hosted variable woff2

**Character:** A neutral grotesque set very large and tightly tracked does the shouting; a wide, technical mono set tiny and spaced out does the annotating, like the specification lines printed under a plate.

### Hierarchy
- **Display** (400, clamp(5.5rem, 30vw, 8.5rem), 0.9): the CGPA on the main plate and the guest result figure (clamp(5rem, 26vw, 7.5rem), 1). The login headline uses the same voice (clamp(3.5rem, 17vw, 8.5rem), 0.88).
- **Headline** (400, clamp(2.75rem, 12vw, 5.25rem), 0.92, -0.035em): page titles on guest screens, left-aligned, balanced.
- **Title** (400, clamp(2rem, 8vw, 3rem), 1, -0.03em): the open semester's name and empty-state headings.
- **Dialog title** (500, 1.5rem, 1, -0.02em): dialog headings, the only medium-weight heading.
- **Body** (400, 1rem): copy, course names, inputs (1rem so phones never zoom). Help text holds to 34-38ch.
- **Label** (Martian Mono 400, 10px, 0.14em, uppercase): metric captions ("cgpa · to date"), column heads ("cr / course / grade"), the token bar, row numbers. Buttons use the same mono at 11px, 0.12em.
- **Row figures**: SGPA in tabs at 1.5rem, credits at 1.25rem, grades at 1.875rem, all Hanken at weight 400.

### Named Rules
**The Tabular Figure Rule.** Every GPA, credit count and row number is set with tabular lining numerals (`tnum`, `lnum`). A figure must never shift width as it updates.

**The Two Voices Rule.** Grotesque for content and figures, mono for annotation and controls. Mono never sets a figure at display size; the grotesque never sets a control label.

## Layout

A 1200px max-width sheet with 20px side gutters on phones and 32px from 640px. Every screen opens with a 56px token bar ruled off by a hairline. Below 1024px everything stacks in one column with 48px between sections. From 1024px the sheet becomes an asymmetric 12-column grid with 32px gaps: the plate (or the page's working column) holds columns 1-5 or 1-7 and is sticky; the work area sits in columns 7-12 or 9-12, leaving an empty column as breathing room.

Rows are the dominant rhythm: course rows are at least 64px tall on a 3rem | 1fr | 4.5rem grid; guest rows are 2.25rem | 1fr | 1fr with 10px vertical padding. Controls are 44px tall (36px small, 48px large). On phones the primary action ("add course", "look up") is sticky at the bottom over a gradient that fades the sheet in from 60%, respecting the safe-area inset. Semester tabs scroll sideways with snap and fade their trailing 40px edge to show overflow.

## Elevation & Depth

Flat by default. Depth comes from the sheet's tonal drift, a 70% card-stock fill on plates, and hairlines. Shadows exist only on layers that float over the sheet; nothing at rest on the sheet casts one.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 24px 60px -24px rgb(22 24 26 / 0.45)`): dialogs and alert dialogs, over a 35% ink scrim (60% black in dark).
- **Popover lift** (`box-shadow: 0 10px 30px -12px rgb(22 24 26 / 0.35)`): select menus.
- **Focus press** (`box-shadow: inset 0 0 0 0.5px var(--foreground)`, or `var(--destructive)` when invalid): thickens a focused input's border to read as 1.5px without a glow.

### Named Rules
**The Floating-Only Shadow Rule.** A shadow means the layer is above the sheet (dialog, popover). Plates, rows, buttons and cards never carry one.

## Shapes

Every radius token is zero: plates, buttons, inputs, selects, dialogs, tabs and rows are square rectangles. The seal is the single exception, a full circle, which is why it reads as a stamp. Borders are 1px: hairline for structure, ink for emphasis (outline buttons, dialog and popover frames, the rule under a semester heading, the rule over a guest table). The active tab is marked by a 2px ink underline. Registration marks are 17px crosshairs (a cross plus a 3.5px-radius circle, 1px stroke) centred 8px outside each plate corner. Icons are 1px-to-1.25px line drawings at 16px, or 28px for large route arrows.

## Components

### Buttons
Mono, uppercase, square and decisive.
- **Shape:** square (0px), 44px tall default, 36px small, 48px large, 44px square icon button.
- **Primary:** filled ink with sheet-coloured text, 20px side padding; hover drops the fill to 88%.
- **Outline:** 1px ink border, transparent fill; hover fills with wash.
- **Ghost:** no border; hover fills with wash. A dashed input-rule border turns it into the guest escape on login.
- **Destructive:** proof-red fill.
- **Motion:** the press utility lifts 1px on hover with a light spring (420ms) and compresses to 98.5% on press (90ms). Disabled drops to 45% opacity.
- **Focus:** 1.5px ink outline, 3px offset.

### Cards / Containers (the Plate)
- **Corner Style:** square (0px).
- **Background:** card stock at 70% over the sheet.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px hairline, with three crosshair registration marks at the corners (the fourth corner is where the seal sits).
- **Internal Padding:** 20px sides (28px from 640px), 20px top, 24-28px bottom.
- **Content:** a mono caption, one display figure, a mono footnote. An empty figure is an en dash in hairline colour.

### Inputs / Fields
- **Style:** 1px input-rule border, card stock at 60%, 44px tall, 12px side padding, 1rem tabular text. Selects share the trigger style with a 16px chevron at half opacity.
- **Hover / Focus:** border darkens to ink at 70%, then to full ink with a 0.5px inset press; no glow, no ring halo.
- **Error:** proof-red border with the same inset press.
- **Disabled:** 50% opacity.

### Navigation
- **Token bar:** 56px, hairline bottom rule, mono labels at the ends (back link or app name left, context right). Back links are 44px tall with a 16px arrow.
- **Semester tabs:** a horizontal strip of square cells at least 112px wide, separated by hairlines; each carries the semester name in small mono and its SGPA as a 1.5rem figure. Inactive is muted ink; active is ink with a 2px ink underline. An icon button for "add semester" sits after a hairline at the right end.
- **Guest routes:** full-width hairline rows with the route name huge and uppercase and an up-right arrow that slides diagonally on hover.

### Course Row
A whole-row button on a credits | name | grade grid, at least 64px tall with a hairline under it. Hover washes the row and slides the name 4px right on the spring. An ungraded course shows "awaiting" in muted mono instead of a grade.

### Dialog
Card stock, 1px ink frame, 24px padding, 20px gaps, 448px max width from 640px. Enters with a fade and a 95% zoom over 200ms. Close is a 40px square icon target in the corner. Footer buttons stack (reversed) on phones and align right from 640px.

### The Seal (signature)
A 92px periwinkle disc (84px on guest results) that hangs off a plate's lower-right corner. The centre holds a real figure (the credit count) at 22px with a tiny mono unit; around it an SVG text ring repeats what the figure means in 7.4px tracked mono. The ring turns once every 25s, linear; the disc lifts 4px on hover over 600ms. Only one seal per screen.

### Motion
Content is visible by default; motion only adds. Revealed blocks rise 10px and fade in over 700ms on an expo-out curve, staggered 70ms per index. Registration marks scale in from 60% over 600ms, staggered 60ms after a 120ms delay. Under reduced motion all of this, including the seal's rotation, is skipped.

## Do's and Don'ts

### Do:
- **Do** set every figure with tabular lining numerals and let the plate hold exactly one figure at display scale.
- **Do** draw structure with 1px hairlines (`hairline` / `night-hairline`) and keep every corner square except the seal.
- **Do** keep the periwinkle for the seal and text selection only.
- **Do** use the mono label voice (10px, 0.14em, uppercase) for metric captions, column heads, tokens and controls.
- **Do** keep controls at least 44px tall and keep the main action sticky under the thumb on phones.
- **Do** fill empty states with the 12px dot matrix and a plain sentence; use the dot matrix nowhere else.
- **Do** support both themes from the same tokens, following `prefers-color-scheme`.

### Don't:
- **Don't** use rounded cards, pill buttons or a blue accent; the system exists to refuse the category's rounded-card dashboard.
- **Don't** use pure black or pure white as ink or sheet.
- **Don't** put a shadow on anything resting on the sheet; shadows belong only to dialogs and popovers.
- **Don't** place more than one seal on a screen, or use the seal as decoration without a real figure in its centre.
- **Don't** put small mono labels above headings as eyebrows; mono annotates figures, columns and controls.
- **Don't** animate content in from invisible; it must render visible when motion is off.
