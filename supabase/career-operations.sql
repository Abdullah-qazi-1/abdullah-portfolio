-- Additive, idempotent migration. Run only after the base portfolio schema.
begin;
create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.portfolio_sites(id) on delete cascade,
  company text not null check (length(company) between 1 and 160),
  role text not null check (length(role) between 1 and 160),
  career_track text not null check (career_track in ('ai-engineer','data-scientist','data-analyst')),
  status text not null default 'planned' check (status in ('planned','applied','interview','offer','rejected','withdrawn')),
  applied_on date, follow_up_on date,
  cv_version text not null default '' check (length(cv_version)<=160),
  notes text not null default '' check (length(notes)<=4000),
  created_at timestamptz not null default now()
);
alter table public.career_applications enable row level security;
revoke all on public.career_applications from public, anon, authenticated;
grant select, insert, update, delete on public.career_applications to authenticated;
drop policy if exists career_apps_owner on public.career_applications;
create policy career_apps_owner on public.career_applications for all to authenticated
using (private.owns_site(site_id)) with check (private.owns_site(site_id));

create table if not exists public.career_media_tags (
  site_id uuid not null,
  asset_id uuid not null,
  tags text not null default '' check(length(tags)<=240),
  primary key(site_id,asset_id),
  foreign key(site_id,asset_id) references public.media_assets(site_id,id) on delete cascade
);
alter table public.career_media_tags enable row level security;
revoke all on public.career_media_tags from public, anon, authenticated;
grant select, insert, update, delete on public.career_media_tags to authenticated;
drop policy if exists career_media_tags_owner on public.career_media_tags;
create policy career_media_tags_owner on public.career_media_tags for all to authenticated
using (private.owns_site(site_id)) with check (private.owns_site(site_id));

-- Only aggregate counts; no IP, cookies, user IDs, referrer URLs or location data.
create table if not exists public.career_daily_metrics (
  site_id uuid not null references public.portfolio_sites(id) on delete cascade,
  day date not null,
  page text not null check (page in ('home','ai-engineer','data-scientist','data-analyst')),
  event text not null check (event in ('page_view','cv_click','project_click')),
  device text not null check (device in ('small-screen','large-screen')),
  source text not null check (source in ('direct','search','social','other')),
  count bigint not null default 1 check(count between 1 and 10000),
  primary key(site_id,day,page,event,device,source)
);
alter table public.career_daily_metrics enable row level security;
revoke all on public.career_daily_metrics from public, anon, authenticated;
grant select on public.career_daily_metrics to authenticated;
drop policy if exists career_metric_owner on public.career_daily_metrics;
create policy career_metric_owner on public.career_daily_metrics for select to authenticated using(private.owns_site(site_id));
create or replace function public.record_career_metric(p_slug text,p_page text,p_event text,p_device text,p_source text)
returns void language plpgsql security definer set search_path=''
as $$
declare v_site uuid;
begin
  if p_page not in ('home','ai-engineer','data-scientist','data-analyst') or
     p_event not in ('page_view','cv_click','project_click') or
     p_device not in ('small-screen','large-screen') or
     p_source not in ('direct','search','social','other') then return; end if;
  select s.id into v_site from public.portfolio_sites s where s.slug=p_slug and s.published_revision_id is not null;
  if v_site is null then return; end if;
  -- Bound aggregation size and per-bucket counts. This is approximate traffic, not unique visitors.
  delete from public.career_daily_metrics where site_id=v_site and day < current_date-89;
  insert into public.career_daily_metrics(site_id,day,page,event,device,source,count)
    values(v_site,current_date,p_page,p_event,p_device,p_source,1)
  on conflict(site_id,day,page,event,device,source) do update set count=least(public.career_daily_metrics.count+1,10000);
end;
$$;
revoke all on function public.record_career_metric(text,text,text,text,text) from public;
grant execute on function public.record_career_metric(text,text,text,text,text) to anon, authenticated;

-- Copy an archived published revision into a new draft. Never mutate production or
-- delete a current draft; preserve it as an archived snapshot for owner recovery.
create or replace function public.restore_career_revision(p_site_id uuid,p_source uuid)
returns uuid language plpgsql security definer set search_path=''
as $$
declare v_owner uuid; v_num integer; v_draft uuid;
begin
  select owner_id into v_owner from public.portfolio_sites where id=p_site_id for update;
  if v_owner is null or v_owner is distinct from (select auth.uid()) then
    raise exception 'Not authorized' using errcode='42501';
  end if;
  if not exists(select 1 from public.site_revisions where site_id=p_site_id and id=p_source and status='archived') then
    raise exception 'Select an archived revision' using errcode='22023';
  end if;
  update public.site_revisions set status='archived',updated_at=now() where site_id=p_site_id and status='draft';
  select coalesce(max(revision_number),0)+1 into v_num from public.site_revisions where site_id=p_site_id;
  insert into public.site_revisions(site_id,revision_number,status,created_by)
   values(p_site_id,v_num,'draft',v_owner) returning id into v_draft;
  insert into public.content_item_revisions(site_id,revision_id,item_id,kind,slug,sort_order,visible,payload)
   select site_id,v_draft,item_id,kind,slug,sort_order,visible,payload from public.content_item_revisions where site_id=p_site_id and revision_id=p_source;
  insert into public.profile_project_assignments(site_id,revision_id,profile_id,project_id,sort_order,presentation,visible)
   select site_id,v_draft,profile_id,project_id,sort_order,presentation,visible from public.profile_project_assignments where site_id=p_site_id and revision_id=p_source;
  insert into public.profile_skill_assignments(site_id,revision_id,profile_id,skill_id,sort_order,visible)
   select site_id,v_draft,profile_id,skill_id,sort_order,visible from public.profile_skill_assignments where site_id=p_site_id and revision_id=p_source;
  insert into public.site_revision_settings(site_id,revision_id,setting_key,payload)
   select site_id,v_draft,setting_key,payload from public.site_revision_settings where site_id=p_site_id and revision_id=p_source;
  insert into public.revision_media(site_id,revision_id,asset_id,item_id,role,sort_order,alt_text)
   select site_id,v_draft,asset_id,item_id,role,sort_order,alt_text from public.revision_media where site_id=p_site_id and revision_id=p_source;
  return v_draft;
end;
$$;
revoke all on function public.restore_career_revision(uuid,uuid) from public, anon;
grant execute on function public.restore_career_revision(uuid,uuid) to authenticated;
commit;
