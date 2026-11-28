# Portfolio Admin Frontend

This is a standalone, plain HTML, CSS, and JavaScript content-management interface at `/admin/`. It uses the visual tokens from the public portfolio and does not change public-site files or the résumé.

## Run locally

From the project root, serve the site with any static file server. For example:

```powershell
python -m http.server 4400
```

Then open `http://localhost:4400/admin/`.

## Structure

- `index.html` contains the shared admin shell, navigation, dialog, notification region, and page mount.
- `admin.css` contains the dashboard design system, reusable controls, tables, forms, dialogs, and responsive layouts.
- `admin.js` contains the page renderers, interactions, validation, session-only mock service, draft/published snapshots, and admin forms.
- `../portfolio-content.js` contains the shared starting portfolio content. The public page and admin seed use its central project and skill records, three role profiles, project/skill assignments, social links, and footer/navigation links.
- `../script.js` renders the public page from a snapshot. The Website Preview loads the same `../index.html`, CSS, and renderer, then hands it the current working or published snapshot and selected profile.

The initial records are seeded from the existing portfolio and the supplied résumé details. Experience and uploaded media begin empty because no employment history or media assets were supplied.

## Current storage behavior

`PortfolioService` is the interface the UI calls. It delegates to `SessionPortfolioAdapter`, which owns the in-memory records for projects, certifications, skills, education, experience, achievements, media, profile, homepage settings, and résumé selection. Collection methods are asynchronous so UI code can keep the same call pattern when a remote adapter is added.

The adapter maintains separate in-memory working, saved-draft, and locally published snapshots. Save Draft copies working content to the draft snapshot. Discard restores the last locally published snapshot. Publish asks for confirmation and promotes the working snapshot to a locally published snapshot; it does **not** modify GitHub Pages. Both snapshots disappear on reload or when the page session ends. This behavior is intentionally temporary and does not provide durable draft recovery.

Projects and skills are central records. `profileProjects` relates each project to any number of profiles with independent order, Featured/Extra classification, and visibility. The admin includes cross-profile checkboxes and drag-and-drop order scoped to a selected profile. `profileSkills` controls skill visibility and order for each profile without duplicating skill records. Profiles have distinct headlines, introductions, focus lines, and URL slugs. The default profile is selected in Homepage Settings; public URLs can override it with `?profile=ai-ml`, `?profile=data-science`, or `?profile=data-analytics`. The homepage settings also manage featured count, section text/visibility/order, and custom sections. Social and site links are separate editable collections. Custom sections are generated from content data rather than requiring one HTML template per section.

Website Preview embeds the real public homepage and asks its renderer to display the selected profile and either the working draft or locally published snapshot. Desktop, tablet, and mobile controls resize that iframe. Uploaded images and PDFs use browser object URLs; they are previewable in this session only, not stored or deployable. The résumé manager cannot overwrite `../resume.pdf`.

The local mock adapter is available only on `localhost` and `127.0.0.1`. A hosted admin with no Supabase configuration shows a setup gate instead of exposing the temporary dashboard. Supabase Auth and the database adapter are scaffolding until a Project URL and publishable key are configured, the SQL schema and owner bootstrap are applied, and the public renderer is connected. GitHub Pages publishing is not performed by the admin.

## Supabase integration path

Create a `SupabasePortfolioAdapter` with the same content methods as `SessionPortfolioAdapter` and inject it into `PortfolioService`. The revised schema uses `content_items` for one stable identity per project/profile/skill/section and `content_item_revisions` for versioned payloads; `profile_project_assignments` and `profile_skill_assignments` store role-specific presentation. `site_revision_settings` holds profile, homepage, footer, and résumé settings. See `../supabase/README.md` for the exact field mapping, draft/publish RPC workflow, RLS boundary, and private Storage policy model. Keep only the Supabase URL and publishable key in browser configuration; never put a secret/service-role key in JavaScript. The public static renderer must then read the published views and permitted assets. A GitHub Pages publication/deployment workflow is still needed to make backend content available at the current public URL.

No credentials or security claims are included in this frontend.
