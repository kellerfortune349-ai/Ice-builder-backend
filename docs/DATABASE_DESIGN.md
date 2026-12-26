ICE BUILDER AI — Database Design

Developer: ICE SOLO TEAM
Status: DESIGN ONLY — NOT IMPLEMENTED

1. Database provider

Supabase PostgreSQL.

Supabase Auth handles user authentication. PostgreSQL stores application data. Supabase Storage stores project files and generated assets.

2. Database tables

profiles

Stores user profile information.

- id — UUID, linked to authenticated user
- display_name — text
- created_at — timestamp

projects

Stores addon projects.

- id — UUID
- owner_id — UUID
- name — text
- description — text
- minecraft_version — text
- script_api_version — text
- status — text
- created_at — timestamp
- updated_at — timestamp

agent_tasks

Tracks work assigned to AI agents.

- id — UUID
- project_id — UUID
- agent_type — text
- task_description — text
- status — text
- priority — integer
- assigned_model — text
- attempts — integer
- created_at — timestamp
- completed_at — timestamp

project_files

Tracks project files and their versions.

- id — UUID
- project_id — UUID
- file_path — text
- storage_path — text
- file_type — text
- version — integer
- edited_by — text
- review_status — text
- created_at — timestamp

agent_messages

Stores structured agent communications.

- id — UUID
- project_id — UUID
- task_id — UUID
- sender_agent — text
- receiver_agent — text
- message_type — text
- message_data — JSONB
- created_at — timestamp

bug_reports

Stores detected issues.

- id — UUID
- project_id — UUID
- task_id — UUID
- severity — text
- description — text
- status — text
- attempts — integer
- created_at — timestamp

builds

Stores generated addon builds.

- id — UUID
- project_id — UUID
- build_status — text
- output_storage_path — text
- validation_results — JSONB
- created_at — timestamp

provider_usage

Tracks AI provider usage.

- id — UUID
- project_id — UUID
- provider — text
- model — text
- agent_type — text
- input_usage — integer
- output_usage — integer
- estimated_cost — numeric
- created_at — timestamp

3. Relationships

- One user can own multiple projects.
- One project can contain multiple tasks.
- One project can contain multiple files.
- One project can contain multiple agent messages.
- One project can contain multiple bug reports.
- One project can contain multiple builds.
- One project can have multiple provider usage records.

4. Security

- Supabase Row Level Security must be enabled.
- Users can only access their own projects.
- Related project records must inherit project ownership checks.
- Storage buckets must be private.
- Backend service credentials must never appear in frontend code.
- Never trust a project owner ID supplied by the browser without verifying it against the authenticated user.
- AI provider API keys must be stored securely on the backend.

5. Important indexes

Plan indexes for:

- projects.owner_id
- agent_tasks.project_id and status
- project_files.project_id
- agent_messages.project_id and created_at
- bug_reports.project_id and status
- builds.project_id and created_at
- provider_usage.project_id and created_at

Unique constraints should prevent duplicate file-version records and invalid task relationships.

6. Storage buckets

Proposed private buckets:

- project-files
- generated-textures
- generated-models
- addon-builds
- project-backups

File access must be authorized through project ownership.

7. Data retention

- Keep project history.
- Keep build and validation history.
- Record agent task failures.
- Allow project backups and recovery.
- Define deletion and retention policies before production.

8. Pending decisions

Before implementation, finalize:

- Exact SQL schema and foreign keys.
- Full RLS policies.
- Storage policies.
- Queue and task concurrency strategy.
- File versioning and rollback strategy.
- Usage limits and retention periods.

Rule: This document describes the planned database. No database has been created yet.

9. Data model refinement — proposed design

The existing table list is the starting point, not a finalized SQL schema. The following additions make task recovery, file history, approvals and project memory explicit.

profiles
- Keep id linked to the authenticated Supabase user.
- Store only profile fields needed by the product.
- Do not store passwords, provider API keys or unnecessary sensitive personal data.

projects
- Add archived_at (nullable timestamp) and deleted_at (nullable timestamp or use a documented soft-delete policy).
- Keep owner_id immutable through ordinary client operations.
- Store the selected Minecraft and Script API versions as explicit project configuration.
- Use a constrained status set, for example DRAFT, ACTIVE, PAUSED, BUILDING, COMPLETED, ARCHIVED, ERROR.
- Store project preferences separately if they become large or frequently changing.

project_settings
- Optional one-to-one project configuration record.
- Stores selected target versions, enabled engines, user-approved capabilities, validation preferences and project-level limits.
- Do not store credentials or unrestricted executable instructions here.

