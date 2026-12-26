ICE BUILDER AI — Backend API Design

Developer: ICE SOLO TEAM
Status: DESIGN ONLY

1. Backend

- Node.js
- TypeScript
- Fastify
- Supabase

2. API principles

- REST API.
- JSON request and response bodies.
- Authenticated routes.
- Input validation.
- Consistent error responses.
- Rate limiting.
- Versioned endpoints under "/api/v1".

3. Authentication

Supabase Auth provides user authentication.

The backend verifies access tokens and obtains the authenticated user identity.

4. Planned endpoints

Projects

- POST "/api/v1/projects"
- GET "/api/v1/projects"
- GET "/api/v1/projects/:id"
- PATCH "/api/v1/projects/:id"
- DELETE "/api/v1/projects/:id"

Agents

- POST "/api/v1/projects/:id/tasks"
- GET "/api/v1/projects/:id/tasks"
- GET "/api/v1/tasks/:id"
- POST "/api/v1/tasks/:id/cancel"

Files

- GET "/api/v1/projects/:id/files"
- POST "/api/v1/projects/:id/files"
- GET "/api/v1/projects/:id/files/:fileId"
- POST "/api/v1/projects/:id/files/:fileId/rollback"

Builds

- POST "/api/v1/projects/:id/builds"
- GET "/api/v1/projects/:id/builds"
- GET "/api/v1/builds/:id"
- GET "/api/v1/builds/:id/download"

Providers

- GET "/api/v1/providers"
- GET "/api/v1/usage"

3D

- POST "/api/v1/projects/:id/models/generate"
- GET "/api/v1/projects/:id/models"
- POST "/api/v1/projects/:id/models/:modelId/validate"
- POST "/api/v1/projects/:id/models/:modelId/export"

5. Authorization

Every project endpoint must verify project ownership.

Never trust IDs or permissions supplied by the frontend.

6. Error response

Use a consistent structure:

- error code
- readable message
- request ID
- optional validation details

Never expose secrets or internal stack traces.

7. Long-running tasks

Agent tasks and builds must run asynchronously.

Provide task status and progress through polling initially. Realtime updates may be added later.

8. Pending decisions

- Exact request schemas.
- Response schemas.
- Pagination.
- Rate limits.
- Realtime transport.
- API documentation.
- Idempotency for build requests.

Rule: All endpoints must be documented, authenticated where required and validated before implementation.

9. API conventions and response envelope

All routes use /api/v1 and HTTPS in deployed environments.

Successful responses should use a consistent envelope:
- data: the requested resource or result.
- meta: optional pagination, version or status metadata.
- request_id: identifier for support and tracing.

Errors should use:
- error.code: stable machine-readable code.
- error.message: safe user-facing explanation.
- error.details: optional field-level validation information, with secrets removed.
- request_id: trace identifier.

Use appropriate HTTP status codes, including 400 for malformed input, 401 for missing/invalid authentication, 403 for insufficient permission, 404 for inaccessible or missing resources, 409 for state/version conflicts, 413 for oversized uploads, 422 for valid JSON with invalid domain data, 429 for rate limits, and 5xx for unexpected server errors. Do not reveal whether another user's private resource exists; return a safe not-found response where appropriate.

10. Authentication and authorization

- Verify Supabase access tokens on every protected request.
- Derive user identity from the verified token, never from a user_id supplied in the request body.
- Verify project ownership and resource-to-project relationships on the server for every operation.
- Apply authorization to nested resources such as tasks, files, models, builds, messages and approvals.
- Keep service-role credentials in the backend only.
- Use explicit permission checks for destructive operations and approval-gated actions.
- Public endpoints should be limited to health/readiness checks and other deliberately public information.
- Rate-limit authentication-sensitive and resource-intensive routes.
- Avoid leaking private project metadata in error messages.

11. Project API details

POST /api/v1/projects
- Input: name, optional description, target Minecraft version, Script API version and allowed project settings.
- Server assigns owner_id and project ID.
- Validate target versions and setting values.
- Return created project and initial configuration.

GET /api/v1/projects
- Return only projects owned by the authenticated user.
- Support cursor pagination and stable ordering.

GET /api/v1/projects/:id
- Return project metadata, settings and summary counts only.
- Do not return every file or full agent conversation in this response.

PATCH /api/v1/projects/:id
- Allow only explicitly editable fields.
- Use an updated_at or version precondition to prevent lost updates.
- Do not allow changing owner_id or trusted status fields.

DELETE /api/v1/projects/:id
- Treat deletion as a controlled workflow.
- Require confirmation and check for active runs/builds.
- Define soft-delete, storage cleanup and backup retention behavior before enabling.
- Never immediately cascade-delete unrelated or shared resources.

12. Agent run and task API

POST /api/v1/projects/:id/runs
- Create a user-requested coordinated run from a validated request.
- Support an idempotency key to prevent accidental duplicate runs.
- Return run_id, accepted status and request_id; do not wait for the entire run to finish.

GET /api/v1/projects/:id/runs
- List project runs with cursor pagination and status filters.

GET /api/v1/runs/:runId
- Return run status, timestamps, pause/cancel state and a safe progress summary.

POST /api/v1/runs/:runId/pause
- Stop scheduling new tasks and request safe pause of active work where supported.

POST /api/v1/runs/:runId/resume
- Resume only after checking project ownership, quota, dependencies and worker availability.

POST /api/v1/runs/:runId/cancel
- Prevent new task scheduling and request cancellation of active operations where supported.
- Return accepted cancellation status; final task outcomes may arrive asynchronously.

GET /api/v1/projects/:id/tasks and GET /api/v1/tasks/:id
- Return task state, agent role, safe progress, dependencies, timestamps and result references.
- Do not expose hidden reasoning, private provider prompts or secret tool payloads.

