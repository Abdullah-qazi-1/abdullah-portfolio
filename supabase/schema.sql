-- Portfolio content schema for Supabase/PostgreSQL.
-- One stable content identity per project/profile/section. Content edits live in a
-- revision snapshot; only the site.published_revision_id is exposed publicly.
-- This file is DDL only. It does not seed data, create an Auth user, or publish.

begin;

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create table if not exists public.portfolio_sites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  published_revision_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_revisions (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.portfolio_sites(id) on delete cascade,
  revision_number integer not null check (revision_number > 0),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  unique (site_id, id),
  unique (site_id, revision_number)
);

create index if not exists site_revisions_site_status_idx
  on public.site_revisions (site_id, status, revision_number desc);
create unique index if not exists site_revisions_one_draft_per_site_idx
  on public.site_revisions (site_id) where status = 'draft';
alter table public.portfolio_sites drop constraint if exists portfolio_sites_published_revision_fk;
alter table public.portfolio_sites add constraint portfolio_sites_published_revision_fk
  foreign key (id, published_revision_id) references public.site_revisions(site_id, id)
  deferrable initially deferred;

-- Stable identities. A project is represented by one row here even when assigned
-- to several profiles or copied into several immutable content revisions.
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.portfolio_sites(id) on delete cascade,
  kind text not null check (kind in (
    'project', 'portfolio_profile', 'custom_section', 'skill', 'education',
    'certification', 'experience', 'achievement', 'social_link', 'site_link'
  )),
  created_at timestamptz not null default now(),
  unique (site_id, id),
  unique (site_id, id, kind)
);
create index if not exists content_items_site_kind_idx on public.content_items(site_id, kind);

-- `payload` holds the existing admin record fields; `sort_order` and `visible`
-- cover ordering and visibility for ordinary content and extensible custom sections.
create table if not exists public.content_item_revisions (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  revision_id uuid not null,
  item_id uuid not null,
  kind text not null,
  slug text,
  sort_order integer not null default 0,
  visible boolean not null default true,
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (revision_id, item_id),
  unique (site_id, revision_id, item_id),
  unique (site_id, revision_id, item_id, kind),
  foreign key (site_id, revision_id) references public.site_revisions(site_id, id) on delete cascade,
  foreign key (site_id, item_id, kind) references public.content_items(site_id, id, kind) on delete restrict
);
create index if not exists content_item_revisions_lookup_idx
  on public.content_item_revisions(site_id, revision_id, kind, sort_order);

-- Profile-specific assignment, presentation category, visibility, and ordering.
-- It never duplicates project payloads, so one central project can be reused.
create table if not exists public.profile_project_assignments (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  revision_id uuid not null,
  profile_id uuid not null,
  project_id uuid not null,
  sort_order integer not null default 0,
  presentation text not null check (presentation in ('featured', 'extra')),
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (revision_id, profile_id, project_id),
  foreign key (site_id, revision_id) references public.site_revisions(site_id, id) on delete cascade,
  foreign key (site_id, revision_id, profile_id)
    references public.content_item_revisions(site_id, revision_id, item_id) on delete cascade,
  foreign key (site_id, revision_id, project_id)
    references public.content_item_revisions(site_id, revision_id, item_id) on delete cascade
);
create index if not exists profile_project_order_idx
  on public.profile_project_assignments(site_id, revision_id, profile_id, visible, sort_order);

-- A central skill record can be reused by every profile. Each profile controls
-- its own visibility and sort order through this revision-scoped relation.
create table if not exists public.profile_skill_assignments (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  revision_id uuid not null,
  profile_id uuid not null,
  skill_id uuid not null,
  sort_order integer not null default 0,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (revision_id, profile_id, skill_id),
  foreign key (site_id, revision_id) references public.site_revisions(site_id, id) on delete cascade,
  foreign key (site_id, revision_id, profile_id)
    references public.content_item_revisions(site_id, revision_id, item_id) on delete cascade,
  foreign key (site_id, revision_id, skill_id)
    references public.content_item_revisions(site_id, revision_id, item_id) on delete cascade
);
create index if not exists profile_skill_order_idx
  on public.profile_skill_assignments(site_id, revision_id, profile_id, visible, sort_order);