agent_tasks
- Add parent_task_id (nullable), task_type, input_refs JSONB, output_ref (nullable), acceptance_criteria JSONB, dependency_count or derive dependencies from a relation table, attempt_limit, deadline_at, started_at, updated_at, error_code and error_summary.
- Keep status values constrained to the documented lifecycle.
- Store only concise task inputs in the row; larger prompts/results should be stored as protected records or files.
- A task must be scoped to one project and one authorized run.

task_dependencies
- id, project_id, task_id, depends_on_task_id, created_at.
- Foreign keys must ensure both tasks belong to the same project.
- Unique(task_id, depends_on_task_id); reject self-dependencies and detect cycles in the backend before scheduling.

agent_runs
- Represents one user-requested coordinated run.
- Fields: id, project_id, requested_by, status, request_summary, plan_ref, pause_requested_at, cancel_requested_at, started_at, completed_at, created_at, updated_at.
- Keeps a complete run separate from its individual tasks.
- Enforce project ownership and authorized user access.

agent_events
- Append-only event history for task and run transitions.
- Fields: id, project_id, run_id, task_id (nullable), event_type, actor_type, actor_id (nullable), payload JSONB, idempotency_key, created_at.
- Add unique constraints for idempotency keys within the appropriate scope.
- Validate event payloads server-side and avoid storing secrets or full sensitive prompts in event logs.

agent_messages
- Keep structured agent-to-agent messages, but link them to run_id and task_id where applicable.
- Fields should include schema_version and message_type.
- Treat message_data as untrusted JSON and validate it against the schema for that message type.
- Store references to large attachments rather than embedding binary data or huge text in JSONB.

project_memory
- Store durable, approved project facts and decisions separately from temporary run context.
- Fields: id, project_id, memory_type, content JSONB or protected content reference, source_ref, approved_by, version, created_at, updated_at, archived_at.
- Memory types may include REQUIREMENT, DECISION, CONFIGURATION, COMPATIBILITY_NOTE and OPEN_ISSUE.
- Preserve provenance: identify whether an item came from the user, a reviewed document, a tool result or an agent suggestion.
- Agent suggestions must not silently become confirmed project facts.
- Support versioning and correction of outdated decisions.

project_files and file_versions
- project_files represents the logical file path within a project.
- Enforce unique(project_id, normalized_file_path); normalize separators and reject traversal segments such as ../.
- file_versions stores immutable versions: id, project_file_id, version_number, storage_path, content_hash, size_bytes, created_by, source_task_id, review_status, created_at.
- Enforce unique(project_file_id, version_number) and unique storage paths.
- The current version pointer must only advance after a successful version check and approved integration.
- Never overwrite an older object in storage; create a new immutable version.
- Rollback creates a new current version referencing or copying a previously approved content snapshot; it does not erase history.
- Record content hashes so corrupted or unexpectedly changed files can be detected.

bug_reports
- Add stable issue key, affected file-version references, reproduction steps, expected result, observed result, severity, status, assigned_task_id and resolved_at.
- Keep status and severity constrained to known values.
- Do not mark a bug resolved until the relevant validation has been rerun.

builds
- Link each build to an immutable project snapshot or manifest of exact file-version IDs.
- Record builder version, target Minecraft version, Script API version, validation profile, validation results, output checksum, artifact size and timestamps.
- A build must not silently use files changed after the build started.
- Store validation evidence separately or as structured JSON with a schema version.
- Distinguish static validation from actual in-game testing; only record in-game test evidence when a real test was performed.

provider_usage
- Add run_id, task_id, request_id, provider, model, capability, input_tokens, output_tokens, cached_tokens where available, duration_ms, outcome, error_code, estimated_cost and billing_currency.
- Store provider-reported usage separately from estimates.
- Record whether a request was permitted under the active budget policy.
- Never log API keys, authorization headers or full private prompt content.

usage_budgets
- Track project and account limits, time window, maximum requests/tokens/cost, current measured usage and enforcement state.
- Enforce budget limits in the backend before calling a provider; frontend checks are not sufficient.
- With the $0 default, block requests when cost cannot be verified as zero or an explicitly approved free allowance is unavailable.
- Do not silently fall back to a paid provider.

approvals
- Record user approval gates for sensitive or consequential actions, such as enabling a provider, allowing paid usage, changing a protected project decision, or publishing/sharing an artifact.
- Fields: id, project_id, run_id, action_type, requested_details, status, requested_at, decided_at, decided_by.
- An approval is valid only for the exact action and scope described; changed parameters require a new approval.

10. Relationships and integrity

