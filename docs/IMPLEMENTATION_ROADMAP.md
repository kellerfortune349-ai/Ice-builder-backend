ICE BUILDER AI — Implementation Roadmap
Developer: ICE SOLO TEAM
Status: PLANNED — NOT STARTED

Development principle

Build in stages, test every stage, and avoid developing unverified systems on top of broken foundations.

Stage 0 — Blueprint approval

- Review all documentation.
- Resolve critical technical decisions.
- Verify Blockbench integration.
- Verify hosting options.
- Confirm database and API contracts.
- Approve implementation scope.

Acceptance:
- Every document has an owner/status and no contradictory claims.
- Critical data/security/API contracts are agreed.
- Hosting and AI provider constraints are documented.
- The first supported Minecraft version and stable Script API profile are selected.
- Blockbench integration has a feasible proof-of-concept plan and licensing review.
- All remaining unknowns are explicitly marked as blockers or deferred features.
- User explicitly approves the blueprint before implementation.

Stage 1 — Project foundation

- Create source folder structure.
- Configure TypeScript.
- Configure Fastify.
- Create responsive frontend.
- Configure GitHub workflow.
- Establish environment configuration.

Acceptance:
- Application starts.
- Frontend loads on Android.
- Backend health check works.

Stage 2 — Database and authentication

- Configure Supabase.
- Create SQL schema.
- Implement RLS.
- Configure private storage.
- Connect authentication.

Acceptance:
- User can sign in.
- User can create a project.
- Project access is isolated.

Stage 3 — Core AI infrastructure

- Implement provider adapters.
- Implement Model Router.
- Implement usage tracking.
- Implement agent task manager.
- Implement task queue and dependencies.

Acceptance:
- One agent can complete a task.
- Failures are recorded.
- Provider fallback respects limits.

Stage 4 — Eight-agent system

- Implement all eight agents.
- Implement structured communication.
- Implement shared project memory.
- Implement file ownership.
- Implement review and repair cycle.

Acceptance:
- Agents coordinate on a test project.
- Conflicts are detected.
- Tasks can be paused and cancelled.

Stage 5 — ICE ADDON ENGINE

- Generate addon structure.
- Generate manifests.
- Generate scripts and JSON.
- Validate files.
- Package .mcaddon.

Acceptance:
- A simple test addon passes static checks.
- Downloaded package has expected files.
- No false claims of runtime testing.

Stage 6 — ICE 3D ENGINE

- Implement structured model specifications.
- Implement ICE BRIDGE.
- Integrate verified Blockbench workflow.
- Add geometry and texture generation.
- Add bones and animation generation.
- Add model validation.

Acceptance:
- Generate and export a test Bedrock model.
- Verify it in the target Minecraft version.
- Test supported features on Android.

Stage 7 — Final product

- Improve mobile interface.
- Add project history.
- Add monitoring.
- Perform security review.
- Test failure recovery.
- Deploy private application.

Acceptance:
- Recovery and deletion workflows work.
- Monitoring and budget limits work.
- Security tests pass.
- Android and PC browser acceptance tests pass.

Stage 8 — Release approval

- Complete acceptance tests.
- Verify backups.
- Verify spending controls.
- Verify documentation.
- Approve release.

Global rules

- No secrets in GitHub.
- No paid AI requests without authorization.
- No unverified compatibility claims.
- Keep working features stable.
- Back up before major changes.
- Test on the Note 10+ throughout development.

Final condition: Implementation is complete only when all required acceptance criteria pass.

Stage 0 exit review — 2026-12-26

Research and design work completed:
- Product scope and high-level architecture.
- Eight-agent orchestration, task lifecycle and shared memory.
- Provider-neutral model router and free/paid usage safeguards.
- Database entities, project memory, immutable file versions and build snapshots.
- REST API resource design, authorization boundaries, asynchronous runs and polling.
- Initial hosting comparison and $0 feasibility boundaries.
- Blockbench candidate, plugin route, license boundary and Android proof-of-concept gates.
- Security threat model, archive handling, worker isolation and Supabase RLS/Storage guidance.
- Bedrock addon packaging, manifest, Script API and static-validation strategy.
- 3D asset pipeline, model data contracts and validation layers.

Stage 0 is NOT YET APPROVED. Documentation can be prepared without user input, but these decisions require the product owner:
1. Initial Minecraft Bedrock target version/platform profile.
2. Stable-only Script API policy for the first release (recommended); any preview/Beta API support must be explicitly selected.
3. Which first addon types/features are in the initial acceptance scope.
4. Whether the first release must include the complete ICE MODEL STUDIO editing workflow or can deliver AI model generation + preview + export first while advanced editing waits for Blockbench/Android proof.
5. Whether the product is intended only for the owner/private testing or for other users; this changes account eligibility, privacy, age and hosting requirements.
6. A test method/device/world for verifying generated addons in actual Minecraft.
7. Confirmation that the $0 ceiling remains strict, including no payment method or paid trial activation.

Do not ask for these one at a time during research. Present them together when the remaining documentation and cross-document consistency review are complete.

No implementation is authorized by this roadmap. User approval is a separate explicit gate.
