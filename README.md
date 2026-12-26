# ICE BUILDER AI

**Developer:** ICE SOLO TEAM  
**Current stage:** Stage 1 — Project foundation  
**Initial Minecraft target:** Bedrock 26.70

ICE BUILDER AI is planned as a mobile-first workspace for creating Minecraft Bedrock addons. This repository is being built in verified stages.

## Stage 1 foundation

- TypeScript + Fastify backend
- Responsive black-and-crimson frontend
- Backend health endpoint at `/api/health`
- Environment variable template
- GitHub Actions type-check and build workflow

The project currently has no connected AI providers, authentication, database, agent orchestration, addon generator or 3D engine. Those are later stages and are not represented as working features here.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

1. Copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Start development mode with `npm run dev`.
4. Open `http://localhost:3000`.
5. Check `http://localhost:3000/api/health`.

For a production-style local build, run `npm run typecheck`, `npm run build`, then `npm start`.

## Safety and budget

- Do not commit `.env`, credentials or API keys.
- No paid service or AI call is enabled by this foundation.
- No user-generated code is executed by the server.
- Do not claim Minecraft runtime compatibility until an addon is imported and tested in the target game version.

## Project documents

See [docs](./docs/) for the product blueprint, architecture, security design, addon engine, 3D engine and implementation roadmap.
