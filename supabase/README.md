# Supabase schema for the portfolio CMS

This schema describes a single-owner static portfolio CMS with revisioned drafts, profile-specific project presentations, dynamically managed sections, and published-only public reads. Running this SQL does not create an Auth user, import portfolio content, publish a revision, or deploy to GitHub Pages.

The public site and admin are configured to use the Supabase Project URL and publishable key. Local admin sessions still use temporary in-memory data. The hosted admin uses Supabase Auth and the database adapter after the schema and owner bootstrap are installed.

## Admin content fields represented

The admin and public site share these content kinds. Versioned content lives in `content_item_revisions.payload` as JSONB; ordering and visibility are separate columns. Stable identity is stored once in `content_items`.

| Kind | Current admin fields in `payload` |
| --- | --- |
| `project` | `title`, `category`, `description`, `details`, `problem`, `solution`, `implementation`, `features`, `technologies`, `github`, `demo`, `award`, `status`; `revision_media` holds cover and ordered screenshots |
| `portfolio_profile` | `name`, `slug`, `title`, `headline`, `intro`, `focus`, `featuredProjectCount` |
| `custom_section` | `title`, `eyebrow`, `body`, `linkLabel`, `linkUrl`; `visible` and `sort_order` control its display |
| `skill` | `name`, `category` |
| `education` | `university`, `degree`, `graduationYear`, `coursework`, `location` |
| `certification` | `title`, `issuer`, `date`, `credentialUrl`, `description`; `revision_media` can attach an image/PDF |
| `experience` | `role`, `organization`, `type`, `startDate`, `endDate`, `current`, `responsibilities`, `url` |
| `achievement` | `title`, `issuer`, `date`, `description`, `url` |
| `social_link` | `label`, `url`; `visible` and `sort_order` control footer presence/order |
| `site_link` | `label`, `url`, `placement` (`navigation` or `footer`); `visible` and `sort_order` control placement/order |

Settings are separate JSONB rows in `site_revision_settings`:

- `profile`: title, intro, biography, location, email, phone.
- `homepage`: heading, description, hero focus, CTA labels/URLs, active profile, default featured count, section text, section visibility and section order.
- `footer`: editable copyright text.
- `resume`: file name and optional metadata; the actual PDF is stored as an asset linked with role `resume` in `revision_media`.

`profile_project_assignments` connects a profile revision to one central project revision. It contains `presentation` (`featured` or `extra`), `visible`, and independent `sort_order`; the same project can be assigned to any number of profiles without duplicating its record. `profile_skill_assignments` similarly controls skill visibility and order per profile while preserving one central skill record. The featured count is profile payload content, so it can vary by profile. No total project cap exists. Database guards validate relation kinds.

## Tables and public views

- `portfolio_sites`: one site row and one owner Auth UUID. The `published_revision_id` pointer is changed only by the publish function.
- `site_revisions`: draft, published, and archived snapshots; a partial unique index allows only one draft per site.
- `content_items`: central stable IDs and kinds. Project payloads are not duplicated for each profile.
- `content_item_revisions`: JSON content copies for each site snapshot. Removing a record from a draft removes only that snapshot's row; prior published copies remain intact.
- `profile_project_assignments`: profile-specific classification, visibility, and order.
- `profile_skill_assignments`: profile-specific skill visibility and order.
- `site_revision_settings`: revision-scoped profile, homepage, footer, and resume settings.
- `media_assets`: file names, MIME types, byte size, dimensions, and private Storage paths.
- `revision_media`: revision-scoped links from assets to projects/certificates/custom sections/resume.
- `portfolio_public_*` views: only the current published revision is exposed to `anon`; hidden records, project assignments, and skill assignments are excluded.

The existing static public website URL is not changed by this database schema. The public renderer requests the published JSON views when configured; it falls back to the bundled site content when no published profile is returned. The hosted admin can authenticate and edit the draft after schema setup. The initial content import is an explicit action on the admin Overview page and does not publish the draft. Storage-backed media still needs end-to-end verification after setup.

## Authentication and RLS model

1. Create one Auth user yourself through Supabase Authentication. Disable public sign-ups in Auth settings after the account exists.
2. Bootstrap `portfolio_sites.owner_id` with that user's Auth UUID. The bootstrap SQL below fails if the UUID is not an existing `auth.users` row.
3. The authenticated session's `auth.uid()` must equal `portfolio_sites.owner_id` for any private site data access.
4. Anonymous and authenticated public reads use `portfolio_public_*` views. Anonymous has no table grant on the underlying data.
5. Authenticated table writes are restricted by RLS to the site owner and a `draft` revision. Published and archived revision rows cannot be edited by the client.
6. `create_draft_revision(site_id)` clones the current published snapshot, including assignments, settings, and media links. It returns the existing draft if one exists.
7. `publish_portfolio_revision(revision_id)` locks the site, verifies its owner and draft state, archives the former published revision, and switches the published pointer atomically.
8. Never place a Supabase secret/service-role key in browser code. A browser integration uses only the project URL and publishable key plus the user's Auth session.

