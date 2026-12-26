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