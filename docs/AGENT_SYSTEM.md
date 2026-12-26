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