-- Singleton JSON settings: profile/contact, homepage, footer, and resume metadata.
create table if not exists public.site_revision_settings (
  site_id uuid not null,
  revision_id uuid not null,
  setting_key text not null check (setting_key in ('profile', 'homepage', 'footer', 'resume')),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (revision_id, setting_key),
  foreign key (site_id, revision_id) references public.site_revisions(site_id, id) on delete cascade
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.portfolio_sites(id) on delete cascade,
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null check (mime_type in ('image/jpeg','image/png','image/webp','image/avif','application/pdf')),
  byte_size bigint not null check (byte_size > 0 and byte_size <= 20971520),
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (site_id, id)
);

-- A revision only references uploaded assets it wants to display. The role may be
-- project_cover, project_screenshot, certificate, custom_section_image, or resume.
create table if not exists public.revision_media (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  revision_id uuid not null,
  asset_id uuid not null,
  item_id uuid,
  role text not null check (role in ('project_cover','project_screenshot','certificate','custom_section_image','resume')),
  sort_order integer not null default 0,
  alt_text text not null default '',
  created_at timestamptz not null default now(),
  foreign key (site_id, revision_id) references public.site_revisions(site_id, id) on delete cascade,
  foreign key (site_id, asset_id) references public.media_assets(site_id, id) on delete restrict,
  foreign key (site_id, revision_id, item_id) references public.content_item_revisions(site_id, revision_id, item_id) on delete cascade
);
create index if not exists revision_media_revision_idx on public.revision_media(site_id, revision_id, role, sort_order);

create or replace function private.validate_profile_project_assignment()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare v_profile_kind text; v_project_kind text;
begin
  select kind into v_profile_kind from public.content_item_revisions
    where site_id = new.site_id and revision_id = new.revision_id and item_id = new.profile_id;
  select kind into v_project_kind from public.content_item_revisions
    where site_id = new.site_id and revision_id = new.revision_id and item_id = new.project_id;
  if v_profile_kind is distinct from 'portfolio_profile' or v_project_kind is distinct from 'project' then
    raise exception 'Assignments must connect a portfolio profile to a project in the same revision.' using errcode = '23514';
  end if;
  return new;
end;
$$;
drop trigger if exists profile_project_assignment_kind_guard on public.profile_project_assignments;
create trigger profile_project_assignment_kind_guard before insert or update on public.profile_project_assignments
  for each row execute function private.validate_profile_project_assignment();
revoke all on function private.validate_profile_project_assignment() from public;

create or replace function private.validate_profile_skill_assignment()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare v_profile_kind text; v_skill_kind text;
begin
  select kind into v_profile_kind from public.content_item_revisions
    where site_id = new.site_id and revision_id = new.revision_id and item_id = new.profile_id;
  select kind into v_skill_kind from public.content_item_revisions
    where site_id = new.site_id and revision_id = new.revision_id and item_id = new.skill_id;
  if v_profile_kind is distinct from 'portfolio_profile' or v_skill_kind is distinct from 'skill' then
    raise exception 'Skill assignments must connect a portfolio profile to a skill in the same revision.' using errcode = '23514';
  end if;
  return new;
end;
$$;
drop trigger if exists profile_skill_assignment_kind_guard on public.profile_skill_assignments;
create trigger profile_skill_assignment_kind_guard before insert or update on public.profile_skill_assignments
  for each row execute function private.validate_profile_skill_assignment();
revoke all on function private.validate_profile_skill_assignment() from public;