- Auth user → profile → projects.
- Project → settings, runs, tasks, files, messages, events, memory, bug reports, builds, usage and approvals.
- Run → tasks and run events.
- Task → dependencies, messages, events, source/output references, bug reports and usage records.
- Logical project file → immutable file versions.
- Build → exact immutable file-version snapshot.
- Enforce foreign keys and same-project consistency; do not rely on the frontend to maintain relationships.
- Use database transactions for state transitions that must update multiple related rows together.

11. Security and Row Level Security

- Enable RLS on every table exposed through the Supabase client.
- Users may select and modify only records belonging to projects they own, subject to each table's allowed operations.
- For nested records, authorize through the owning project relationship, not a browser-supplied owner_id.
- Do not allow clients to directly set trusted fields such as owner_id, approval actor, provider cost, task assignment, final build approval or system event actor.
- Prefer backend-controlled writes for tasks, events, usage, approvals and build records.
- Keep service-role credentials exclusively in trusted backend environments; never put them in browser bundles or mobile clients.
- Storage policies must verify project ownership and approved path prefixes; random object names are not an authorization mechanism.
- Validate file size, type, path and content before accepting uploads or processing artifacts.
- Use private buckets and short-lived authorized download links where appropriate.
- Define account deletion and project deletion as explicit workflows that cover database rows, storage objects, backups and retention obligations.

12. Indexes and constraints

In addition to the initial indexes, evaluate:
- agent_runs(project_id, created_at).
- agent_tasks(run_id, status, priority).
- task_dependencies(task_id) and task_dependencies(depends_on_task_id).
- agent_events(project_id, created_at) and agent_events(run_id, created_at).
- project_memory(project_id, memory_type, updated_at).
- file_versions(project_file_id, version_number).
- bug_reports(project_id, status, severity).
- builds(project_id, created_at).
- provider_usage(project_id, created_at) and provider_usage(run_id, task_id).
- approvals(project_id, status, requested_at).

Use indexes only where supported by expected queries; every index adds storage and write overhead. Add database constraints for status enums/checks, nonnegative usage/cost/size values, unique file paths and version numbers, and valid foreign-key relationships.

13. Storage and backups

Proposed private buckets remain:
- project-files
- generated-textures
- generated-models
- addon-builds
- project-backups

Storage conventions:
- Prefix objects by opaque project ID and logical file ID, not user-controlled path fragments.
- Keep immutable versioned objects.
- Store metadata and content hashes in PostgreSQL.
- Apply size limits and lifecycle cleanup for temporary files.
- Never assume a free hosting tier provides durable backups; verify backup and recovery capabilities before production.
- Provide user-initiated project export and documented restore procedures.
- Test restore from a backup before claiming recovery is reliable.

14. Retention and deletion policy — pending product decision

Before production, define separate retention periods for:
- Active project files and version history.
- Agent task/event logs.
- Agent messages and temporary prompts.
- Build artifacts and validation reports.
- Usage/billing records.
- Deleted projects and backups.

Provide a clear user-facing project export and deletion process. Deletion must account for related rows, storage objects and backup expiry. Do not promise immediate erasure from backups until the underlying retention process supports it.

15. Recommended project-memory behavior

- Store original user requirements as immutable source records or versioned snapshots.
- Store confirmed decisions with source and approval metadata.
- Keep temporary agent scratch notes separate from durable project memory.
- Summarize long histories into compact context while retaining links to source records.
- When a decision changes, create a new version and mark the old one superseded; do not silently rewrite history.
- Agents must distinguish confirmed requirements, proposals, assumptions and unresolved questions.
- Before a task starts, load only the relevant project settings, confirmed decisions, source files and dependency outputs.

16. Recovery and consistency

- Persist task state transitions and event records transactionally where possible.
- Use idempotency keys for task creation, provider requests where supported, file integration and build requests.
- A worker lease/heartbeat design is still required; stale RUNNING tasks must be reconciled after timeout or restart.
- Reconcile storage objects with database metadata after interrupted uploads or deletions.
- Keep build snapshots immutable so later file edits cannot alter a previously generated build.
- Record enough metadata to resume safely, but never store provider secrets in task payloads or project memory.

17. Pending decisions before implementation

- Final SQL types, enums, constraints and foreign keys.
- Exact RLS policies and security tests for every table.
- Whether project memory content is stored in JSONB, relational rows or protected object storage.
- Queue/worker lease and heartbeat design.
- File diff storage versus full immutable snapshots.
- Retention, export, deletion and backup schedules.
- Per-account and per-project quotas.
- Audit-event access and retention.
- Migration and rollback strategy.
- Restore testing and disaster-recovery expectations.

Rule: This document describes the planned database. No database has been created, no migrations have been run and no application code has been changed by this document update.
