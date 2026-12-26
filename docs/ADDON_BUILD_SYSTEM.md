ICE BUILDER AI — Addon Build System

Developer: ICE SOLO TEAM
Status: DESIGN ONLY

1. Purpose

Generate, validate and package Minecraft Bedrock addons.

2. Supported output

- ".mcaddon"
- Behavior packs
- Resource packs
- Required JSON and JavaScript files
- Textures, models and animations

3. Build workflow

1. Receive approved project files.
2. Check required files.
3. Validate JSON syntax.
4. Validate manifests and UUIDs.
5. Check dependencies.
6. Check referenced assets.
7. Run JavaScript static checks.
8. Check Minecraft version compatibility.
9. Run independent review.
10. Package approved packs.
11. Store the build.
12. Provide the download.

4. Build worker

Use isolated Node.js workers.

Requirements:

- Temporary workspace per build.
- Controlled file access.
- Resource limits.
- Build timeout.
- Cleanup after completion.
- No arbitrary host command execution.

5. Validation results

- APPROVED
- PARTIAL
- REJECTED

Static validation must be distinguished from actual in-game testing.

6. Build history

Record:

- Build ID.
- Project version.
- Validation results.
- Build logs.
- Output location.
- Creation timestamp.

7. Failure handling

Report errors with file paths and useful explanations. Never silently ignore failed validation.

8. Pending decisions

- Worker hosting.
- ZIP packaging library.
- Resource limits.
- Build retention.
- Minecraft compatibility test matrix.
- Download authorization.

Rule: Never label an untested addon as in-game tested.