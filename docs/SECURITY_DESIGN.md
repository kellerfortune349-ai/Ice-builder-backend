ICE BUILDER AI — Security Design

Developer: ICE SOLO TEAM
Status: DESIGN ONLY

1. Security objectives

Protect user accounts, projects, files, AI credentials and build workers.

2. Authentication

- Supabase Auth.
- Verify tokens on protected backend routes.
- Enforce authorization on every project operation.
- Provide secure logout and session handling.

3. Database security

- Enable Row Level Security.
- Users can only access their own project records.
- Related records must verify project ownership.
- Restrict administrative database operations.

4. Secret management

- Store API keys on the server.
- Use secure environment variables or a secrets manager.
- Never commit credentials to GitHub.
- Never return credentials to the frontend.
- Redact secrets from logs.
- Rotate compromised credentials.

5. File security

- Private storage buckets.
- Authorized uploads and downloads.
- File size limits.
- File type validation.
- Safe file paths.
- Protection against path traversal.
- Project ownership checks.

6. AI agent permissions

- Agents receive only the access required for their tasks.
- Tool calls use an allowlist.
- Validate all generated operations.
- Require approval for sensitive actions.
- Record important changes.

7. Build worker security

- Isolated execution.
- No unrestricted host access.
- Resource limits.
- Timeouts.
- Controlled network access.
- Temporary workspace cleanup.

8. API protection

- Rate limiting.
- Input validation.
- Request size limits.
- Secure CORS configuration.
- Consistent error handling.
- Audit logging.

9. Financial protection

- Paid AI usage disabled by default.
- Enforce spending limits.
- Track provider usage.
- Never silently switch to paid providers.

10. Recovery

- Project version history.
- Backups.
- Restore procedures.
- Incident logging.

11. Pending decisions

- Exact RLS policies.
- Authentication settings.
- Secrets manager.
- Upload restrictions.
- Worker isolation method.
- Backup schedule.
- Security testing checklist.

Rule: Security must be enforced by the backend, not merely by hiding frontend controls.

12. Threat model and security boundaries — research refinement

Treat all browser input, uploaded files, AI responses, generated code, third-party API responses and imported model projects as untrusted.

Primary risks to design against:
- Broken object-level authorization: guessing or changing project, task, model or build IDs must never grant access.
- Broken authentication and session handling: protect tokens, use secure transport, expire/revoke sessions appropriately and avoid leaking tokens through logs or URLs.
- Mass assignment and property-level authorization: clients must not set owner IDs, billing status, provider costs, approval results, task ownership or other trusted fields.
- Unbounded resource consumption: cap request sizes, prompt lengths, upload sizes, archive entry counts, build duration, model complexity, task fan-out and per-user concurrency.
- Unsafe file/archive processing: defend against path traversal, absolute paths, symbolic links, duplicate normalized paths, oversized expanded archives and unexpected file types.
- Server-side request forgery: do not fetch arbitrary URLs supplied by users or AI agents. If remote fetching is ever required, use a strict hostname allowlist, block private/internal address ranges and revalidate redirects.
- Prompt injection and untrusted agent output: file contents and external responses are data, not system instructions. Agent tools must be allowlisted and outputs schema-validated.
- Cross-site scripting and unsafe rendering: render user/AI text as text by default; sanitize any explicitly supported rich content and use a restrictive Content Security Policy.
- Supply-chain risk: pin dependencies, review updates, scan dependencies and keep build tools minimal.
- Cost abuse: enforce server-side quotas before every expensive action and fail closed when price or billing status is unknown.

13. File and archive processing rules

- Normalize every path and reject traversal, absolute paths, drive prefixes, null bytes and path collisions.
- Reject symbolic links and special files in uploaded archives.
- Enforce maximum compressed size, expanded size, file count, per-file size and compression ratio.
- Inspect actual file signatures/content; do not trust extensions or client MIME headers.
- Extract only into a fresh per-job workspace with no shared writable directories.
- Do not execute uploaded or AI-generated JavaScript during static validation.
- Never run arbitrary shell commands supplied by a user, file or model.
- Delete temporary workspaces after success, failure or timeout.
- Keep the original uploaded artifact immutable and record a checksum.

14. Worker isolation baseline

A worker must have:
- A per-job isolated workspace and unprivileged runtime identity.
- Read access only to the selected immutable project snapshot.
- Write access only to its own output directory.
- CPU, memory, disk, process-count and wall-clock limits.
- No Docker socket, host filesystem, cloud metadata endpoint or deployment secret access.
- Network disabled by default; explicitly allow only required provider endpoints when a task needs them.
- A narrow result-upload channel and structured logs with secrets redacted.

If the chosen free hosting platform cannot provide the required isolation, do not run untrusted build tasks there. Keep the worker host undecided rather than weakening the security boundary.

15. Supabase security implementation guidance

- Enable RLS on every table exposed through the Data API.
- Review both PostgreSQL grants and RLS policies; policies alone do not remove broad grants.
- Use least-privilege grants for anon and authenticated roles.
- Keep service-role/secret keys exclusively on trusted servers; these keys bypass RLS.
- Make Storage buckets private and write explicit policies for upload, download, list, move and delete operations.
- Authorize nested records through their owning project, not a browser-supplied owner ID.
- Add automated policy tests, including cross-account access attempts.
- Do not treat an unguessable object name as access control.

16. Security acceptance gates

Before private testing:
- Cross-account project/task/file/model/build access tests pass.
- RLS and Storage policy tests pass.
- Secrets are absent from Git history, client bundles and logs.
- Upload/archive abuse tests pass within configured limits.
- Worker escape and network-isolation checks pass for the selected runtime.
- Rate limits and budget hard stops are verified server-side.
- Account/project deletion and backup-retention behavior is documented.
- Security headers, HTTPS, CORS and session handling are reviewed.

17. Research references

- OWASP API Security Top 10 (2023): https://api-security.owasp.org/editions/2023/en/0x11-t10/
- OWASP API4 resource-consumption prevention: https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption/
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Storage access control: https://supabase.com/docs/guides/storage/security/access-control
- Supabase secure-data guidance: https://supabase.com/docs/guides/database/secure-data

Research date: 2026-12-26. Recheck platform documentation before implementation.

18. Decisions still requiring verification

- Exact account eligibility, age requirements and terms for every service used by the product.
- Final authentication/session configuration.
- Exact SQL grants, RLS policies and Storage policies.
- Worker host and demonstrable isolation guarantees.
- Upload and archive numeric limits.
- Backup/restore capability and retention periods.
- Security test tooling and release checklist.

No security controls have been implemented or tested. This document is a design specification only.
