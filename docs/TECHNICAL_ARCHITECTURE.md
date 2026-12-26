# ICE BUILDER AI — Technical Architecture

Developer: ICE SOLO TEAM

Status: DESIGN / NOT IMPLEMENTED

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

No application coding until the complete
technical blueprint has been reviewed and approved.

All unresolved technical decisions must be
documented before implementation.