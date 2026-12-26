ICE BUILDER AI — Blockbench Integration

Developer: ICE SOLO TEAM
Status: DESIGN ONLY — TECHNICAL RESEARCH REQUIRED

1. Objective

Integrate Blockbench as the modeling foundation for ICE MODEL STUDIO.

The user should experience ICE MODEL STUDIO as the primary modeling environment.

2. Integration components

ICE MODEL STUDIO

- Main modeling interface.
- AI prompt controls.
- Model viewport.
- Hierarchy.
- Properties.
- Texture and animation panels.

ICE BRIDGE

- Connects the AI engine to the modeling environment.
- Sends validated modeling operations.
- Receives model information.
- Exchanges supported project data.
- Reports operation results.

Blockbench

Proposed modeling foundation for geometry, textures, bones and animations.

3. Integration options to investigate

- Official Blockbench plugin.
- Separate Blockbench editor connected through ICE BRIDGE.
- Supported web-based integration.
- Custom integration using supported project formats.

Do not assume iframe embedding is supported.

4. Required capabilities

- Create and edit geometry.
- Read model hierarchy.
- Create bones.
- Assign textures.
- Manage UV mapping.
- Create animations.
- Preview models.
- Import and export supported formats.

5. AI operation protocol

AI generates structured operations.

ICE BRIDGE:

1. Receives an operation.
2. Validates its structure.
3. Checks permissions.
4. Executes supported operations.
5. Reports success or failure.
6. Returns updated model information.

Never execute arbitrary AI-generated scripts without validation.

6. Compatibility research

Investigate:

- Official plugin API.
- Supported formats.
- Plugin permissions.
- Blockbench license.
- Distribution requirements.
- Version compatibility.
- Android browser behavior.
- Touch controls.
- Performance limitations.

7. Mobile requirements

Test:

- Model loading.
- Viewport interaction.
- Touch camera controls.
- Texture editing.
- Basic geometry editing.
- Animation preview.
- Exporting.

Advanced editing must not be advertised until tested.

8. Licensing

Review the applicable Blockbench license and plugin distribution rules before distributing any bundled or modified components.

Keep ICE BUILDER AI's own code and third-party components properly licensed.

9. Pending decisions

- Final integration approach.
- Plugin architecture.
- Data exchange protocol.
- Supported Blockbench versions.
- Android compatibility.
- Distribution and licensing requirements.

Rule: Blockbench integration must be technically verified before implementation.

10. Preliminary research findings

Research status: INITIAL FINDINGS — NOT YET VERIFIED BY A WORKING PROTOTYPE

- Blockbench is a strong candidate for the modeling foundation because it is designed for block-style 3D assets and supports Minecraft-oriented workflows.
- Its browser-based editor makes an Android browser workflow worth testing. This does not guarantee that every editing feature will work well on the target phone.
- Blockbench has a plugin system that may provide an integration route for ICE BRIDGE. The exact API capabilities and permissions must be checked against the selected Blockbench version.
- Supported model/project data and URL-based loading mechanisms may offer ways to transfer generated assets into the editor. The exact formats, limits and safe import method still require testing.
- Do not assume that embedding the editor in an iframe is supported or permitted.
- Do not assume that Blockbench can be redistributed inside ICE BUILDER AI. Review the current GPL-3.0-or-later licensing terms, plugin licensing implications, attribution and distribution obligations before bundling, modifying or distributing any Blockbench components.

11. Proposed integration direction

Preferred direction for investigation: ICE MODEL STUDIO remains the primary ICE BUILDER AI interface, while Blockbench provides the modeling foundation through a separately verified integration layer called ICE BRIDGE.

Potential workflow:

1. The AI agents create a structured model specification and asset files.
2. ICE BRIDGE validates the specification and converts it into supported Blockbench project data or approved plugin operations.
3. ICE MODEL STUDIO opens the model in the verified editing workflow.
4. The user can inspect and edit geometry, textures, bones and animations where supported.
5. ICE BRIDGE retrieves the resulting project data through a documented and tested exchange method.
6. ICE MODEL VALIDATOR checks the exported assets for Bedrock compatibility before addon packaging.

This is a proposed architecture, not a claim that the complete workflow already exists.

12. Verification gates before implementation

- Confirm the current Blockbench license and distribution requirements from its official license files and documentation.
- Confirm the plugin API and required permissions for every planned operation.
- Build a minimal proof of concept that transfers one simple model into Blockbench and retrieves an edited result.
- Test the workflow in the Android browser on the target device, including touch navigation, viewport performance, texture handling and export.
- Test the supported Bedrock model, texture, bone and animation formats against the intended Minecraft version.
- Record unsupported features and provide a fallback workflow rather than claiming full support.
- Decide whether ICE BRIDGE should be a Blockbench plugin, a separate companion integration, or a combination, based on proof-of-concept results.

13. Decision status

- Blockbench: RETAIN AS THE PREFERRED CANDIDATE.
- ICE MODEL STUDIO: RETAIN AS THE PRIMARY USER-FACING WORKSPACE.
- ICE BRIDGE: RETAIN AS THE PROPOSED INTEGRATION LAYER.
- Direct iframe embedding: NOT APPROVED; requires verification.
- Full Android editing parity: NOT CONFIRMED.
- Bundling or modifying Blockbench: NOT APPROVED until licensing review.
- Implementation: ON HOLD until the verification gates above are completed.

Rule: These findings guide further research only. They do not authorize implementation or establish untested compatibility.
