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