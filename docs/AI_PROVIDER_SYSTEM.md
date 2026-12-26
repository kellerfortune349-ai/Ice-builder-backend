ICE BUILDER AI — AI Provider System

Developer: ICE SOLO TEAM
Status: DESIGN ONLY — NOT IMPLEMENTED

1. Purpose

Allow ICE BUILDER AI to use multiple AI providers through one unified backend interface.

2. Potential providers

- OpenAI
- Groq
- Google Gemini
- DeepSeek
- Mistral

Provider availability, model access, pricing and free quotas must be verified before implementation.

3. Unified provider adapter

Every provider must implement a common interface.

Required operations:

- Send text-generation request.
- Receive model response.
- Support structured output where available.
- Report token usage where available.
- Report provider errors.
- Support request timeouts.
- Support cancellation where available.

Provider-specific behavior must remain inside its adapter.

4. Model Router

The Model Router chooses an available model based on:

- Agent task type.
- Model capabilities.
- Context window.
- Output requirements.
- Provider availability.
- Rate limits.
- Remaining quota.
- Estimated cost.
- Quality requirements.

Models must not be selected solely because they are free.

5. Agent model assignments

Each agent can have a configurable model.

Initial planned assignments:

- Project Manager: reasoning and planning model.
- Prompt Engineer: instruction and specification model.
- Bedrock Architect: technical reasoning model.
- Main Coder: code-generation model.
- Visual Designer: image-generation and visual models.
- Bug Hunter: code-review and reasoning model.
- Compatibility Tester: technical validation model.
- Final Reviewer: independent review model.

Assignments remain configurable.

6. Fallback system

When a provider fails:

1. Identify the error.
2. Determine whether it is temporary or permanent.
3. Check remaining quota.
4. Select an eligible alternative.
5. Retry only within configured limits.
6. Record the failure and fallback.

Never retry indefinitely.

Authentication failures and invalid requests must not trigger endless fallback attempts.

7. API key security

- API keys stay on the backend.
- Never expose keys in frontend JavaScript.
- Never commit keys to GitHub.
- Use environment variables or a secure secrets manager.
- Restrict credentials to the minimum required permissions.
- Redact secrets from logs.

8. Usage tracking

Track:

- Provider.
- Model.
- Agent.
- Input usage.
- Output usage.
- Request duration.
- Estimated cost.
- Success or failure.
- Fallback events.

Display usage transparently.

9. Free-tier strategy

The system should prioritize eligible free usage when available.

Requirements:

- Check current provider quotas.
- Respect rate limits.
- Allow provider switching.
- Prevent unexpected paid usage.
- Provide a hard spending limit.
- Disable paid fallback unless explicitly authorized.

A $0 target does not guarantee unlimited AI usage.

10. Visual generation

Image-generation providers must be handled separately from text-generation providers.

The Visual Designer may request:

- Texture generation.
- Model concept images.
- Visual references.
- Asset variations.

Actual Minecraft model geometry must be produced in valid supported model formats, not assumed to exist just because an image was generated.

11. Monitoring

Display:

- Active provider.
- Selected model.
- Request status.
- Usage.
- Rate-limit warnings.
- Provider errors.
- Fallback history.

12. Pending decisions

Before implementation, finalize:

- Exact adapter interface.
- Provider-specific API contracts.
- Model capability registry.
- Quota enforcement.
- Spending controls.
- Timeout and retry policies.
- Secret management.
- Structured-output validation.

Rule: This document describes the planned provider architecture. No provider has been connected yet.