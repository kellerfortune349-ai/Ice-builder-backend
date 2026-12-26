ICE BUILDER AI — Agent Orchestration System

Developer: ICE SOLO TEAM
Status: DESIGN ONLY — NOT IMPLEMENTED

1. Purpose

Coordinate eight specialized AI agents to plan, develop, inspect and validate Minecraft Bedrock addons.

2. The eight agents

1. Project Manager

- Receives project requests.
- Creates the task plan.
- Assigns work.
- Tracks progress.
- Resolves task dependencies.

2. Prompt Engineer

- Converts user ideas into precise specifications.
- Identifies missing requirements.
- Maintains the original project requirements.

3. Bedrock Architect

- Designs addon structure.
- Selects compatible APIs.
- Plans gameplay systems.
- Defines file dependencies.

4. Main Coder

- Writes JavaScript and JSON.
- Implements gameplay features.
- Integrates approved components.

5. Visual Designer

- Creates textures and visual assets.
- Plans models and animations.
- Maintains visual consistency.

6. Bug Hunter

- Independently reviews generated work.
- Detects bugs.
- Produces reproducible bug reports.
- Requests fixes.

7. Compatibility Tester

- Checks manifests and UUIDs.
- Checks dependencies and file references.
- Checks Minecraft and Script API compatibility.

8. Final Reviewer

- Checks requirements coverage.
- Reviews test results.
- Approves or rejects the final build.

3. Task lifecycle

PENDING → ASSIGNED → RUNNING → COMPLETED

Additional states:

- FAILED
- BLOCKED
- UNDER_REVIEW
- FIX_REQUIRED
- CANCELLED

4. Communication events

Agents communicate through structured messages.

Supported event types:

- TASK_CREATED
- TASK_ASSIGNED
- TASK_STARTED
- TASK_COMPLETED
- TASK_FAILED
- REVIEW_REQUESTED
- BUG_FOUND
- FIX_REQUIRED
- BUILD_APPROVED
- BUILD_REJECTED

5. Parallel execution

Independent tasks may run simultaneously.

Dependent tasks must wait for their prerequisites.

The scheduler must:

- Track task dependencies.
- Prevent duplicate assignments.
- Limit concurrent tasks.
- Respect provider rate limits.
- Handle failed tasks.
- Avoid circular dependencies.

6. File ownership

Every active task must declare:

- Files it may read.
- Files it may modify.
- Files it may create.

Two agents must not silently overwrite the same file.

Changes require version checks and conflict resolution.

7. Shared memory

Project memory contains:

- Original requirements.
- Technical specifications.
- Minecraft version.
- Script API version.
- Confirmed decisions.
- Task history.
- File versions.
- Bug reports.
- Test results.
- Unresolved issues.

Separate permanent project information from temporary task state.

8. Repair cycle

1. Bug Hunter reports an issue.
2. Project Manager assigns a repair task.
3. Main Coder or relevant specialist attempts a fix.
4. Compatibility Tester checks the result.
5. Bug Hunter reviews again.

Repair attempts must be limited and configurable.

After the limit, report the unresolved issue to the user.

9. Approval

Final Reviewer approves only when all required validation gates pass.

Possible results:

- APPROVED
- PARTIAL
- REJECTED

The user may pause or cancel work at any time.

10. Monitoring

The dashboard displays:

- Agent name.
- Current task.
- Status.
- Assigned model.
- Progress.
- Errors.
- Repair attempts.

11. Security

Agents operate with scoped permissions.

They cannot:

- Read another user's project.
- Access secret credentials.
- Modify unauthorized files.
- Execute arbitrary host commands.

All tool operations must be validated by the backend.

12. Pending decisions

Before implementation, define:

- Exact task JSON schemas.
- Queue technology.
- Concurrency limits.
- Dependency graph format.
- Retry and timeout policies.
- Agent permission matrix.
- Event persistence and recovery.

Rule: This is the planned orchestration design. No agents are running yet.

13. Agent execution model — proposed design

The eight agents are logical specialists coordinated by the backend. They are not eight separate servers, permanent background processes, or mandatory separate AI subscriptions.

- A single orchestration service creates and schedules agent tasks.
- A shared Model Router selects an eligible model for each task.
- Each agent has a role prompt, task permissions, allowed tools, input schema and required output schema.
- Multiple agents may use the same provider/model with different role instructions.
- A task is not considered complete merely because a model returned text; its output must pass schema and permission checks.

14. Task contract

Every task should carry a structured record containing:

- task_id and project_id.
- agent_role and task_type.
- status and priority.
- concise objective and acceptance criteria.
- required input references and source file versions.
- declared read, create and modify file permissions.
- dependency task IDs.
- selected provider/model and capability requirements.
- attempt count, deadline and timeout.
- structured result reference or error classification.
- created_at, started_at and completed_at timestamps.

Large source files should be passed by authorized file reference and relevant excerpts, not copied wholesale into every agent prompt.

15. Dependency-aware scheduling

Represent a project plan as a directed acyclic graph (DAG).

