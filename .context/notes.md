# Notes — forge.harnesstalk.dev

## Architecture
- Single-page React app, no server state
- Form wizard collects agent details → generates markdown files → preview/download
- Deploy to Cloudflare Pages at forge.harnesstalk.dev

## Generated File Structure
```
agents/<name>/
├── SOUL.md       — personality, voice, boundaries, core truths
├── PROFILE.md    — identity, model, emoji, capabilities, rules
```

## Agent Fields
- **Name** (required) — agent name
- **Emoji** (required) — single emoji identifier
- **Role** (required) — one-line role description
- **Model** (dropdown) — from common OpenClaw models
- **Personality** (textarea) — vibe, tone, speaking style
- **Capabilities** (checkboxes) — coding, review, research, design, android, cron, trading, etc.
- **Boundaries** (textarea) — safety rules, scope limits
- **Voice** (textarea) — example phrases, catchphrases (optional)
- **Team** (dropdown) — which squad/team (optional)

## Templates
MVP uses template strings with placeholders. V2 adds LLM generation.

## Style
- Dark theme default (matches OpenClaw aesthetic)
- Clean, minimal, developer-focused
- Monaco-style code preview for generated files
