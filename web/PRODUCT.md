# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite. The current scaffold is intentionally dependency-light; implementation details may be chosen to keep the chat surface fast and maintainable.

## Users

Inferred from the repository and brief: people running Hermes Agent who want to hold an active AI conversation from a browser while staying oriented to sessions, model choice, agent activity, and working context.

## Product Purpose

Hermes is a personal, self-improving AI agent. This surface makes the conversation itself calm and direct while keeping the agent's operational state close at hand. Success means a user can start or resume a thread, understand what Hermes is doing, send rich prompts, and interrupt or redirect work without losing context.

## Positioning

Hermes is not only a text responder: it learns through memory and skills, can work through tools and terminal environments, delegates, and continues work across sessions and channels. The chat should reveal that working loop without turning every internal event into visual noise.

## Operating Context

Users may run Hermes locally, on remote infrastructure, or through a gateway. They switch between conversations, models, profiles, and project contexts; prompts may include files; long-running work may expose tool activity and progress; desktop and mobile browser use are both relevant.

## Capabilities and Constraints

- Preserve familiar chat actions: create and select conversations, compose and send prompts, attach files, stop generation, retry, copy, and provide lightweight feedback.
- Keep current model, profile, project, connection state, and context usage visible without crowding the transcript.
- Treat tool activity as inspectable supporting evidence, not as a second competing conversation.
- The visual build may use synthetic conversation content for demonstration, clearly framed as interface sample data.
- Backend wiring beyond the current scaffold is an open implementation decision; the frontend must remain usable as an interactive local prototype.
- Do not fabricate commercial claims, customer names, pricing, or performance benchmarks.

## Brand Commitments

Use the Hermes Agent name and caduceus mark already present in the repository. The product voice is capable, concise, technically literate, and candid. The user explicitly requires an Impeccable-quality interface with no generic AI-chat visual tropes.

## Evidence on Hand

- Product truth and capability descriptions: `../README.md` and `../AGENTS.md`.
- Existing brand assets: `../assets/`, `../website/static/img/nous-logo.png`, and `../website/static/img/logo.png`.
- The previous dashboard implementation remains available in Git history as behavioral evidence, including PTY-backed chat, session resumption, model controls, mobile input handling, and connection states.
- No testimonials, customer proof, or commercial metrics are provided.

## Product Principles

- Keep the conversation primary; operational detail appears on demand and at the moment it matters.
- Make agent work legible through specific state and evidence, not decorative status chrome.
- Preserve continuity across long sessions, devices, profiles, and model changes.
- Favor direct controls, clear language, and reversible actions.
- Earn personality through product-specific composition and interaction rather than AI-category decoration.

## Accessibility & Inclusion

The surface must support keyboard-only operation, visible focus, semantic controls, reduced motion, sufficient contrast, screen-reader status announcements, and layouts that remain functional on small mobile viewports and at text zoom.