POST /api/v1/projects/:id/tasks
- Reserve for authorized task creation or controlled internal orchestration; ordinary user work should normally create a run rather than arbitrary agent tasks.
- Validate task type, scope, permissions and dependencies server-side.

13. File API and upload safety

- List logical project files with pagination.
- Upload through signed, short-lived upload authorization or a controlled backend upload route.
- Enforce file-size limits, allowed content types, normalized paths and per-project storage quotas.
- Reject path traversal, duplicate path collisions and unauthorized overwrites.
- Create immutable file versions and content hashes.
- Use If-Match/version preconditions for edits and rollbacks.
- Rollback creates a new current version; historical versions remain immutable.
- Download links must be short-lived and authorized.
- Do not trust filenames, MIME types or paths supplied by the client; inspect uploaded content before processing.

14. Build API details

POST /api/v1/projects/:id/builds
- Input: selected immutable project snapshot, target version and requested validation profile.
- Support idempotency keys.
- Return build_id and QUEUED/ACCEPTED status quickly.
- Never package a moving set of files; bind the build to exact file-version IDs.
- Require mandatory validation gates before marking a build APPROVED.

GET /api/v1/builds/:id
- Return state, progress summary, validation evidence, timestamps and safe error details.

GET /api/v1/builds/:id/download
- Authorize project ownership and approved build status.
- Return a short-lived download URL or stream the artifact.
- Never expose storage credentials or permanent public paths.

15. 3D and asset API

POST /api/v1/projects/:id/models/generate
- Accept a structured model brief, target format and supported capability options.
- Return an asynchronous job/model request ID.
- Validate that requested operations are supported by the selected engine and available quota.

GET /api/v1/projects/:id/models
- List model assets and their version/status metadata.

POST /api/v1/projects/:id/models/:modelId/validate
- Validate a specific immutable model version against the target Bedrock format and compatibility rules.
- Return structured issues and validation evidence.

POST /api/v1/projects/:id/models/:modelId/export
- Export only validated, authorized model versions in supported formats.
- Do not claim an export was tested in-game unless that test actually occurred.

ICE MODEL STUDIO / ICE BRIDGE integration:
- Keep the studio integration behind a versioned adapter boundary.
- Define an explicit, authenticated import/export contract after the Blockbench technical and licensing investigation.
- Do not expose arbitrary filesystem access or unrestricted plugin execution through the API.
- Do not assume iframe embedding or full Android feature parity.

16. Provider and usage API

GET /api/v1/providers
- Return only safe provider availability and capability metadata.
- Do not reveal API keys, secret account details or internal credentials.
- Distinguish configured, eligible, temporarily unavailable, quota-exhausted and disabled states.

GET /api/v1/usage
- Return usage summaries and budget status scoped to the authenticated user.
- Clearly distinguish provider-reported usage from estimates.
- Do not expose other users' usage.

Provider calls must be initiated by trusted backend orchestration, not direct browser access to provider credentials. A server-side budget check must happen before every call. Paid providers remain disabled unless explicit approval and a configured budget permit them.

17. Events and realtime updates

Initial implementation recommendation: authenticated polling for run/task/build status.

- Use cursor or updated_since polling with bounded response sizes.
- Add realtime transport only after authorization, reconnect, event ordering and subscription isolation are designed.
- Every event must be scoped to a project the user owns.
- Do not broadcast private project events through public channels.
- Event consumers must tolerate duplicate delivery and reconnect gaps.
- Use event IDs and timestamps; clients should refresh canonical resource state after reconnect.

18. Pagination, filtering and limits

- Use cursor pagination for potentially large collections.
- Define a maximum page size and server-side defaults.
- Validate sort fields and filter values against allowlists.
- Bound request body sizes, upload sizes, prompt lengths, task fan-out and build frequency.
- Return pagination cursors in meta.
- Avoid offset pagination for rapidly changing task/event feeds where records may be skipped or duplicated.

19. Rate limiting, idempotency and concurrency

- Apply per-user, per-project and per-route limits.
- Use stricter limits for AI generation, model generation, uploads and builds.
- Return 429 with a safe retry hint when appropriate.
- Require idempotency keys for run creation, build creation and other non-repeatable operations.
- Store idempotency result and scope so the same key cannot be reused for a different user or payload.
- Use optimistic concurrency/version preconditions for project settings and file changes.
- Enforce worker/provider concurrency in the backend, not only in the client.

20. API documentation and versioning

- Publish an OpenAPI specification for the implemented API.
- Keep request/response schemas versioned and validate them at runtime.
- Document authentication, permissions, limits, error codes and asynchronous state transitions.
- Make breaking changes under a new API version or a documented migration period.
- Keep internal agent-to-agent messages separate from public client API contracts.
- Add contract tests for every route before implementation is considered complete.

21. Operational endpoints and observability

- Provide minimal liveness and readiness endpoints without secrets or private configuration.
- Attach request IDs to logs and error responses.
- Record latency, status codes, rate-limit events, task transitions and safe provider error categories.
- Redact access tokens, API keys, private prompt content and signed URLs from logs.
- Health endpoints must not expose environment variables, dependency credentials or detailed infrastructure information.

22. Pending decisions before implementation

- Exact TypeScript request and response schemas.
- OpenAPI generation and validation approach.
- Final endpoint naming and resource relationships.
- Cursor format and page-size limits.
- Per-route rate limits and upload quotas.
- Idempotency storage and expiry.
- File upload transport and signed URL policy.
- Polling interval and later realtime design.
- Cancellation and pause semantics per worker/provider.
- API contract and authorization test plan.

Rule: All endpoints must be documented, authenticated where required and validated before implementation. This update is design-only; no API routes have been implemented and no deployment configuration has changed.
