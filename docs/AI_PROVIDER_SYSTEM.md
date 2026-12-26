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

12. Provider research — 2026-12-26

This is a dated research snapshot, not a guarantee that quotas or terms will remain unchanged. Recheck official provider documentation and account-level limits before implementation.

Google Gemini API:
- Google documents API access through AI Studio and a free tier for selected models; exact limits are project/account-specific and must be read from the active limits dashboard.
- Paid-tier access requires Cloud Billing and a payment method.
- Important eligibility restriction: Google's Gemini API Additional Terms state that API users must be at least 18 and prohibit making API clients available to services directed to or likely to be accessed by people under 18. ICE BUILDER AI must not use this API unless a qualified compliance review confirms the product and its intended audience are eligible. Do not bypass age or regional restrictions.
- Google's unpaid-service terms permit submitted prompts and responses to be used to improve products, and human reviewers may process them. Do not send confidential, sensitive, or personal project data to an unpaid Gemini endpoint.
- Status: NOT APPROVED for ICE BUILDER AI pending eligibility and privacy review.

Groq:
- Groq documents a Free plan with model-specific rate limits. Limits apply at organization level and vary by model; the exact current values must be read from the account's Limits page rather than hard-coded.
- Upgrading to Developer requires a valid payment method and enables usage-based billing.
- Status: CONDITIONAL FREE-TIER CANDIDATE. Confirm account eligibility, current model availability, data handling and free limits before any integration. Never upgrade or enable billing without explicit authorization.

Mistral:
- Mistral's official usage documentation says Free mode includes trial usage for Vibe and Studio but does not include API usage. API calls fail with HTTP 402 until prepaid pay-as-you-go credits or a qualifying paid plan is enabled.
- Status: NOT A $0 API OPTION under the documented Free mode. Keep adapter-ready only; do not enable paid usage.

DeepSeek:
- DeepSeek's official API pricing is token-based. The published pricing page lists per-million-token input and output charges for its current models; no recurring free API quota was confirmed in this research.
- Status: PAID API OPTION; disabled under the $0 default.

OpenAI:
- OpenAI's official API pricing is usage-based. A ChatGPT plan must not be treated as free API access.
- Status: PAID API OPTION; disabled under the $0 default.

Research conclusion:
- Do not assume all five originally listed providers offer free API access.
- Groq is the strongest current free-tier candidate among the reviewed providers, subject to account eligibility and live limits.
- Gemini has a documented free tier for selected models, but its API age/audience restrictions make it unsuitable for this product unless a formal eligibility review says otherwise.
- Mistral Free mode does not include API usage.
- DeepSeek and OpenAI API usage must be treated as paid unless their official terms change or an explicitly granted free allowance is verified.
- No provider is connected or approved for production by this research.

13. Agent orchestration and cost controls

The eight agents are logical roles, not eight mandatory separate model subscriptions or always-running AI processes.

- Use one shared provider adapter pool and one central Model Router.
- Give each agent its own role instructions, allowed tools, output schema and task permissions.
- Reuse a provider/model across multiple agents when it meets the task requirements.
- Run independent tasks in parallel only when doing so improves completion time and does not exceed quota limits.
- Run dependent tasks in sequence and pass compact, structured results rather than repeatedly sending the entire project history.
- Cache safe, reusable results where appropriate; invalidate the cache when source files or relevant decisions change.
- Set per-task token limits, per-project request budgets, concurrency limits and daily/monthly quota ceilings.
- When quota is exhausted, pause and explain the limit. Do not silently switch to a paid provider.
- If the estimated cost is unknown, billing status is uncertain, or a provider cannot confirm it will remain within the $0 budget, block the request.
- Never create multiple accounts or rotate identities to evade provider quotas or restrictions.

14. Data handling and eligibility

- Before enabling a provider, review its current age requirements, regional availability, acceptable-use terms, data retention and training policies.
- Do not route a user's private source files, API keys, personal information or confidential project data to a provider unless the product has a lawful basis and clear user-facing disclosure/consent.
- Minimize the context sent to each model; include only the files and details required for its task.
- If a provider's eligibility rules conflict with the intended product audience, disable that provider rather than attempting to work around the restriction.
- Provider credentials and account setup must comply with provider terms; no age, identity, region or billing restrictions may be bypassed.

15. Recommended implementation direction — pending approval

- Build the provider-neutral adapter and Model Router first.
- Keep provider integrations modular so an unavailable or ineligible provider can be disabled without redesigning the agent system.
- Keep paid providers disabled by default and enforce a server-side $0 hard stop.
- Do not make a provider the permanent single point of failure.
- Finalize the exact first provider only after eligibility, privacy, live quota and technical compatibility checks.
- Treat image generation as a separate capability and budget; a free text API does not imply free image generation.

16. Pending decisions

Before implementation, finalize:

- Exact adapter interface.
- Provider-specific API contracts.
- Model capability registry.
- Quota enforcement.
- Spending controls.
- Timeout and retry policies.
- Secret management.
- Structured-output validation.
- First eligible provider and model.
- Provider data-handling and audience eligibility review.

Rule: This document describes the planned provider architecture. No provider has been connected yet. No code or provider account configuration has been changed.