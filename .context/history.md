# History — forge.harnesstalk.dev

## [2026-04-25] Project Created
- Initial scope defined by Jack and Tux
- Name: forge (forge.harnesstalk.dev)
- Stack: React + Vite + Tailwind + CF Pages
- Dispatched Dash to build MVP frontend

## [2026-04-25] MVP Frontend Built
- Built by Dash subagent on branch `andy/forge-mvp`
- Added React 19 + Vite + TypeScript + Tailwind app structure
- Implemented 7-step wizard: Identity, Personality, Model, Capabilities, Boundaries, Voice, Preview & Download
- Added client-side SOUL.md and PROFILE.md generation templates
- Added ZIP download using `jszip` + `file-saver`, plus clipboard copy buttons
- Verified `npm run build`, `dist/index.html`, and Vite dev server startup

## [2026-04-25] Identity Emoji Picker Added
- Built by Dash subagent on branch `andy/forge-mvp`
- Added `emoji-mart` + `@emoji-mart/data` for a dark themed picker popover in the Identity step
- Replaced the editable emoji text input with a selected-emoji display field plus picker button; selecting an emoji updates form state and keeps the emoji visible
- Verified `npm run build`; Vite warned the bundled emoji data pushes the main chunk over 500 kB