- A task becomes eligible only after all required dependencies have completed successfully.
- Independent eligible tasks may run concurrently.
- Tasks with unresolved dependencies remain BLOCKED or PENDING.
- Reject cycles before execution.
- Enforce configurable per-project and global concurrency limits.
- The scheduler must also respect provider rate limits, remaining quota, worker capacity and user pause/cancel state.
- If a task fails, mark dependent tasks BLOCKED and explain which prerequisite failed; do not pretend the downstream work completed.

Initial safe operating posture: begin with a small configurable concurrency limit and increase only after load, quota and conflict tests. No fixed production concurrency number is approved yet.

16. Model routing for agents

- Resolve the agent role into task capabilities, such as planning, Bedrock JSON authoring, code generation, code review, image generation or structured extraction.
- Filter out providers/models that do not support the required capability, are ineligible, have exhausted quota, or would incur unauthorized cost.
- Select among remaining candidates using quality requirements, context capacity, latency, quota and estimated cost.
- Use the same model for multiple roles when suitable; role separation comes from prompts, schemas and permissions.
- Require an independent review pass for critical outputs where practical; the reviewer should not simply repeat the generator's result.
- Image generation is a separate capability and must not be assumed available from a text model.

17. Events, persistence and recovery

Persist task state and important events so a page refresh, mobile disconnect or backend restart does not erase project progress.

- Store task records, dependency links, event history, attempt counts and result references.
- Use unique task and event IDs and idempotency keys for operations that may be retried.
- Record state transitions and reject invalid transitions.
- Treat worker messages as untrusted input; validate sender, project ownership, task assignment and payload schema.
- On restart, recover eligible queued tasks and reconcile tasks that were interrupted while RUNNING.
- Do not execute a task twice merely because an acknowledgement was lost; use idempotent task handling and explicit attempt records.
- Keep an auditable history of assignments, file changes, approvals, failures and cancellations.

18. File ownership and integration

- Tasks declare read/write/create permissions before starting.
- Prefer one active writer per file at a time.
- Agents may work on separate files in parallel.
- For shared files, use an explicit integration task or controlled patch/merge process.
- Verify the source file version before applying changes; reject stale writes and request reconciliation.
- Preserve user-authored files and approved decisions unless the user authorizes changes.
- Never let an agent overwrite another task's work silently.
- Run validation after integration, not only on isolated task outputs.

19. Retry, repair and failure policy

Classify failures before retrying:

- Transient provider/network error: limited retry with backoff, if the task remains within quota and deadline.
- Rate limit: wait for the provider's retry guidance or pause until quota resets.
- Authentication, permission or invalid-request error: stop and report; do not loop through providers.
- Invalid model output: allow a bounded correction attempt using the validation feedback.
- Build or compatibility defect: create a repair task with a reproducible report and affected file references.
- Unknown failure: stop safely and preserve logs for diagnosis.

Use configurable retry and repair limits. The existing planning example of five repair attempts is a ceiling to evaluate, not permission for unlimited retries. When a limit is reached, mark the task unresolved and show the user what failed. Never hide a failed test or fabricate success.

20. User controls and approval gates

- User can pause or cancel a project run.
- Pause stops scheduling new tasks; already-running operations are safely cancelled where supported or allowed to finish without starting dependent work.
- Cancellation prevents new tasks and records which operations completed, stopped or could not be interrupted.
- Show the active task, agent role, status, model/provider where appropriate, quota state and any blocked dependency.
- Final approval requires all mandatory validation gates and review criteria to pass.
- If only some gates pass, return PARTIAL with a clear list of remaining issues.
- No automatic approval may override a failed mandatory validation or a user-set approval requirement.

21. Recommended execution sequence

1. Project Manager receives the request and creates the task graph.
2. Prompt Engineer clarifies and freezes the requirements for the run.
3. Bedrock Architect defines formats, APIs, dependencies and file plan.
4. Project Manager schedules independent implementation and asset tasks.
5. Main Coder and Visual Designer produce their assigned outputs.
6. Integration checks file versions and combines approved outputs.
7. Compatibility Tester runs static and format validation.
8. Bug Hunter performs an independent review and creates repair tasks if needed.
9. Repairs return through validation and review, within configured limits.
10. Final Reviewer checks requirement coverage and all mandatory evidence.
11. Build system packages only the approved project snapshot and reports APPROVED, PARTIAL or REJECTED accurately.

This is a proposed orchestration flow. Some tasks may be reordered or run in parallel when dependencies allow; the Final Reviewer remains a final gate.

22. Pending decisions before implementation

- Exact task and event JSON schemas.
- Queue/persistence mechanism compatible with the selected $0 hosting design.
- Initial concurrency and rate-limit policies.
- Worker lease, timeout and recovery strategy.
- Agent permission matrix and tool allowlists.
- File patch/merge format and conflict handling.
- Cancellation semantics for each provider and worker.
- Audit-log retention and project-memory compaction.
- Mandatory approval gates for each addon feature type.

Rule: This is the planned orchestration design. No agents are running yet, and no application code has been implemented by this document update.
