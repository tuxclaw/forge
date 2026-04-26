# Decisions — forge.harnesstalk.dev

## [2026-04-25] Initial Scope
**By:** Jack (orchestrator)
**Context:** Tux wants a web app that creates OpenClaw agent profiles (SOUL.md, PROFILE.md) based on user input.
**Decisions:**
- **Name:** forge — subdomain of harnesstalk.dev
- **Stack:** React + Vite + Tailwind, deployed to CF Pages
- **MVP:** Structured form, template-based generation, live preview, download as ZIP
- **V2 (future):** AI-assisted SOUL.md generation, import existing agents, preset templates
- **Auth:** None for MVP (public tool, no user data stored)
- **LLM:** No backend needed for MVP — templates only. V2 adds AI generation.

## [2026-04-25] MVP Implementation Choices
**By:** Dash subagent
**Decisions:**
- Use Tailwind utility classes directly in JSX for this new project.
- Keep generation fully client-side with deterministic TypeScript template functions.
- Use Tailwind 3 config/PostCSS setup to match the requested file structure.
- Do not commit build output; `dist/` is ignored but verified locally.
