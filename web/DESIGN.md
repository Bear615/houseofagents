---
name: Hermes Working Tape
description: A tactile, reading-first interface for durable agent conversations.
colors:
  commit-red: "#b83d29"
  commit-red-hover: "#cd4932"
  oxide-cue: "#8e462f"
  oxide-deep: "#672f20"
  warm-bone: "#dedbd0"
  warm-bone-bright: "#ece9df"
  warm-bone-dim: "#c6c1b5"
  graphite-ink: "#1c1e1b"
  graphite-soft: "#5d5d55"
  blackened-aluminum: "#171916"
  raised-aluminum: "#20231f"
  aluminum-deep: "#0e100f"
  steel: "#797c74"
  steel-bright: "#b9b7ae"
  etched-seam: "#353832"
  success-lamp: "#66b577"
  focus-coral: "#df7657"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "0.015em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.55rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "0.015em"
  body:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 1.15vw, 1.08rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "0.67rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.075em"
rounded:
  seam: "2px"
  control: "3px"
  dialog: "4px"
spacing:
  micro: "5px"
  small: "8px"
  control: "12px"
  group: "18px"
  passage: "38px"
components:
  button-commit:
    backgroundColor: "{colors.commit-red}"
    textColor: "{colors.warm-bone-bright}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "50px"
  button-surface:
    backgroundColor: "{colors.warm-bone}"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
  input-dark:
    backgroundColor: "{colors.raised-aluminum}"
    textColor: "{colors.warm-bone-bright}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "13px 15px"
  session-case:
    backgroundColor: "{colors.warm-bone}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.control}"
    padding: "9px 10px"
---

# Design System: Hermes Working Tape

## Overview

**Creative North Star: "The Working Tape"**

Hermes treats a conversation as a durable recording in progress: readable content is the master track, operational state is cue notation, and consequential actions live on the surrounding transport deck. The system is tactile without imitating a photographed machine. Material comes from quiet, real texture fields; geometry, type, controls, and evidence remain crisp semantic interface elements.

The design is compact at its operational edges and generous where people read. It rejects generic AI-chat bubbles, floating glass cards, neon futurism, and decorative “intelligence” symbols. Personality comes from the recording grammar, compressed labeling, open transcript, and one unmistakable commit control.

**Key Characteristics:**

- A continuous warm reading field inside a dark, instrument-like frame.
- Condensed control typography paired with highly legible conversation type.
- Oxide cue notation for chronology and evidence; red reserved for commit actions.
- Shallow seams and restrained material grain instead of ornamental effects.
- Responsive reflow that preserves the transcript and docks operations to the edges.

## Colors

The palette is restrained: blackened neutrals carry the instrument frame, warm bone carries reading, and two related red-browns distinguish evidence from commitment.

### Primary

- **Commit Red:** the sole commit-action color. Use it for Send and similarly consequential controls.
- **Oxide Cue:** marks transcript positions, evidence cues, and recording identity without competing with the commit action.

### Secondary

- **Success Lamp:** communicates verified or connected state only; it does not decorate neutral surfaces.
- **Focus Coral:** provides a visible focus boundary across light and dark materials.

### Neutral

- **Warm Bone / Bright Bone / Dim Bone:** the continuous reading surface, raised light controls, and subdued light text.
- **Graphite Ink / Soft Graphite:** primary and secondary copy on warm surfaces.
- **Blackened / Raised / Deep Aluminum:** the frame, controls, and recessed fields.
- **Steel / Bright Steel / Etched Seam:** compact labels, boundaries, and secondary control information.

**The One Red Key Rule.** Commit Red belongs to the action that advances the conversation; ordinary navigation and status never borrow it.

**The Continuous Sheet Rule.** Reading content stays on one warm field. Do not subdivide turns into differently colored bubbles or floating cards.

## Typography

**Display Font:** Barlow Condensed (with condensed sans-serif fallback)  
**Body Font:** Atkinson Hyperlegible (with Segoe UI and sans-serif fallback)  
**Data Font:** the platform's reliable monospace stack, limited to code, timecode, and counters.

**Character:** Barlow Condensed has the compact, labeled precision of studio equipment without becoming a monospace costume. Atkinson Hyperlegible gives long agent responses open counters, clear differentiation, and calm reading rhythm.

### Hierarchy

- **Display** (600, fluid 1.9–3rem, 0.98): empty-state and rare orientation statements.
- **Headline** (600, fluid 1.25–1.55rem, 1.05): active recording and dialog titles.
- **Body** (400, fluid 1–1.08rem, 1.6): transcript prose, constrained to roughly 65–75 characters.
- **Label** (500, 0.67rem, 0.075em, uppercase): model, project, time, work state, and control labels.
- **Data** (tabular monospace, 0.66–0.77rem): timecode, context usage, commands, and code output only.

