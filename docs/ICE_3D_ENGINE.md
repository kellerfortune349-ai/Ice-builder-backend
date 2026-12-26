ICE BUILDER AI — ICE 3D ENGINE

Developer: ICE SOLO TEAM
Status: DESIGN ONLY — NOT IMPLEMENTED

1. Purpose

ICE 3D ENGINE creates and edits Minecraft Bedrock-compatible 3D assets using AI.

It supports models, geometry, textures, UV mapping, bones, rigs and animations.

2. Main components

ICE 3D ENGINE

The AI intelligence responsible for planning and generating 3D assets.

ICE MODEL STUDIO

The primary integrated modeling interface.

Features:

- 3D viewport.
- Model hierarchy.
- Geometry editing.
- Bone inspection.
- Texture preview.
- UV editing.
- Animation timeline.
- AI assistant.
- Undo and redo.

ICE BRIDGE

The integration layer connecting ICE MODEL STUDIO with Blockbench.

Planned capabilities:

- Send approved modeling operations.
- Read model information.
- Import and export model data.
- Return preview and validation results.
- Preserve project changes.

Exact technical integration is pending investigation.

ICE TEXTURE LAB

- Generate textures.
- Edit texture concepts.
- Manage materials.
- Inspect UV layouts.
- Check texture references.

ICE ANIMATION LAB

- Create bones.
- Plan rigs.
- Generate keyframes.
- Create animations.
- Preview animation behavior.

ICE MODEL VALIDATOR

Checks:

- Geometry structure.
- Bone hierarchy.
- UV references.
- Texture references.
- Animation references.
- Bedrock format compatibility.

ICE MODEL LIBRARY

Stores reusable models, textures, rigs and animations.

3. AI generation workflow

Example request:

Create an ice dragon with four legs, two wings, glowing blue eyes and an animated tail.

Workflow:

1. Understand the request.
2. Create a structured model specification.
3. Plan geometry.
4. Plan bones and rig.
5. Generate texture assets.
6. Create model geometry.
7. Create animations.
8. Load into the modeling environment.
9. Preview the model.
10. Inspect and repair issues.
11. Validate Bedrock compatibility.
12. Export assets.

4. Structured modeling operations

AI must produce structured, validated operations rather than unrestricted editor commands.

Planned operation categories:

- Create geometry.
- Modify geometry.
- Create bone.
- Modify bone hierarchy.
- Assign UV mapping.
- Assign texture.
- Create animation.
- Modify keyframes.
- Inspect model.
- Validate model.
- Export asset.

Each operation requires validation before execution.

5. Asset formats

Planned formats include:

- Bedrock geometry JSON.
- PNG textures.
- Bedrock animation JSON.
- Supported Blockbench project files.

Exact supported versions must be verified.

6. Mobile requirements

The Note 10+ must support:

- Opening model previews.
- Touch-based camera controls.
- AI model generation requests.
- Basic model inspection.
- Basic property editing.
- Saving project progress.
- Exporting generated assets.

Heavy generation and processing happen in the cloud.

Advanced editing must be tested on Android before being advertised as supported.

7. Blockbench integration research

Before implementation, investigate:

- Official Blockbench plugin APIs.
- Licensing requirements.
- Plugin distribution rules.
- Web integration possibilities.
- Data exchange formats.
- Mobile browser compatibility.
- Long-term maintenance.

Do not assume Blockbench can be embedded through an iframe or freely redistributed.

8. Safety and reliability

- Validate all generated model operations.
- Prevent unauthorized project modifications.
- Keep model versions.
- Support rollback.
- Preserve source assets.
- Report unsupported features honestly.

9. Pending decisions

- Final Blockbench integration method.
- Supported geometry format versions.
- Animation operation schema.
- Texture-generation provider.
- Mobile editing capabilities.
- Model preview technology.
- Asset size limits.

Rule: The ICE 3D ENGINE must generate valid Bedrock assets, not just attractive concept images.

10. Confirmed asset pipeline and format boundaries

The 3D engine must produce real editable asset data, not only concept renders.

Core deliverables:
- Bedrock geometry JSON for supported entity/block model workflows.
- PNG texture files at declared dimensions.
- Bedrock animation JSON with explicit animation identifiers and bone channels.
- Animation-controller JSON where state-based animation selection is required.
- A supported editable source project format for the verified Blockbench workflow.
- A manifest/reference map connecting model, texture, animation and controller identifiers.

The pipeline is:
User brief → structured model specification → geometry/bone plan → UV/texture plan → geometry and texture generation → animation plan/data → editable project assembly → preview → structural validation → Bedrock export → addon build.

