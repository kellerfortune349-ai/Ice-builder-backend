ICE BUILDER AI — Deployment Plan

Developer: ICE SOLO TEAM
Status: DESIGN ONLY

1. Deployment objective

Host ICE BUILDER AI as a private cloud application accessible from Android and PC browsers.

2. Planned services

- GitHub: source control.
- Supabase: database, authentication and storage.
- Node.js hosting: backend API.
- Worker hosting: isolated builds and background jobs.
- AI providers: model access.

3. Frontend

Requirements:

- Responsive web application.
- HTTPS.
- Mobile-first layout.
- Optimized asset loading.
- Private authenticated dashboard.

4. Backend

Requirements:

- Node.js and TypeScript.
- Fastify.
- Secure environment variables.
- Health checks.
- Logging.
- Error monitoring.

5. Database

- Supabase PostgreSQL.
- Auth configuration.
- RLS policies.
- Private storage buckets.
- Backup and recovery plan.

6. Background workers

Workers handle:

- Agent tasks.
- Asset processing.
- Validation.
- Addon packaging.

Workers must have isolated environments and bounded resource usage.

7. Free-tier strategy

Target a $0 starting cost.

Investigate:

- Available free hosting tiers.
- Supabase free limits.
- Worker hosting restrictions.
- AI provider free quotas.
- Storage and bandwidth limits.

Do not assume free tiers provide unlimited usage or always-on workers.

Paid services must remain disabled unless explicitly approved.

8. Android workflow

Primary device: Samsung Galaxy Note 10+ 5G.

Workflow:

1. Open GitHub in the browser.
2. Edit source through a mobile-friendly editor.
3. Commit changes.
4. Deploy from GitHub.
5. Test through the phone browser.
6. Download generated addons.
7. Import into Minecraft Bedrock.

No mandatory PC requirement.

9. Deployment stages

- Development environment.
- Private testing.
- Security review.
- Limited release.
- Production deployment.

10. Recovery

- Keep source in GitHub.
- Back up database records.
- Preserve project files.
- Document rollback procedures.
- Monitor service failures.

11. Pending decisions

- Exact hosting provider.
- Free-tier eligibility.
- Worker hosting.
- Deployment automation.
- Domain.
- Monitoring.
- Backup frequency.

Rule: Verify service availability and limits before committing the project to a provider.

12. Preliminary hosting research

Research date: 2026-12-26
Status: PRELIMINARY — FREE-TIER LIMITS MUST BE RECHECKED BEFORE DEPLOYMENT

A. Supabase Free — preferred initial database/auth platform

Current published Free-plan information includes:
- PostgreSQL database: 500 MB per project.
- File storage: 1 GB.
- Egress: 5 GB.
- Monthly active users: 50,000 included.
- Edge Function invocations: 500,000 included.
- Free projects may be paused after one week of inactivity.
- Free plan does not include automatic database backups.

Use for initial development:
- Authentication.
- PostgreSQL project and task records.
- Row Level Security.
- Small private files and test assets.
- Short API functions and lightweight orchestration.

Do not use Edge Functions as the main heavy build-worker runtime. Published limits include 256 MB memory, 2 seconds CPU time, and a 150-second wall-clock limit on Free. Heavy jobs must be queued and handled by a suitable worker.

B. Cloudflare Workers / Pages — preferred candidate for lightweight web delivery

Current published Workers Free limits include:
- 100,000 requests per day.
- 10 ms CPU time per request.
- 128 MB memory.
- 50 subrequests per request.

Potential use:
- Static frontend hosting.
- Lightweight API endpoints and routing.
- Small request validation and authenticated coordination.

Not suitable as the sole runtime for ZIP packaging, long-running agent jobs, or CPU-heavy 3D processing under the Free limits. Moving the existing Express server to Workers would require compatibility work; do not assume server.js can be deployed unchanged.

C. Cloudflare R2 — optional asset-storage candidate

Current published Standard Free allowance includes:
- 10 GB-month storage.
- 1 million Class A operations per month.
- 10 million Class B operations per month.
- No egress charges.

Consider for generated model and texture files if the integration, account requirements, and free allowance are verified. Do not create a paid subscription or enable billing without explicit approval.

D. Render Free — prototype candidate only

Current published limitations include:
- Free web services spin down after 15 minutes without inbound traffic.
- Restarting a sleeping service can take about one minute.
- The local filesystem is ephemeral; files can disappear on restart, redeploy or spin-down.
- Free Render Postgres expires after 30 days.
- Free web services are intended for testing and hobby projects, not production.

Possible use:
- Temporary deployment of the existing Node.js prototype for early testing.
- Not suitable as the only persistent production backend or durable file store.

E. GitHub Pages

GitHub Pages is static hosting, not a backend runtime. GitHub's published policy says Pages is not intended or allowed as free hosting for an online business or SaaS primarily facilitating commercial transactions or providing commercial SaaS. Do not select it as the ICE BUILDER AI production frontend host.

13. Preliminary recommended $0 development architecture

- Source control: existing GitHub repository.
- Frontend: Cloudflare Pages or Workers static assets, subject to account and deployment verification.
- Lightweight API: Cloudflare Workers or Supabase Edge Functions for short operations only.
- Database and authentication: Supabase Free.
- Small generated asset storage: Supabase Storage initially; evaluate R2 if its free tier is suitable.
- Heavy agent/build jobs: keep the worker interface and queue design provider-neutral. No free always-on worker has been approved yet.
- Existing Express prototype: preserve it; Render Free may be used only for temporary testing if desired, not as the final architecture.
- AI providers: external model quotas are separate from hosting and may change. Never assume unlimited free inference.
- All services: enforce quotas, usage caps, file-size limits, and clear failure states. Paid upgrades remain disabled unless explicitly approved.

14. Important feasibility boundary

A $0 development deployment can support the dashboard, sign-in, project records, small API requests, and limited tests. It does not guarantee uninterrupted availability, unlimited AI requests, durable free storage, or reliable long-running background workers.

The full eight-agent workflow, large model/texture generation, isolated addon packaging, and sustained worker execution require a separately verified compute option. Until then, implement queue contracts and worker interfaces without promising that the full worker fleet is hosted.

15. Decisions and status

- Supabase Free: PREFERRED for initial database/auth testing; verify inactivity pause and storage limits.
- Cloudflare Pages/Workers: PREFERRED CANDIDATE for frontend and lightweight API; verify account setup and runtime compatibility.
- Cloudflare R2: OPTIONAL candidate for assets; not yet selected.
- Render Free: TESTING ONLY candidate for the existing Node.js prototype.
- GitHub Pages: NOT SELECTED for the SaaS frontend.
- Heavy background worker host: UNDECIDED.
- Production hosting: NOT APPROVED.
- Budget: target $0; no paid service or paid AI usage without explicit user authorization.

Rule: Free-tier limits and terms change. Recheck official pricing, eligibility, payment requirements, and regional availability before creating services or committing to a provider.
