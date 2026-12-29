# Single wedding backend

At 104a649 Vite builds index.html and src/main.ts into dist. Leaflet, album, animation, audio, calendar and photos run client-side. The form validates and previews only. No auth, database, mail SDK or Cloudflare deployment manifest is tracked. Cloudflare hosting is owner-reported, exact Pages/Workers routing needs confirmation. Preserve / and #rsvp and the preview for unlinked visitors. Design work and fixture-based UI tests can proceed separately. Schema precedes authorization, roster, responses and mail in that order.

## Decision

[Supabase Free](https://supabase.com/pricing) offers Postgres, RLS, Auth, 500 MB database, 1 GB files and 5 GB egress. A week idle can pause a project. Quiet invitation periods make that risky without paid approval. [Free backups](https://supabase.com/docs/guides/platform/backups) require owner dumps and [default SMTP](https://supabase.com/docs/guides/auth/auth-smtp) is team-restricted. Reconsider Postgres if complex reporting warrants a paid always-on service.

Use one Cloudflare Worker with static assets and private D1 binding. [Free limits](https://developers.cloudflare.com/d1/platform/limits/) include 500 MB per DB, 5 GB total and seven days Time Travel. No analogous idle pause listed. [Daily limits](https://developers.cloudflare.com/d1/platform/pricing/) of 5M rows read and 100k written block excess queries. Index writes count. Limit admin lists to wedding scale and monitor utilization. Media stays outside SQL. No broker. [Resend](https://resend.com/pricing) is a candidate only (free 100/day and 3000/month, shared team rate). Require owner approval of provider, domain, quotas and any spend before enabling.

## Boundaries

Server EVENT selects one event. Cloudflare Access protects /admin and descendants. Verify [signed assertion](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/) then check event membership on every request. No browser DB keys. GET /admin/data returns roster, history and activity. POST /admin/save edits a versioned household with named slots, optional companions and contact. POST /admin/link rotates a bearer secret. POST /api/invite resolves a fragment token sent in JSON. POST /api/rsvp and /admin/override take version, individual answers and notes. Reject invalid input (400), unauthorized (403), stale edits (409) and closed replies (410). Append history and audit with mutations via [atomic batches](https://developers.cloudflare.com/d1/worker-api/d1-database/). Mail jobs belong in that same commit.

## Release rehearsal

Use Node 24 SQLite for disposable two-event tests. Check authorization, conflicts, deadline, slot limits, duplicate submissions, queue recovery and signed callbacks. Build Vite and exercise mobile and desktop links plus admin. Before release repeat on a separate D1 preview with Access, synthetic data and fake mail. Confirm host, timezone, roles, retention and backups with Khen. Export encrypted offsite snapshot before numbered migrations, apply in order then seed once. For rollback stop writes and cron, revert Worker/assets together, restore snapshot or Time Travel to a separate DB, reconcile intervening replies and provider IDs before rebinding and resuming. Never replay uncertain sends.