The model specification must include:
- Stable model ID and namespace.
- Target Minecraft version and target asset format.
- Geometry format version.
- Texture dimensions and file references.
- Bone IDs, parent relationships and pivot definitions.
- Cube/mesh definitions and UV assignments.
- Animation IDs, lengths, loop behavior and keyframes.
- Required render-controller/client-entity references where applicable.
- Declared limitations and unsupported features.

Every generated file must be versioned and linked to the exact model specification that produced it.

11. Model validation layers

- JSON syntax and schema validation for the selected geometry/animation/controller versions.
- Unique and valid identifiers.
- Bone-parent references resolve; reject missing parents and cycles.
- Geometry references valid bones.
- UV coordinates fit the declared texture layout.
- Texture files exist, decode and match declared dimensions.
- Animation bone references resolve to existing bones.
- Animation/controller/client-entity references resolve.
- File and model complexity stay within configurable product limits.
- Exported files reopen in the selected Blockbench format when that workflow is available.
- Actual Minecraft import/runtime testing is recorded separately from static validation.

A visually plausible preview is not proof of Bedrock compatibility.

12. Blockbench integration decision

Current official Blockbench information confirms:
- Blockbench is open source under GPL-3.0 for its source code.
- Its official repository describes a specific exception for external plugins and themes that interact with the API; plugins may be open-source, proprietary or paid under that exception.
- It supports JavaScript plugins and identifies plugin variants as desktop, web or both.
- It has dedicated Bedrock model and animation formats.

Architecture consequence:
- Keep ICE MODEL STUDIO as the ICE user-facing workspace.
- Keep ICE BRIDGE as a separately versioned adapter/plugin candidate.
- Prefer a separately launched or verified web Blockbench workflow over assuming iframe embedding.
- A proprietary ICE BRIDGE plugin may be possible under Blockbench's stated plugin exception, but this does not automatically grant permission to copy, bundle, modify or redistribute Blockbench source code.
- Any distribution of Blockbench source or modified builds requires a separate GPL compliance review.
- Pin and test the exact Blockbench version and plugin API before implementation.

13. Android capability gate

Blockbench offers a web variant, which makes Android testing reasonable, but this research does not prove that the full editor is usable on the target phone.

Required proof-of-concept tests:
- Open the web editor in the Android browser.
- Create and reopen a small Bedrock model.
- Navigate the viewport with touch.
- Select and edit cubes and bones.
- Edit UVs and textures.
- Preview a short animation.
- Save/export a project and retrieve it through ICE BRIDGE.
- Test memory use, responsiveness, viewport stability and browser recovery.

If full editing is too heavy, retain ICE MODEL STUDIO as the main interface and offer an honest tiered workflow: mobile preview/inspection/basic edits first, advanced editing through the verified Blockbench route. Do not advertise untested full mobile parity.

14. Preview technology direction

- Use a lightweight browser 3D preview for quick inspection, with a deliberately limited feature set.
- Keep the Blockbench integration for full authoring features.
- Do not treat a generic glTF preview as the source of truth for Bedrock geometry or animation compatibility.
- Preview rendering must be derived from the same versioned model data that is validated and exported.
- Provide a fallback static preview if WebGL or device performance is unavailable.

15. Research references

- Blockbench source and license: https://github.com/JannisX11/blockbench
- Blockbench plugin development: https://blockbench.net/wiki/docs/plugin/
- Blockbench format features: https://blockbench.net/wiki/blockbench/formats/
- Blockbench Bedrock modeling guide: https://blockbench.net/wiki/guides/bedrock-modeling/
- Microsoft geometry reference: https://learn.microsoft.com/en-us/minecraft/creator/reference/content/visualreference/geometry.v1.21.0
- Microsoft animations overview: https://learn.microsoft.com/en-us/minecraft/creator/documents/animations/animationsoverview

Research date: 2026-12-26. Recheck current APIs, license and target format schemas before implementation.

16. Remaining decisions

- Exact supported Bedrock geometry and animation format versions.
- First supported Blockbench version.
- ICE BRIDGE plugin vs companion app vs mixed approach.
- Android proof-of-concept results on the target device.
- Exact model/texture complexity and upload limits.
- Texture-generation provider and budget.
- Which editing features are guaranteed in the first release.

No 3D engine, studio, bridge, validator or generator has been implemented.


17. Owner-approved first delivery sequence — 2026-12-26

The product owner delegated the first-release sequencing decision.

Recommended sequence:
- First dependable 3D milestone: AI generation of real Bedrock geometry, textures, UV assignments, bones and animation data; preview; structural validation; export and integration into the addon build.
- In parallel, develop ICE MODEL STUDIO as the primary workspace and validate the Blockbench/ICE BRIDGE approach.
- Advanced editing is not removed from the product. Its release gate depends on licensing review, verified data exchange and Android proof-of-concept results.
- The Android workflow must be tested on the owner's device before claiming full mobile authoring parity.
- Keep a clear distinction between generated editable asset files and a rendered concept image.
