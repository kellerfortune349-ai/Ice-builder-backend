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