ICE BUILDER AI — Implementation Roadmap
Developer: ICE SOLO TEAM
Status: STAGE 1 — FOUNDATION IN PROGRESS

Development principle

Build in stages, test every stage, and avoid developing unverified systems on top of broken foundations.

Stage 0 — Blueprint approval

- Review all documentation.
- Resolve critical product and architecture decisions.
- Record remaining technical verification as explicit gates for the relevant later stages.
- Approve implementation scope.

Acceptance:

- Product scope and architecture are documented.
- Critical data/security/API boundaries are recorded.
- Hosting and AI provider constraints are documented.
- Minecraft Bedrock 26.70 (official label 1.26.70) is the initial target profile.
- Stable and Beta Script API tracks have separate compatibility profiles; Beta is explicitly experimental and requires its world experiment.
- A process exists to verify and add newer Minecraft releases without silently changing existing projects.
- Blockbench integration has a proof-of-concept and licensing review plan; integration is not assumed.
- Remaining unknowns are explicitly marked as blockers or deferred features.
- Owner explicitly approves the blueprint before implementation.

Owner approval recorded: 2026-12-26. Approval authorizes Stage 1 foundation work only. It does not authorize paid services, billing activation, AI provider calls, database setup, deployment, or later stages.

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
- TypeScript type-check and production build pass in CI.

Current progress:

- Initial scaffold committed on branch `stage-1-foundation`.
- Fastify health endpoint and static frontend are implemented.
- CI workflow is configured; successful execution is still required.
- Android browser acceptance test is still required.
- No deployment or external service setup has been performed.

Stage 2 — Database and authentication

- Configure Supabase only after a fresh $0-plan and eligibility review.
- Create SQL schema.
- Implement and test RLS.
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
- Deploy private application only after separate review and authorization.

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
- Obtain separate owner release approval.

Global rules

- No secrets in GitHub.
- No paid AI requests without authorization.
- No unverified compatibility claims.
- Keep working features stable.
- Back up before major changes.
- Test on the owner's Android device throughout development.
- Do not weaken worker isolation to fit a free hosting tier.
- Keep the app private-first; public release is optional and requires separate approval.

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

Stage 0 owner decisions recorded — 2026-12-26:
- Initial target: Minecraft Bedrock 26.70 (official changelog label 1.26.70).
- Future releases: evaluate and test each new Minecraft version; add it to the supported matrix only after verification. Existing projects retain their pinned version.
- Script APIs: both Stable and Beta supported as separate compatibility profiles. Stable is the default recommendation; Beta is opt-in, labelled experimental and requires the corresponding world experiment.
- Product scope: all planned addon categories remain in the full product target.
- 3D sequencing: deliver AI generation, preview, validation and export first; build advanced ICE MODEL STUDIO editing alongside it after Blockbench and Android verification.
- Audience: private-first; public release is optional and requires a separate owner decision after extensive testing.
- Testing: owner can test generated builds in Android Minecraft.
- Budget: strict $0; no paid service, trial, API call or payment activation without separate explicit approval.

Stage 0 approved by the owner on 2026-12-26 for progression into Stage 1 foundation. Remaining technical verification is tracked as gates for the relevant later work; it must not be represented as completed.
