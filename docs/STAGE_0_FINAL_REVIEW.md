# ICE BUILDER AI — Stage 0 Final Review

Developer: ICE SOLO TEAM
Review date: 2026-12-26
Status: OWNER DECISIONS RECORDED — FINAL BLUEPRINT APPROVAL REQUIRED
Implementation status: NOT STARTED

## 1. Purpose

This document consolidates the Stage 0 blueprint, current technical findings, feasibility boundaries and decisions that cannot safely be made without the product owner.

The target remains the complete ICE BUILDER AI platform:
- Eight coordinated AI agents.
- ICE ADDON ENGINE.
- ICE 3D ENGINE.
- ICE MODEL STUDIO as the primary user-facing 3D workspace.
- ICE BRIDGE as the proposed Blockbench integration layer.
- ICE TEXTURE LAB and ICE ANIMATION LAB.
- ICE MODEL VALIDATOR and ICE MODEL LIBRARY.
- Android-first web application with PC browser support.
- Cloud-based processing and downloadable Minecraft Bedrock .mcaddon output.

The project has not been reduced to a basic addon generator.

## 2. Repository review

The connected repository is:
https://github.com/kellerfortune349-ai/Ice-builder-backend

The current main-branch root listing contains the docs directory. The docs directory contains the 12 original planning documents. No application source files, deployment configuration, database migrations or worker code were present in the repository root listing during this review.

This review updated documentation only. No application code was created, deleted or deployed.

## 3. Stage 0 document inventory

Original planning documents:
1. PROJECT_OVERVIEW.md
2. TECHNICAL_ARCHITECTURE.md
3. DATABASE_DESIGN.md
4. AGENT_SYSTEM.md
5. AI_PROVIDER_SYSTEM.md
6. ICE_3D_ENGINE.md
7. ADDON_BUILD_SYSTEM.md
8. API_DESIGN.md
9. SECURITY_DESIGN.md
10. BLOCKBENCH_INTEGRATION.md
11. DEPLOYMENT_PLAN.md
12. IMPLEMENTATION_ROADMAP.md

This Stage 0 review is the thirteenth document.

Research and refinement were added to the provider, agent, database, API, Blockbench, deployment, security, addon-build, 3D-engine, overview and roadmap documents.

## 4. Architecture direction

### Frontend
- Responsive, Android-first web interface.
- Black and crimson visual identity.
- Project dashboard, AI workspace, agent activity, file explorer, model preview and build/download views.
- PC browser support remains required.

### Backend and orchestration
- Node.js, TypeScript and Fastify remain the planned backend stack.
- One central orchestration service coordinates eight logical agents.
- Agents have role-specific instructions, tool permissions, task schemas and file ownership.
- Independent work may run in parallel; dependent tasks wait for prerequisites.
- Run/task state and append-only events support pause, resume, cancellation and recovery.
- Use structured outputs and strict validation between agents.

### Data
- Supabase PostgreSQL, Auth and private Storage remain preferred for initial development evaluation.
- Every exposed table must have reviewed grants and RLS policies.
- Project files use immutable versions and content hashes.
- Builds bind to exact file-version snapshots.
- Durable project facts are separated from temporary run context.
- Backup and restore capability must be tested, not assumed.

### AI
- One provider-neutral adapter interface and central model router.
- Eight agents are logical roles, not eight separate subscriptions.
- Groq remains a conditional free-tier candidate only, subject to current limits, privacy and account eligibility.
- Gemini API is not approved because of documented age/audience restrictions requiring a formal eligibility review.
- Mistral Free mode does not include API usage according to the reviewed documentation.
- DeepSeek and OpenAI APIs are treated as paid unless a verified free allowance is explicitly available.
- Paid requests are blocked by default. No silent paid fallback.
- Image generation has a separate provider and budget assessment.

### Addon engine
- Explicit Minecraft target version and versioned schemas.
- Both Stable and Beta Script API tracks are supported as separate, explicitly selected compatibility profiles. Beta projects are experimental and require the relevant world experiment; stable projects remain the default for dependable builds.
- Manifest, UUID, dependency, identifier, file reference, JSON, JavaScript syntax and package checks.
- Generated JavaScript is not executed during static validation.
- .mcaddon packaging follows Microsoft's documented archive structure, with actual import tests required.
- Static validation and real in-game tests are reported separately.

### 3D engine
- The engine must generate real Bedrock geometry, textures, bones, UVs and animation data, not only concept images.
- ICE MODEL STUDIO remains the primary ICE interface.
- Blockbench remains the preferred candidate foundation, not yet an approved embedded/bundled component.
- ICE BRIDGE remains a proposed adapter/plugin route.
- The exact plugin/companion approach depends on a proof of concept and licensing review.
- Full Android editing parity is unverified. The target phone must be tested before that capability is promised.