**The Two Voices Rule.** Condensed type names and operates; Hyperlegible type explains and converses.

## Layout

The desktop shell uses a 62px header, a 224px session rail, and a fluid conversation column. A compact recording header and work-state strip sit above a transcript that owns all remaining height; the composer is docked to the lower edge rather than floating over content. Transcript turns use a timecode column, a cue rail, a reading measure no wider than 74ch, and flexible quiet space.

At 1120px the rail tightens to 208px. At 900px it becomes a modal sheet, timecode collapses, and the transcript becomes a two-column cue-plus-content track. At 640px operational copy compresses, the cue disclosure folds inline, voice yields to attachment, and the composer retains a real text field plus a labeled Send action. At 400px the wordmark yields before the task or composer does.

Spacing alternates compact controls with generous passages: 5–12px inside small controls, 18px between related regions, and roughly 38px between conversation turns.

**The Edge-Bound Operations Rule.** Navigation, status, and composition controls attach to the frame; the center remains a reading surface.

## Elevation & Depth

Depth is structural and shallow. Seams establish panel boundaries; soft, offset shadows lift only controls, the active session case, the composer edge, dialogs, and toasts. Texture is supplied by the tileable paper and blackened-aluminum PNG assets at their natural 512px repeat size. Do not bury either asset beneath an opaque decorative wash.

### Shadow Vocabulary

- **Frame seam** (`0 3px 12px rgba(0,0,0,0.34)`): separates the top instrument bar from the workspace.
- **Raised control** (`0 2px 5px rgba(0,0,0,0.24)`): gives tactile buttons a small amount of key travel.
- **Active case** (`0 4px 11px rgba(0,0,0,0.34)`): identifies the selected recording with lift and a shallow horizontal offset.
- **Docked composer** (`0 -5px 18px rgba(0,0,0,0.24)`): separates composition from the scrolling master track.
- **Protected focus** (`0 20px 68px rgba(0,0,0,0.52)`): reserved for the command dialog.

**The Matte Instrument Rule.** Use texture, seams, and small offset shadows; never use glow, glass, or reflection to imply sophistication.

## Shapes

The system is rectilinear with lightly eased manufacturing tolerances. Search fields and compact evidence surfaces use 2px corners; buttons and session cases use 3px; protected dialogs use 4px. Circles are limited to status lamps, cue positions, and other genuinely point-like states. Borders are one-pixel etched seams; broad colored side borders are not part of the language.

## Components

### Buttons

- **Commit:** a 3px rectangular red key with bright text, compact uppercase labeling, and 50px working height. Hover brightens; active state travels down 2px and reduces shadow depth.
- **Surface:** a warm-bone key with graphite text for New Recording and other light-surface operations.
- **Tool:** a dark square control with a single consistent line icon. Focus uses the coral outline; disabled state reduces opacity without erasing the label.

### Session Cases

Each case is a functional two-part button: a dark oxide index cell and a warm paper label. The active case moves four pixels toward the transcript and gains shallow lift. Session title, day, and time remain text; no lettering is baked into the paper texture.

### Inputs / Fields

Dark fields use raised aluminum, a one-pixel steel seam, 3px corners, and warm text. Focus changes the seam to Focus Coral and adds one soft offset shadow. Placeholder text remains readable. Search fields are compact; the composer supports multiple lines and grows only to its bounded maximum height.

### Navigation

Desktop recordings stay visible in a narrow rack. On small screens the rack becomes an inert-background modal sheet with a real close control, search, full session labels, and the same active state. The sheet settles as one authored transition and respects reduced motion.

### Transcript Track

Turns are open content, not containers. A thin vertical cue rail links timecode, speaker label, prose, lists, code, and evidence disclosure. User and Hermes tracks use different cue colors while sharing the same reading field. Evidence disclosures remain attached to the response position that produced them.

### Work Strip

Read, Plan, and Verify form a compact chronological state machine. Completed stages use the success family; the active stage uses the oxide family; idle copy states the next available action. Dynamic copy is announced politely without moving the transcript.

## Do's and Don'ts

### Do:

- **Do** keep the transcript on one uninterrupted warm-bone reading surface.
- **Do** reserve Commit Red for the action that advances or confirms work.
- **Do** use the texture assets as continuous material fields while keeping all UI geometry semantic.
- **Do** keep controls compact and transcript line length readable.
- **Do** preserve keyboard focus, reduced-motion behavior, and the mobile modal boundary.

### Don't:

- **Don't** turn messages, tool events, or navigation into a grid of rounded cards.
- **Don't** add glass, neon glow, gradients, sparkles, robot mascots, or generic AI symbolism.
- **Don't** use monospace for ordinary prose or decorative “technical” styling.
- **Don't** rasterize labels, controls, rules, transcript copy, or icons into the material textures.
- **Don't** scatter accent color across neutral controls; status and commit roles stay distinct.