create or replace function private.owns_site(p_site_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (
  select 1 from public.portfolio_sites s where s.id = p_site_id and s.owner_id = (select auth.uid())
) $$;

create or replace function private.can_edit_revision(p_site_id uuid, p_revision_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (
  select 1 from public.site_revisions r join public.portfolio_sites s on s.id = r.site_id
  where r.site_id = p_site_id and r.id = p_revision_id and r.status = 'draft'
    and s.owner_id = (select auth.uid())
) $$;

create or replace function private.is_published_asset(p_object_name text)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (
  select 1 from public.media_assets m
  join public.revision_media rm on rm.site_id = m.site_id and rm.asset_id = m.id
  join public.portfolio_sites s on s.id = rm.site_id and s.published_revision_id = rm.revision_id
  join public.site_revisions r on r.site_id = s.id and r.id = rm.revision_id and r.status = 'published'
  where m.storage_path = p_object_name
) $$;

create or replace function private.owns_asset_path(p_object_name text)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (
  select 1 from public.media_assets m
  where m.storage_path = p_object_name and private.owns_site(m.site_id)
) or (
  case when split_part(coalesce(p_object_name,''), '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then private.owns_site(split_part(p_object_name, '/', 1)::uuid) else false end
) $$;

revoke all on function private.owns_site(uuid) from public;
revoke all on function private.can_edit_revision(uuid, uuid) from public;
revoke all on function private.is_published_asset(text) from public;
revoke all on function private.owns_asset_path(text) from public;
revoke all on function private.validate_profile_project_assignment() from public;
grant execute on function private.owns_site(uuid) to authenticated;
grant execute on function private.can_edit_revision(uuid, uuid) to authenticated;
grant execute on function private.is_published_asset(text) to anon, authenticated;
grant execute on function private.owns_asset_path(text) to authenticated;

-- Start a working revision by cloning the currently published snapshot. No content
-- is modified or published by this function. A site can have only one draft at once.
create or replace function public.create_draft_revision(p_site_id uuid)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_owner uuid; v_source uuid; v_draft uuid; v_number integer;
begin
  select s.owner_id, s.published_revision_id into v_owner, v_source
  from public.portfolio_sites s where s.id = p_site_id for update;
  if v_owner is null or v_owner is distinct from (select auth.uid()) then
    raise exception 'Not authorized for this portfolio.' using errcode = '42501';
  end if;
  select r.id into v_draft from public.site_revisions r
  where r.site_id = p_site_id and r.status = 'draft' for update;
  if v_draft is not null then return v_draft; end if;
  select coalesce(max(r.revision_number), 0) + 1 into v_number
  from public.site_revisions r where r.site_id = p_site_id;
  insert into public.site_revisions(site_id, revision_number, status, created_by)
  values (p_site_id, v_number, 'draft', v_owner) returning id into v_draft;
  if v_source is not null then
    insert into public.content_item_revisions(site_id, revision_id, item_id, kind, slug, sort_order, visible, payload)
      select site_id, v_draft, item_id, kind, slug, sort_order, visible, payload
      from public.content_item_revisions where site_id = p_site_id and revision_id = v_source;
    insert into public.profile_project_assignments(site_id, revision_id, profile_id, project_id, sort_order, presentation, visible)
      select site_id, v_draft, profile_id, project_id, sort_order, presentation, visible
      from public.profile_project_assignments where site_id = p_site_id and revision_id = v_source;
    insert into public.profile_skill_assignments(site_id, revision_id, profile_id, skill_id, sort_order, visible)
      select site_id, v_draft, profile_id, skill_id, sort_order, visible
      from public.profile_skill_assignments where site_id = p_site_id and revision_id = v_source;
    insert into public.site_revision_settings(site_id, revision_id, setting_key, payload)
      select site_id, v_draft, setting_key, payload
      from public.site_revision_settings where site_id = p_site_id and revision_id = v_source;
    insert into public.revision_media(site_id, revision_id, asset_id, item_id, role, sort_order, alt_text)
      select site_id, v_draft, asset_id, item_id, role, sort_order, alt_text
      from public.revision_media where site_id = p_site_id and revision_id = v_source;
  end if;
  return v_draft;
end;
$$;

create or replace function public.publish_portfolio_revision(p_revision_id uuid)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_site uuid; v_owner uuid; v_previous uuid;
begin
  select r.site_id, s.owner_id, s.published_revision_id into v_site, v_owner, v_previous
  from public.site_revisions r join public.portfolio_sites s on s.id = r.site_id
  where r.id = p_revision_id for update of s, r;
  if v_site is null or v_owner is distinct from (select auth.uid()) then
    raise exception 'Not authorized to publish this portfolio.' using errcode = '42501';
  end if;
  if not exists (select 1 from public.site_revisions where id = p_revision_id and status = 'draft') then
    raise exception 'Only a draft revision can be published.' using errcode = '22023';
  end if;
  update public.site_revisions set status = 'archived', updated_at = now()
    where id = v_previous and site_id = v_site and status = 'published';
  update public.site_revisions set status = 'published', published_at = now(), updated_at = now()
    where id = p_revision_id and site_id = v_site and status = 'draft';
  update public.portfolio_sites set published_revision_id = p_revision_id, updated_at = now()
    where id = v_site and owner_id = v_owner;
  return p_revision_id;
end;
$$;

revoke all on function public.create_draft_revision(uuid) from public, anon;
revoke all on function public.publish_portfolio_revision(uuid) from public, anon;
grant execute on function public.create_draft_revision(uuid) to authenticated;
grant execute on function public.publish_portfolio_revision(uuid) to authenticated;

alter table public.portfolio_sites enable row level security;
alter table public.site_revisions enable row level security;
alter table public.content_items enable row level security;
alter table public.content_item_revisions enable row level security;
alter table public.profile_project_assignments enable row level security;
alter table public.profile_skill_assignments enable row level security;
alter table public.site_revision_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.revision_media enable row level security;

drop policy if exists portfolio_sites_owner_select on public.portfolio_sites;
create policy portfolio_sites_owner_select on public.portfolio_sites for select to authenticated using (private.owns_site(id));

drop policy if exists site_revisions_owner_select on public.site_revisions;
create policy site_revisions_owner_select on public.site_revisions for select to authenticated using (private.owns_site(site_id));
drop policy if exists site_revisions_owner_insert on public.site_revisions;
create policy site_revisions_owner_insert on public.site_revisions for insert to authenticated with check (private.owns_site(site_id) and created_by = (select auth.uid()) and status = 'draft');
drop policy if exists site_revisions_draft_update on public.site_revisions;
create policy site_revisions_draft_update on public.site_revisions for update to authenticated using (private.can_edit_revision(site_id,id)) with check (private.can_edit_revision(site_id,id));
drop policy if exists site_revisions_draft_delete on public.site_revisions;
create policy site_revisions_draft_delete on public.site_revisions for delete to authenticated using (private.can_edit_revision(site_id,id));

drop policy if exists content_items_owner_select on public.content_items;
create policy content_items_owner_select on public.content_items for select to authenticated using (private.owns_site(site_id));
drop policy if exists content_items_owner_insert on public.content_items;
create policy content_items_owner_insert on public.content_items for insert to authenticated with check (private.owns_site(site_id));
drop policy if exists content_items_owner_update on public.content_items;
create policy content_items_owner_update on public.content_items for update to authenticated using (private.owns_site(site_id)) with check (private.owns_site(site_id));

drop policy if exists item_revisions_owner_select on public.content_item_revisions;
create policy item_revisions_owner_select on public.content_item_revisions for select to authenticated using (private.owns_site(site_id));
drop policy if exists item_revisions_draft_insert on public.content_item_revisions;
create policy item_revisions_draft_insert on public.content_item_revisions for insert to authenticated with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists item_revisions_draft_update on public.content_item_revisions;
create policy item_revisions_draft_update on public.content_item_revisions for update to authenticated using (private.can_edit_revision(site_id,revision_id)) with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists item_revisions_draft_delete on public.content_item_revisions;
create policy item_revisions_draft_delete on public.content_item_revisions for delete to authenticated using (private.can_edit_revision(site_id,revision_id));

drop policy if exists profile_assignments_owner_select on public.profile_project_assignments;
create policy profile_assignments_owner_select on public.profile_project_assignments for select to authenticated using (private.owns_site(site_id));
drop policy if exists profile_assignments_draft_insert on public.profile_project_assignments;
create policy profile_assignments_draft_insert on public.profile_project_assignments for insert to authenticated with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists profile_assignments_draft_update on public.profile_project_assignments;
create policy profile_assignments_draft_update on public.profile_project_assignments for update to authenticated using (private.can_edit_revision(site_id,revision_id)) with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists profile_assignments_draft_delete on public.profile_project_assignments;
create policy profile_assignments_draft_delete on public.profile_project_assignments for delete to authenticated using (private.can_edit_revision(site_id,revision_id));

drop policy if exists profile_skill_assignments_owner_select on public.profile_skill_assignments;
create policy profile_skill_assignments_owner_select on public.profile_skill_assignments for select to authenticated using (private.owns_site(site_id));
drop policy if exists profile_skill_assignments_draft_insert on public.profile_skill_assignments;
create policy profile_skill_assignments_draft_insert on public.profile_skill_assignments for insert to authenticated with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists profile_skill_assignments_draft_update on public.profile_skill_assignments;
create policy profile_skill_assignments_draft_update on public.profile_skill_assignments for update to authenticated using (private.can_edit_revision(site_id,revision_id)) with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists profile_skill_assignments_draft_delete on public.profile_skill_assignments;
create policy profile_skill_assignments_draft_delete on public.profile_skill_assignments for delete to authenticated using (private.can_edit_revision(site_id,revision_id));

drop policy if exists revision_settings_owner_select on public.site_revision_settings;
create policy revision_settings_owner_select on public.site_revision_settings for select to authenticated using (private.owns_site(site_id));
drop policy if exists revision_settings_draft_insert on public.site_revision_settings;
create policy revision_settings_draft_insert on public.site_revision_settings for insert to authenticated with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists revision_settings_draft_update on public.site_revision_settings;
create policy revision_settings_draft_update on public.site_revision_settings for update to authenticated using (private.can_edit_revision(site_id,revision_id)) with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists revision_settings_draft_delete on public.site_revision_settings;
create policy revision_settings_draft_delete on public.site_revision_settings for delete to authenticated using (private.can_edit_revision(site_id,revision_id));

drop policy if exists media_assets_owner_select on public.media_assets;
create policy media_assets_owner_select on public.media_assets for select to authenticated using (private.owns_site(site_id));
drop policy if exists media_assets_owner_insert on public.media_assets;
create policy media_assets_owner_insert on public.media_assets for insert to authenticated with check (private.owns_site(site_id) and created_by = (select auth.uid()));
drop policy if exists media_assets_owner_delete on public.media_assets;
create policy media_assets_owner_delete on public.media_assets for delete to authenticated using (private.owns_site(site_id) and not private.is_published_asset(storage_path));

drop policy if exists revision_media_owner_select on public.revision_media;
create policy revision_media_owner_select on public.revision_media for select to authenticated using (private.owns_site(site_id));
drop policy if exists revision_media_draft_insert on public.revision_media;
create policy revision_media_draft_insert on public.revision_media for insert to authenticated with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists revision_media_draft_update on public.revision_media;
create policy revision_media_draft_update on public.revision_media for update to authenticated using (private.can_edit_revision(site_id,revision_id)) with check (private.can_edit_revision(site_id,revision_id));
drop policy if exists revision_media_draft_delete on public.revision_media;
create policy revision_media_draft_delete on public.revision_media for delete to authenticated using (private.can_edit_revision(site_id,revision_id));

grant select on public.portfolio_sites to authenticated;
grant select, insert, update, delete on public.site_revisions to authenticated;
grant select, insert, update on public.content_items to authenticated;
grant select, insert, update, delete on public.content_item_revisions to authenticated;
grant select, insert, update, delete on public.profile_project_assignments to authenticated;
grant select, insert, update, delete on public.profile_skill_assignments to authenticated;
grant select, insert, update, delete on public.site_revision_settings to authenticated;
grant select, insert, delete on public.media_assets to authenticated;
grant select, insert, update, delete on public.revision_media to authenticated;
revoke all on table public.portfolio_sites, public.site_revisions, public.content_items,
  public.content_item_revisions, public.profile_project_assignments, public.profile_skill_assignments,
  public.site_revision_settings, public.media_assets, public.revision_media
  from anon, public;

-- Published-only views are the entire anonymous read surface. They do not expose
-- drafts, archived snapshots, hidden rows, or unpublished project states.
drop view if exists public.portfolio_public_content cascade;
drop view if exists public.portfolio_public_projects cascade;
drop view if exists public.portfolio_public_profiles cascade;
drop view if exists public.portfolio_public_sections cascade;
drop view if exists public.portfolio_public_skills cascade;
drop view if exists public.portfolio_public_education cascade;
drop view if exists public.portfolio_public_certifications cascade;
drop view if exists public.portfolio_public_experience cascade;
drop view if exists public.portfolio_public_achievements cascade;
drop view if exists public.portfolio_public_social_links cascade;
drop view if exists public.portfolio_public_site_links cascade;
drop view if exists public.portfolio_public_project_assignments cascade;
drop view if exists public.portfolio_public_profile_skill_assignments cascade;
drop view if exists public.portfolio_public_settings cascade;
drop view if exists public.portfolio_public_media cascade;

create or replace view public.portfolio_public_content with (security_barrier = true) as
select cir.site_id, cir.revision_id, cir.item_id, cir.kind, cir.slug, cir.sort_order, cir.visible, cir.payload
from public.content_item_revisions cir
join public.portfolio_sites s on s.id = cir.site_id and s.published_revision_id = cir.revision_id
join public.site_revisions r on r.site_id = s.id and r.id = s.published_revision_id and r.status = 'published'
where cir.visible and (cir.kind <> 'project' or coalesce(cir.payload->>'status','published') = 'published');

create or replace view public.portfolio_public_projects with (security_barrier = true) as
select site_id, revision_id, item_id as project_id, slug, sort_order, payload
from public.portfolio_public_content where kind = 'project';
create or replace view public.portfolio_public_profiles with (security_barrier = true) as
select site_id, revision_id, item_id as profile_id, slug, sort_order, payload
from public.portfolio_public_content where kind = 'portfolio_profile';
create or replace view public.portfolio_public_sections with (security_barrier = true) as
select site_id, revision_id, item_id as section_id, slug, sort_order, payload
from public.portfolio_public_content where kind = 'custom_section';
create or replace view public.portfolio_public_skills with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'skill';
create or replace view public.portfolio_public_education with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'education';
create or replace view public.portfolio_public_certifications with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'certification';
create or replace view public.portfolio_public_experience with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'experience';
create or replace view public.portfolio_public_achievements with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'achievement';
create or replace view public.portfolio_public_social_links with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'social_link';
create or replace view public.portfolio_public_site_links with (security_barrier = true) as
select site_id, revision_id, item_id, sort_order, payload from public.portfolio_public_content where kind = 'site_link';
create or replace view public.portfolio_public_project_assignments with (security_barrier = true) as
select a.site_id, a.revision_id, a.profile_id, a.project_id, a.sort_order, a.presentation
from public.profile_project_assignments a
join public.portfolio_sites s on s.id = a.site_id and s.published_revision_id = a.revision_id
join public.site_revisions r on r.site_id = s.id and r.id = s.published_revision_id and r.status = 'published'
join public.content_item_revisions p on p.site_id = a.site_id and p.revision_id = a.revision_id and p.item_id = a.profile_id and p.kind = 'portfolio_profile' and p.visible
join public.content_item_revisions j on j.site_id = a.site_id and j.revision_id = a.revision_id and j.item_id = a.project_id and j.kind = 'project' and j.visible and coalesce(j.payload->>'status','published') = 'published'
where a.visible;
create or replace view public.portfolio_public_profile_skill_assignments with (security_barrier = true) as
select a.site_id, a.revision_id, a.profile_id, a.skill_id, a.sort_order
from public.profile_skill_assignments a
join public.portfolio_sites s on s.id = a.site_id and s.published_revision_id = a.revision_id
join public.site_revisions r on r.site_id = s.id and r.id = s.published_revision_id and r.status = 'published'
join public.content_item_revisions p on p.site_id = a.site_id and p.revision_id = a.revision_id and p.item_id = a.profile_id and p.kind = 'portfolio_profile' and p.visible
join public.content_item_revisions k on k.site_id = a.site_id and k.revision_id = a.revision_id and k.item_id = a.skill_id and k.kind = 'skill' and k.visible
where a.visible;
create or replace view public.portfolio_public_settings with (security_barrier = true) as
select x.site_id, x.revision_id, x.setting_key, x.payload
from public.site_revision_settings x
join public.portfolio_sites s on s.id = x.site_id and s.published_revision_id = x.revision_id
join public.site_revisions r on r.site_id = s.id and r.id = s.published_revision_id and r.status = 'published';
create or replace view public.portfolio_public_media with (security_barrier = true) as
select m.id, m.site_id, m.storage_path, m.file_name, m.mime_type, m.byte_size, m.width, m.height, rm.item_id, rm.role, rm.sort_order, rm.alt_text
from public.media_assets m
join public.revision_media rm on rm.site_id = m.site_id and rm.asset_id = m.id
join public.portfolio_sites s on s.id = rm.site_id and s.published_revision_id = rm.revision_id
join public.site_revisions r on r.site_id = s.id and r.id = s.published_revision_id and r.status = 'published';

grant select on public.portfolio_public_content, public.portfolio_public_projects,
  public.portfolio_public_profiles, public.portfolio_public_sections,
  public.portfolio_public_skills, public.portfolio_public_education,
  public.portfolio_public_certifications, public.portfolio_public_experience,
  public.portfolio_public_achievements, public.portfolio_public_social_links,
  public.portfolio_public_site_links, public.portfolio_public_project_assignments, public.portfolio_public_profile_skill_assignments,
  public.portfolio_public_settings, public.portfolio_public_media to anon, authenticated;
revoke all on public.portfolio_public_content, public.portfolio_public_projects,
  public.portfolio_public_profiles, public.portfolio_public_sections,
  public.portfolio_public_skills, public.portfolio_public_education,
  public.portfolio_public_certifications, public.portfolio_public_experience,
  public.portfolio_public_achievements, public.portfolio_public_social_links,
  public.portfolio_public_site_links, public.portfolio_public_project_assignments, public.portfolio_public_profile_skill_assignments,
  public.portfolio_public_settings, public.portfolio_public_media from public;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-assets', 'portfolio-assets', false, 20971520,
  array['image/jpeg','image/png','image/webp','image/avif','application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists portfolio_assets_published_read on storage.objects;
create policy portfolio_assets_published_read on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-assets' and private.is_published_asset(name));
drop policy if exists portfolio_assets_owner_read on storage.objects;
create policy portfolio_assets_owner_read on storage.objects for select to authenticated
  using (bucket_id = 'portfolio-assets' and private.owns_asset_path(name));
drop policy if exists portfolio_assets_owner_insert on storage.objects;
create policy portfolio_assets_owner_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-assets' and private.owns_asset_path(name));
drop policy if exists portfolio_assets_owner_delete on storage.objects;
create policy portfolio_assets_owner_delete on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-assets' and private.owns_asset_path(name) and not private.is_published_asset(name));

commit;
