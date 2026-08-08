# Hermes chat asset manifest

Approved composition: `.impeccable/mocks/focused-master-track.png` (1536 × 1024), **Working Tape / Focused Master Track**.

This build needs only two non-semantic raster assets. They supply material tooth, not interface geometry. Both are 8-bit RGB PNGs without transparency, generated with the built-in image-generation workflow, reduced to production size, palette-matched to the approved comp, and made tile-safe. The paper uses a feathered edge wrap; the aluminum uses a toroidal, isotropic redistribution of the generated micrograin so no directional or large-scale motif survives. Their source prompts are also embedded in each PNG under the `impeccable:prompt` tEXt key.

## Produced assets

| Asset | Dimensions and format | Intended region | Crop / tile contract |
| --- | --- | --- | --- |
| `public/textures/warm-bone-paper-tooth.png` | 512 × 512 px, RGB PNG | The continuous warm-bone transcript reading well, including the exposed sheet behind track labels, prose, cue evidence, and source note | Repeat on both axes at its natural 512 px CSS size. Do not use `cover`, crop it into a panel illustration, stretch it to the viewport, or place an opaque wash above it. A warm-bone background color may sit behind it for loading only. The texture contains no sheet edge, rule, shadow, or layout boundary. |
| `public/textures/blackened-aluminum-grain.png` | 512 × 512 px, RGB PNG | Matte blackened-aluminum surfaces: app header, session rail backing, and low composer/transport deck | Repeat on both axes at its natural 512 px CSS size. Keep one continuous material field per physical surface; seams, inset lips, and panel boundaries are separate CSS. Do not `cover`, stretch, tint with a near-opaque overlay, or bake controls into the texture. A charcoal background color may sit behind it for loading only. |

## Source prompts

### Warm-bone paper tooth

```text
Use case: stylized-concept
Asset type: seamless tileable UI material texture for a warm-bone transcript reading surface
Primary request: create a perfectly flat, edge-to-edge square material scan of very fine archival paper tooth, matching a warm bone/off-white cue sheet from a meticulously maintained 1970s recording studio
Style/medium: photorealistic macro material texture, extremely subtle and low contrast, suitable beneath highly readable dark interface text
Composition/framing: orthographic flat surface, uniform density across the entire image, seamless tile on all four edges, no border, no center, no vignette, no directional lighting
Lighting/mood: diffuse neutral ambient illumination with no shadows or highlights
Color palette: warm bone around #E8E3D7 with tiny natural fiber variation only
Materials/textures: faint short paper fibers, minute pulp flecks, delicate tooth; restrained enough to be barely perceived at 100% scale
Constraints: no transparency; no text; no symbols; no lines; no folds; no stains; no deckled edge; no paper sheet silhouette; no objects; no logos; no watermark; no gradients; no seams; no obvious repeating motifs; keep luminance variation within a very narrow range
Avoid: parchment, antique distress, coffee marks, speckles large enough to read as dirt, embossing, canvas weave, linen fabric, dramatic grain, directional shadows, focal points
```

### Blackened-aluminum grain — base generation

```text
Use case: stylized-concept
Asset type: seamless tileable UI material texture for a blackened-aluminum application frame and transport deck
Primary request: create a perfectly flat, edge-to-edge square material scan of finely blackened aluminum from a meticulously maintained 1970s recording studio console
Style/medium: photorealistic macro material texture, extremely subtle and low contrast, suitable behind high-contrast interface controls and compact labels
Composition/framing: orthographic flat surface, uniform density across the entire image, seamless tile on all four edges, no border, no center, no vignette, no directional brushing and no directional lighting
Lighting/mood: diffuse neutral ambient illumination with no shadows, glow, reflections, or highlights
Color palette: charcoal-black aluminum around #151613 with minute graphite and near-black variation only
Materials/textures: microscopic irregular powder-coat/aluminum grain, gently blackened finish, clean and restrained, barely perceived at normal UI scale
Constraints: no transparency; no text; no symbols; no screws; no hardware; no seams; no panels; no scratches; no dents; no fingerprints; no dust; no objects; no logos; no watermark; no gradients; no obvious repeating motifs; keep luminance variation within a very narrow range
Avoid: brushed-metal streaks, carbon fiber, leather, stone, concrete, glitter, glossy reflections, dramatic highlights, vignette, focal points, grunge, distressed industrial damage
```

### Blackened-aluminum grain — targeted refinement

```text
Use case: precise-object-edit
Asset type: seamless tileable UI material texture for a blackened-aluminum application frame and transport deck
Input images: Image 1 is the edit target and existing material source
Primary request: change only the texture distribution: remove all broad cloudy patches, diagonal bands, directional brushing, streaks, and large-scale light/dark structures; replace them with completely isotropic, microscopic, evenly distributed matte powder-coat/aluminum micrograin
Constraints: keep the same square orthographic material view, charcoal-black palette around #151613, extremely low contrast, diffuse flat illumination, and seamless edge-to-edge tile behavior; preserve no objects because none are present; no new elements
Avoid: gradients, vignette, focal points, stripes, diagonal patterns, scratches, hardware, seams, panels, reflections, text, symbols, logos, watermark, grunge
```

## Regions that remain semantic code

Everything except the two material fields remains HTML/CSS/inline SVG. In particular:

- App-frame geometry: header and rail dimensions, etched seams, inset lips, borders, shallow control elevation, and responsive boundaries.
- Brand and status: caduceus mark, HERMES wordmark, project path, model, connection status, and settings affordance.
- Session rack: all tape-case shapes, case labels, active offset/marker, timestamps, numbering, buttons, scroll behavior, and mobile sheet/dialog.
- Transcript: every user/Hermes turn, U1/H1 label, timecode, cue line, prose, lists, code, inline actions, sources, and verification state.
- Work cue: NOW WORKING, READ → PLAN → VERIFY state, playhead/progress behavior, and the accessible evidence disclosure.
- Composer transport: textarea, attachment/voice/stop/send controls, context readout, focus/disabled/loading states, keyboard behavior, and icons.
- Motion and responsive behavior: case settling, cue expansion, send-key travel, activity playhead, reduced-motion handling, and desktop-to-mobile reflow.

No text, icon, control, tape case, etched seam, cue rule, panel boundary, shadow, or layout region should be rasterized from the approved comp.
