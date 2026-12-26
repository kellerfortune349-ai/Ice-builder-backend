# ICE BUILDER AI — Technical Architecture

Developer: ICE SOLO TEAM

Status: APPROVED DESIGN — STAGE 1 FOUNDATION IN PROGRESS

## 1. Product Architecture

ICE BUILDER AI is a cloud-powered, mobile-first
Minecraft Bedrock addon development platform.

The system contains:
- Frontend application
- Backend API
- Supabase database
- Authentication system
- AI provider router
- Eight-agent orchestration system
- ICE ADDON ENGINE
- ICE 3D ENGINE
- Isolated build workers

## 2. Frontend

Technology:
- HTML
- CSS
- JavaScript

Requirements:
- Responsive mobile-first interface
- Android and PC browser support
- Black and crimson design
- Project dashboard
- AI chat interface
- Agent activity monitor
- File explorer
- Model preview
- Build and download interface

## 3. Backend

Technology:
- Node.js
- TypeScript
- Fastify

Responsibilities:
- Authentication verification
- Project management
- Agent orchestration
- AI provider communication
- File management
- Build requests
- Validation results
- Usage and quota tracking

## 4. Database and Storage

Provider: Supabase

Database: PostgreSQL

Services:
- Supabase Auth
- Supabase Database
- Supabase Storage

Security:
- Row Level Security (RLS)
- Private project data
- Server-side API key management
- User authorization checks
- Secure file access

## 5. AI Agent System

Eight agents:

1. Project Manager
2. Prompt Engineer
3. Bedrock Architect
4. Main Coder
5. Visual Designer
6. Bug Hunter
7. Compatibility Tester
8. Final Reviewer

Execution:
- Parallel independent tasks
- Dependency-aware task scheduling
- Controlled file ownership
- Shared project memory
- Version tracking
- Limited repair attempts
- Automatic final approval after validation

## 6. AI Provider Router

Potential providers:
- OpenAI
- Groq
- Gemini
- DeepSeek
- Mistral

Requirements:
- Unified provider interface
- Configurable model per agent
- Capability-based routing
- Quota tracking
- Rate-limit handling
- Provider fallback
- No infinite retries

Provider availability and free quotas must be verified
before implementation.

## 7. ICE ADDON ENGINE

Responsibilities:
- Behavior packs
- Resource packs
- Manifests
- JavaScript scripts
- Items
- Blocks
- Entities
- Recipes
- UI
- Dependencies
- Compatibility checks
- MCADDON packaging

## 8. ICE 3D ENGINE

Responsibilities:
- Geometry generation
- UV mapping
- Textures
- Bones
- Rigging
- Animations
- Model inspection
- Model repair
- Bedrock model validation

Components:
- ICE MODEL STUDIO
- ICE BRIDGE
- ICE TEXTURE LAB
- ICE ANIMATION LAB
- ICE MODEL VALIDATOR
- ICE MODEL LIBRARY

Blockbench is the proposed modeling foundation.

The exact integration method is PENDING technical,
licensing and Android compatibility investigation.

## 9. Build Workers

Requirements:
- Isolated build environments
- Controlled project access
- File validation
- JSON parsing
- Script checks
- Asset reference checks
- Manifest checks
- ZIP packaging
- Build logs

Never claim an addon has passed in-game testing
unless it has actually been tested in Minecraft.

## 10. Final Build Output

Expected output:
- .mcaddon

Build results:
- APPROVED
- PARTIAL
- REJECTED

## 11. Mobile Requirements

Primary development device:
Samsung Galaxy Note 10+ 5G

Requirements:
- Cloud-based heavy processing
- Lightweight interface
- Touch-friendly controls
- Optimized 3D previews
- Automatic saving
- Compressed downloads
- No mandatory PC requirement

## 12. Visual Identity

Brand: ICE BUILDER AI
Developer: ICE SOLO TEAM

Colors:
- Black
- Crimson red

## 13. Implementation Rule

The owner approved the blueprint for Stage 1 foundation work on 2026-12-26.

Later stages remain gated by their documented technical verification, security, eligibility and owner-approval requirements. Stage 1 approval does not authorize paid services, provider calls, database setup, deployment or later-stage implementation.

## 14. Owner-approved Minecraft compatibility policy — 2026-12-26

Initial target: Minecraft Bedrock 26.70 (the official changelog uses the technical version label 1.26.70).

The compatibility system must:
- Keep the Minecraft product version separate from Script API module semantic versions.
- Support Stable and Beta Script API profiles independently.
- Recommend Stable for normal dependable builds.
- Mark Beta builds experimental and require the relevant world experiment.
- Record exact module names and versions in each behavior pack manifest.
- Never silently change a project's pinned Minecraft target.
- Add each newer Minecraft release only after official documentation review, schema updates, static fixtures and actual import/runtime tests where available.
- Display support state as Supported, Experimental or Not yet verified.

The official Minecraft 26.70 changelog lists @minecraft/server 2.12.0 as released stable and 2.13.0-beta as added beta. These are initial research facts, not permission to assume every API module has the same version or compatibility. Verify each module separately.

## 15. Owner-approved release and budget direction

- Private use is the initial audience.
- Public release is optional and requires extensive stability/security testing plus a separate owner decision.
- The product may remain private indefinitely.
- Budget ceiling remains strict $0; paid service, paid trial, paid API call or billing activation requires separate explicit approval.
- Full planned addon and 3D scope remains the long-term product target.
