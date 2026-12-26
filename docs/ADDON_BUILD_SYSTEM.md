ICE BUILDER AI — Addon Build System

Developer: ICE SOLO TEAM
Status: DESIGN ONLY

1. Purpose

Generate, validate and package Minecraft Bedrock addons.

2. Supported output

- .mcaddon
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

9. Compatibility and version policy

- Initial target: Minecraft Bedrock 26.70 (the official changelog labels this release 1.26.70).
- Every project must pin an explicit target Minecraft Bedrock version.
- Script API dependencies must be recorded separately from the Minecraft product version; they are not the same version number.
- Support both Stable and Beta Script API tracks through separate compatibility profiles.
- Stable APIs are the default recommendation for dependable projects.
- Beta APIs are opt-in, clearly labelled experimental, and require the relevant Beta APIs world experiment.
- Never silently mix a Beta dependency into a Stable profile. Record every module name and exact module version separately from the Minecraft game version.
- For 26.70, the official changelog lists @minecraft/server 2.12.0 as released stable and 2.13.0-beta as added beta. Verify every additional module independently against official documentation before use.
- Maintain versioned schemas for manifests, entity definitions, blocks, items, geometry, animations, animation controllers, render controllers and Script API dependencies.
- A new Minecraft release must not silently rewrite an existing project's target version.
- Validate against the exact selected target profile and report unsupported or deprecated fields.
- When the target version is unknown, ask the user or mark compatibility as UNVERIFIED; do not guess.

10. Required validation layers

A. Package structure
- Validate expected pack roots and directory names.
- Confirm each pack has the correct manifest.
- Confirm the .mcaddon contains the intended .mcpack or .mcworld package files.
- Reject unexpected files, path traversal and duplicate normalized paths.
- Verify archive integrity and output checksum.

B. Manifest validation
- Parse JSON with duplicate-key detection where supported.
- Validate format_version against the selected stable schema.
- Validate header and module fields, module types, UUID syntax and UUID uniqueness.
- Validate semantic pack version and min_engine_version.
- Validate dependency UUIDs and version requirements.
- Keep preview-only manifest formats disabled unless the project explicitly selects a preview target.

C. Content validation
- Validate each file against the schema for its file type and target version.
- Check identifiers, namespaces, file naming and folder placement.
- Resolve texture, geometry, animation, render-controller, sound and script references.
- Check that referenced assets exist and are case-consistent.
- Detect duplicate identifiers and conflicting definitions.
- Validate JavaScript syntax and allowed imports without executing the generated code.
- Check Script API module names and versions against the chosen compatibility profile.

D. Review and evidence
- Run independent structural review after automated checks.
- Report each result with severity, file path, rule ID and explanation.
- Distinguish errors, warnings and informational notices.
- Preserve the exact immutable file-version snapshot used by the build.
- Record validator version and schema/profile version.

11. Package format decision

Microsoft documents .mcaddon as a ZIP file containing .mcpack or .mcworld files. A .mcpack is itself a zipped resource or behavior pack.

Planned packaging:
- Build each behavior/resource pack as its own correctly structured archive.
- Place the selected pack archives at the root of the final .mcaddon container.
- Do not nest an extra arbitrary project folder around the packs.
- Verify the finished archive can be listed and extracted by an independent ZIP reader.
- Confirm that each contained pack has its manifest at the expected pack root.

This packaging structure must be confirmed with a small import test in the target Minecraft Bedrock version before claiming full import compatibility.

12. Validation status meanings

APPROVED:
- All required static checks pass.
- No blocking errors remain.
- The package is structurally valid.
- In-game testing status is shown separately.

PARTIAL:
- A package can be produced, but one or more non-blocking checks are unavailable or warnings remain.
- Missing tests and unsupported features are clearly listed.

REJECTED:
- A blocking schema, manifest, dependency, reference, packaging or security error exists.
- No download is presented as a successful final build.

Never imply that static validation proves gameplay behavior, multiplayer correctness, performance or in-game import success.

13. Test matrix

For each supported release profile, maintain:
- Minecraft version and platform.
- Stable Script API dependency versions.
- Manifest and content schema versions.
- Known feature support and deprecated fields.
- Import test result.
- Runtime test result, if actually performed.
- Date and environment of the test.

A test result for one version must not be generalized to every version or platform.

For the initial 26.70 profile, verify the exact 1.26.70 content format versions, manifest requirements and each Script API module independently. The Minecraft product version and @minecraft/server semantic version are different version systems. The official 26.70 changelog uses 1.26.70 in its technical notes and lists @minecraft/server 2.12.0 stable plus 2.13.0-beta; the Beta track is not a promise of backwards compatibility.

Future-version update workflow:
1. Add a candidate release profile without changing existing project profiles.
2. Review official changelog and creator documentation.
3. Update schemas, module compatibility data and feature support notes.
4. Run static fixture tests for manifests, content, scripts and packages.
5. Run import/runtime tests on the target Minecraft release when available.
6. Mark the profile Supported, Experimental or Not yet verified.
7. Keep prior profiles available for projects pinned to older versions.

14. Android delivery

- Provide a direct authorized .mcaddon download.
- Use a clear filename and content type.
- Show file size and build status before download.
- Provide concise Android import guidance after a verified build.
- Do not claim the user's Minecraft installation imported the pack unless the user or a connected test environment confirms it.

15. Research references

- Microsoft Minecraft file extensions: https://learn.microsoft.com/en-us/minecraft/creator/documents/minecraftfileextensions
- Microsoft manifest reference: https://learn.microsoft.com/en-us/minecraft/creator/reference/content/addonsreference/packmanifest
- Microsoft comprehensive pack contents: https://learn.microsoft.com/en-us/minecraft/creator/documents/comprehensivepackcontents
- Microsoft Script Module Versioning: https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/versioning
- Microsoft latest platform version guidance: https://learn.microsoft.com/en-us/minecraft/creator/documents/practices/latestplatformversion

Research date: 2026-12-26. Recheck schemas and version mappings against the selected release before implementation.

16. Remaining decisions

- Verify the complete 26.70 / 1.26.70 format and module matrix against official documentation.
- Maintain separate stable and beta profile fixtures and tests.
- Numeric upload/archive/build limits.
- ZIP library and worker runtime.
- Exact automated schema validator strategy.
- Device/game import and runtime test process.
- Whether a user-provided test world/device will be used for manual acceptance.

No build worker or validator has been implemented. This document is design-only.