## Free-plan availability

Supabase may pause a Free Plan project when it has too little database activity over a 7-day window. Supabase says a few genuine database requests per day usually prevent pausing, but this is not guaranteed. Visiting the project in Supabase Studio or making requests through the connected application also counts as activity. If a portfolio CMS must remain available, a paid project avoids inactivity pausing. A paused project can be resumed in Studio; the current documented restore window is one year.

Do not rely on a GitHub scheduled workflow as an uptime guarantee. GitHub can delay scheduled runs during busy periods and automatically disable schedules in public repositories after 60 days without repository activity. Once the public site reads its published Supabase views, normal visitor requests may provide activity, but that is still not a service-level guarantee.

The only user granted direct `portfolio_sites` access is `SELECT`. The browser cannot move the published pointer itself. New site rows are provisioned by SQL Editor during bootstrap; this schema has no public signup/claim endpoint.

## Storage

The schema configures a private `portfolio-assets` bucket for JPEG, PNG, WebP, AVIF, and PDF objects up to 20 MiB. Use immutable object names under the site UUID, e.g. `<site-uuid>/<asset-uuid>/cover.webp`. Upload under a new UUID rather than overwriting an object used by the published revision.

- Authenticated uploads/deletes are constrained to the owner site path.
- Anonymous object reads pass only when the asset is attached to the current published revision.
- Draft-only or unattached files are private.
- Deleting an asset referenced by the published version is denied. Keep the private bucket; do not switch it to public, because a public bucket bypasses the published-only RLS check.
- A static public client can fetch published private objects through the Supabase Storage API using its publishable key and the published read policy. It must not use service credentials or a public-bucket URL.

Before applying, inspect existing `storage.objects` policies for broad policies. PostgreSQL permissive policies combine with `OR`; another policy may grant more access than these scoped policies. Keep the `private` schema out of the Data API exposed-schema list.

## Apply later

No SQL has been executed in preparing this file. When ready, use the SQL Editor in this Supabase project.

1. Create your single Auth user and copy its UUID from Authentication → Users.
2. Review and run the full [`schema.sql`](./schema.sql) once. It creates the tables, policies, functions, views, and private Storage bucket, but does not create or publish portfolio content.
3. Replace `PASTE_AUTH_USER_UUID` below with that Auth UUID and run this bootstrap query in SQL Editor. It creates the site and its first empty draft, and is safe to rerun for the same owner.

```sql
do $bootstrap$
declare
  v_owner uuid := 'PASTE_AUTH_USER_UUID'::uuid;
  v_site uuid;
begin
  if not exists (select 1 from auth.users where id = v_owner) then
    raise exception 'The supplied UUID is not an existing Auth user.';
  end if;

  select id into v_site from public.portfolio_sites where slug = 'abdullah';
  if v_site is null then
    insert into public.portfolio_sites (owner_id, slug)
    values (v_owner, 'abdullah') returning id into v_site;
  elsif not exists (
    select 1 from public.portfolio_sites where id = v_site and owner_id = v_owner
  ) then
    raise exception 'The abdullah site slug already belongs to another owner.';
  end if;

  if not exists (
    select 1 from public.site_revisions where site_id = v_site and status = 'draft'
  ) then
    insert into public.site_revisions (site_id, revision_number, status, created_by)
    select v_site, coalesce(max(revision_number), 0) + 1, 'draft', v_owner
    from public.site_revisions where site_id = v_site;
  end if;
end;
$bootstrap$;
```

After this, sign in at `/admin/`. On the Overview page, choose **Import to draft** to copy the current bundled portfolio content into Supabase. The import is idempotent and does not publish. Review the imported content in Website Preview before using the Publish control.

### Important if the previous draft schema was already run

This revised file replaces the previous SQL draft's per-revision `projects`, `skills`, `profiles`, `social_links`, and other content tables with the central identity plus revision payload model. The project prompt says no Supabase SQL has been run. If that is not true, **do not run this file over existing tables**: first take a database backup and prepare a data-preserving migration from those existing rows. `CREATE TABLE IF NOT EXISTS` will not transform an older table's columns.

## Security and integration checks still required

This has not been executed against your Supabase project. Before frontend connection, test with (a) anonymous, (b) owner, and (c) a second authenticated account: read each public view; verify drafts and hidden rows are invisible; attempt owner/non-owner writes and publish; create/discard/recreate a draft; and upload/read/delete draft and published assets. Review Storage policy overlap and Supabase's current exposed-schema/API grants in the Dashboard. A static website cannot keep private credentials; only the publishable key belongs in its browser bundle.
