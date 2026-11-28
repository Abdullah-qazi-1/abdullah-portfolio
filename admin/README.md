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

The local mock starts from the existing portfolio content and supplied résumé details. Experience and media begin empty because no employment history or media assets were supplied.

## Current storage behavior

`PortfolioService` is the interface the UI calls. On `localhost` and `127.0.0.1`, it delegates to `SessionPortfolioAdapter`, which keeps changes in memory. On the hosted site, when the Supabase URL and publishable key are configured, it uses `SupabasePortfolioAdapter` after the owner signs in.

The local adapter maintains in-memory working, saved-draft, and locally published snapshots; they disappear when the session ends. The Supabase adapter writes each content edit to the private draft revision. Save Draft confirms the current server draft state. Discard deletes the draft and recreates it from the last published revision. Publish requires confirmation and switches the published revision pointer; the public renderer then reads the published views. It does not deploy code to GitHub Pages.

Projects and skills are central records. `profileProjects` relates each project to any number of profiles with independent order, Featured/Extra classification, and visibility. The admin includes cross-profile checkboxes and drag-and-drop order scoped to a selected profile. `profileSkills` controls skill visibility and order for each profile without duplicating skill records. Profiles have distinct headlines, introductions, focus lines, and URL slugs. The default profile is selected in Homepage Settings; public URLs can override it with `?profile=ai-ml`, `?profile=data-science`, or `?profile=data-analytics`. The homepage settings also manage featured count, section text/visibility/order, and custom sections. Social and site links are separate editable collections. Custom sections are generated from content data rather than requiring one HTML template per section.

Website Preview embeds the real public homepage and applies the selected profile and working or published content snapshot. Desktop, tablet, and mobile controls resize that iframe. Supabase Media Library uploads use the private Storage bucket and can be linked to content. File pickers directly inside project and certification forms currently create temporary browser previews; use Media Library for persistent assets. Resume replacement upload is not yet connected to Storage, and the manager does not overwrite `../resume.pdf`.

The local mock adapter is available only on `localhost` and `127.0.0.1`. A hosted admin with no Supabase configuration shows a setup gate. After the schema and owner bootstrap are applied, the hosted admin signs in with Supabase Auth and edits the private draft. If the draft has no initial content, Overview offers **Import to draft**. This idempotent import copies the bundled projects, profiles, profile assignments, skills, education, certifications, achievements, links, and settings into the draft; it never publishes them. The public renderer reads published JSON views. GitHub Pages publishing is not performed by the admin.

## Supabase integration path

The adapter maps the admin collections to `content_items`, `content_item_revisions`, profile assignment tables, and `site_revision_settings`. Publish calls `publish_portfolio_revision` and then opens the next draft. See `../supabase/README.md` for the field mapping, schema setup, RLS boundary, and private Storage policy model. Keep only the Supabase URL and publishable key in browser configuration; never put a secret/service-role key in JavaScript. The admin publish action updates the Supabase published revision; it does not commit or deploy code to GitHub Pages.

No credentials or security claims are included in this frontend.