## 5. Hosting and $0 feasibility

Preferred candidates for evaluation:
- GitHub for source control.
- Cloudflare Pages/Workers for static frontend and short lightweight API operations.
- Supabase Free for initial authentication, database and small private files.
- R2 is optional, not selected.
- Render Free is testing-only, not a production worker solution.

The heavy worker host remains undecided. Free edge runtimes have strict CPU, memory and duration limits and are not approved for long-running agent orchestration, complex 3D processing or untrusted archive builds.

A $0 development target does not guarantee:
- Unlimited model or image generation.
- Always-on background workers.
- Durable free storage and backups.
- Production reliability or unlimited traffic.

No paid plan, billing method, service account, database or deployment has been created by this planning work.

## 6. Security baseline

The blueprint now requires:
- Server-side authorization for every project-scoped object.
- Least-privilege database grants and RLS.
- Private Storage with explicit access policies.
- Backend-only secrets.
- Per-job worker isolation and resource limits.
- No arbitrary model-generated shell commands or scripts.
- Safe archive extraction and upload validation.
- No arbitrary remote URL fetching by agents.
- Rate limits, request limits, usage budgets and audit events.
- Explicit approvals for consequential actions.
- Security tests before private release.

If a free worker host cannot meet the isolation requirements, it must not be used for untrusted build processing.

## 7. Product-owner decisions recorded

The product owner has supplied the following decisions on 2026-12-26:

1. Target Minecraft version: Bedrock 26.70 (official changelog version label: 1.26.70).
2. Future compatibility: continue evaluating each newer Bedrock release and add it through a tested compatibility update. Never silently change existing project targets.
3. Script API: support both Stable and Beta tracks. Keep them as separate selectable compatibility profiles; Beta use is clearly labelled experimental and requires the relevant world experiment. Stable remains the recommended default for projects where reliability matters.
4. Addon scope: the intended complete product scope includes resource packs, behavior packs, entities, items, blocks, recipes, scripts, textures, models and animations. Delivery can be staged, but the overall target is not reduced.
5. 3D first-release decision delegated to the assistant: begin with AI asset generation, preview, validation and export as the dependable core; develop advanced ICE MODEL STUDIO editing alongside it, gated by Blockbench licensing and Android proof-of-concept. This is sequencing, not removal of the advanced studio from the product.
6. Audience: private use first. Public release is optional and only considered after extensive stability, compatibility, privacy and security testing, with a separate explicit owner decision. The owner may choose to keep the product private indefinitely.
7. Real testing: owner can test generated builds on Android Minecraft.
8. Budget: strict $0. No paid services, paid trials, paid AI calls or payment-method activation without separate explicit approval.

Provider account eligibility, age requirements, privacy terms and regional availability remain mandatory external compliance checks before integration. No eligibility restrictions may be bypassed.

## 8. Remaining technical work and owner approval

The research phase has recorded the product decisions above. The remaining work is technical verification, not another broad product questionnaire:
- Build and maintain the 26.70 / 1.26.70 compatibility profile using official creator documentation.
- Confirm exact manifest/content format versions and supported stable and beta module versions for that profile.
- Create separate stable and beta test fixtures and clearly label beta output.
- Verify each future Minecraft release before adding it to the supported matrix.
- Perform Blockbench/ICE BRIDGE licensing and Android proof-of-concept tests.
- Identify a $0-capable worker approach that meets security isolation; if none qualifies, disclose the limitation rather than weakening security.
- Confirm provider eligibility and free API quota at the time of any integration.

The product owner must still explicitly approve Stage 0 and authorize implementation as a separate step. No coding or service setup is authorized by the answers alone.

## 9. Work that can proceed after approval

Once the owner answers the decisions above and explicitly approves Stage 0:
- Convert the database design into reviewed SQL migrations and RLS tests.
- Finalize OpenAPI request/response schemas.
- Create the exact compatibility matrix for the selected Bedrock version.
- Define the first addon acceptance project and 3D proof-of-concept.
- Select an eligible AI provider only after account, quota and privacy checks.
- Test the Blockbench web/plugin route on the target Android device.
- Reassess hosting for the exact worker requirements.
- Then begin Stage 1 foundation work.

## 10. Approval gate

Stage 0 is prepared for owner review but is not approved automatically.

No code, database, provider integration, account setup, deployment or paid service may be started until the owner has reviewed the decisions and explicitly authorized implementation.

The full ICE BUILDER AI scope remains the project target.
