# Multi-Agent X Content Studio

Application-grade MVP for Xiaomi MiMo Orbit / 100T token campaign.

## Concept

Multi-Agent X Content Studio turns raw creator/operator notes into publish-ready X content packs using a multi-agent workflow:

1. **Research Agent** — extracts signal from notes, links, and context.
2. **Strategy Agent** — creates content pillars, hooks, and positioning.
3. **Writer Agent** — drafts threads and short-post variants.
4. **Editor Agent** — tightens voice and prepares final publish assets.

## Why this fits MiMo

MiMo V2.5 is positioned for agentic and coding workflows with long-context reasoning. This project is not a generic chatbot. It is a structured agent workspace for creators and AI builders.

Grant narrative:

> We are building a multi-agent content operating system for X/Twitter creators, AI builders, and Web3 operators. MiMo powers research synthesis, content strategy, draft generation, and editor review in one repeatable workflow.

## MVP Features

- Agentic workflow UI
- Research / strategy / writer / editor stages
- Deterministic mock mode for instant demo
- MiMo-ready API adapter point
- X/Twitter thread + short-post pack output
- Built for campaign application screenshots and demo video

## Run locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Environment

Copy:

```bash
cp .env.example .env.local
```

Optional:

```env
MIMO_API_KEY=
MIMO_BASE_URL=https://api.xiaomimimo.com
MIMO_MODEL=mimo-v2.5-pro
```

Currently the app runs in mock mode if no API key exists. This keeps the demo testable for reviewers.

## Application positioning

Problem:

Creators and builders waste time converting raw research and operational experience into consistent X content.

Solution:

A multi-agent studio that converts raw context into research notes, strategic angles, drafts, edits, and final post packs.

Impact:

- Faster content production
- Better idea reuse
- Higher consistency for builder-led content
- Strong MiMo token usage through recurring multi-step workflows

## Roadmap

- Live MiMo chat adapter
- URL ingestion and source extraction
- Saved workspaces
- X account voice profiles
- Draft scoring and A/B hooks
- Team review queue
- Export to Notion/Markdown
