# Single wedding backend

At 104a649 Vite builds index.html and src/main.ts into dist. Leaflet, album, animation, audio, calendar and photos run client-side. The form validates and previews only. No auth, database, mail SDK or Cloudflare deployment manifest is tracked. Cloudflare hosting is owner-reported, exact Pages/Workers routing needs confirmation. Preserve / and #rsvp and the preview for unlinked visitors. Design work and fixture-based UI tests can proceed separately. Schema precedes authorization, roster, responses and mail in that order.

## Decision

[Supabase Free](https://supabase.com/pricing) offers Postgres, RLS, Auth, 500 MB database, 1 GB files and 5 GB egress. A week idle can pause a project. Quiet invitation periods make that risky without paid approval. [Free backups](https://supabase.com/docs/guides/platform/backups) require owner dumps and [default SMTP](https://supabase.com/docs/guides/auth/auth-smtp) is team-restricted. Reconsider Postgres if complex reporting warrants a paid always-on service.

Use one Cloudflare Worker with static assets and private D1 binding. [Free limits](https://developers.cloudflare.com/d1/platform/limits/) include 500 MB per DB, 5 GB total and seven days Time Travel. No analogous idle pause listed. [Daily limits](https://developers.cloudflare.com/d1/platform/pricing/) of 5M rows read and 100k written block excess queries. Index writes count. Limit admin lists to wedding scale and monitor utilization. Media stays outside SQL. No broker. [Resend](https://resend.com/pricing) is a candidate only (free 100/day and 3000/month, shared team rate). Require owner approval of provider, domain, quotas and any spend before enabling.

## Boundaries

Server EVENT selects one event. Cloudflare Access protects /admin and descendants. Verify [signed assertion](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/) then check event membership on every request. No browser DB keys. GET /admin/data returns roster, history and activity. POST /admin/save edits a versioned household with named slots, optional companions and contact. POST /admin/link rotates a bearer secret. POST /api/invite resolves a fragment token sent in JSON. POST /api/rsvp and /admin/override take version, individual answers and notes. Reject invalid input (400), unauthorized (403), stale edits (409) and closed replies (410). Append history and audit with mutations via [atomic batches](https://developers.cloudflare.com/d1/worker-api/d1-database/). Mail jobs belong in that same commit.

## Release rehearsal

Use Node 24 SQLite for disposable two-event tests. Check authorization, conflicts, deadline, slot limits, duplicate submissions, queue recovery and signed callbacks. Build Vite and exercise mobile and desktop links plus admin. Before release repeat on a separate D1 preview with Access, synthetic data and fake mail. Confirm host, timezone, roles, retention and backups with Khen. Export encrypted offsite snapshot before numbered migrations, apply in order then seed once. For rollback stop writes and cron, revert Worker/assets together, restore snapshot or Time Travel to a separate DB, reconcile intervening replies and provider IDs before rebinding and resuming. Never replay uncertain sends.

## Capture rehearsal
Apply 003 after 002. Configure a one-minute cron on a disposable preview only. One claim per tick per event, 120-second lease, 60-second minimum spacing, MAX_ATTEMPTS defaults to four. Only explicit safe retry results back off with jitter and retryAfter seconds. Unknown sends await signed evidence, never replay automatically. CAPTURE_SECRET signs raw JSON with SHA256 HMAC (hex signature header), message equals job ID. Use a dedicated preview secret. Only example.invalid is accepted. Invitation and reminder text assumes private links shared separately. Before production select a provider, implement its signing and reconciliation contract, verify recipient consent and link handling, review quotas and rehearse in D1.

## Individual invitation checkpoint

Apply migrations 001 through 005 in sequence on a disposable preview. Keep the original invitation table for versioning, link rotation, history and mail references. The solo view permits one active named guest per invitation. Inspect existing data before rollout using the following read-only query.

    SELECT h.event,h.id FROM households h WHERE h.archived=0
      AND NOT EXISTS(SELECT 1 FROM solo s WHERE s.event=h.event AND s.house=h.id);

Resolve any results manually on a copy before release. Multi-person records remain preserved and are excluded from individual lookup, the active admin roster, new campaigns and attendance totals. Review queued legacy messages separately before enabling any provider. Do not automatically split contact details or copy credentials.

## Shared invitation · current local MVP

Use the same /#rsvp URL for every individual. The shared flow supersedes earlier private invitation and code instructions. Retired endpoints return 404. No new migration after 005 is needed. Names are matched within the active event after NFC normalization, trimming, whitespace collapse and case folding. Partial names and ambiguous names yield the same generic error. Guests with identical names need a distinct full name agreed with the couple, or a manual editor response. Only the submitted spelling and version are returned on lookup. No roster, previous choice, notes or email are returned.

A full name is not proof of identity. Someone who knows a unique invited name can submit the first reply or learn it was recorded. Lookup and submission share a per-source allowance of 12 attempts per event per minute behind trusted ingress. An editor is required for corrections. The optional email address only enters the capture queue when supplied. Before enabling public delivery, review name-guessing exposure, Access, rate limits, provider approval and recipient safeguards.

Use Guests & RSVPs (#Guests) to search, filter, sort and page the roster. #RSVPs is an alias. Select all applies to all matches across pages. Changing filters clears selection. Manage opens edits, history and editor overrides. CSV includes contact data and dietary notes; protect downloaded files. For a disposable rehearsal from the isolated checkout on Node 24, run node node_modules/vite/bin/vite.js build and node test/preview.mjs. It binds 127.0.0.1:4180 with 18 fictional invitees, editor fixture and ephemeral SQLite. Restart to reset. The test server must stay local.

## Cloudflare deployment checkpoint

Production and preview use separate D1 databases and the Access audience for the /admin paths. Production is seeded with only the event and authorized editor; no preview fixture guests are copied. Migrations 001-005 were applied and verified via Cloudflare D1 Console on both new databases on December 30, 2026. Before using Wrangler's migration runner on either existing database, reconcile its migration bookkeeping with that manually applied schema. The email adapter remains capture-only and no scheduled cron is configured until a provider and delivery semantics are approved. Admin users must be allowed by both the Cloudflare Access policy and the event membership table. Guests use the shared invitation without authentication; name matching is not identity verification.
