\set ON_ERROR_STOP on
insert into auth.users values ('11111111-1111-1111-1111-111111111111'),('22222222-2222-2222-2222-222222222222');
insert into public.portfolio_sites(id,owner_id,slug) values('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','11111111-1111-1111-1111-111111111111','fixture');
set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-1111-1111-111111111111',false);
select public.create_draft_revision('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa') as source \gset
select public.publish_portfolio_revision(:'source');
select public.create_draft_revision('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa') as second \gset
select public.publish_portfolio_revision(:'second');
select public.create_draft_revision('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa') as current \gset
insert into public.career_applications(site_id,company,role,career_track,notes) values('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','Fixture Co','Engineer','ai-engineer','Private fixture');
do $$begin if (select count(*) from public.career_applications)<>1 then raise exception 'Owner cannot read own application';end if;end$$;
select public.restore_career_revision('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',:'source') as restored \gset
select set_config('request.jwt.claim.sub','22222222-2222-2222-2222-222222222222',false);
do $$begin if (select count(*) from public.career_applications)<>0 then raise exception 'Nonowner leaked records';end if;
begin insert into public.career_applications(site_id,company,role,career_track) values('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','Invalid','Invalid','ai-engineer');raise exception 'Nonowner could insert';exception when insufficient_privilege then null;end;
begin perform public.restore_career_revision('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa','00000000-0000-0000-0000-000000000000');raise exception 'Nonowner could restore';exception when insufficient_privilege then null;end;
end$$;
reset role;
set role anon;
select public.record_career_metric('fixture','ai-engineer','page_view','large-screen','direct');
select public.record_career_metric('fixture','ai-engineer','page_view','large-screen','direct');
do $$begin
begin perform count(*) from public.career_daily_metrics;raise exception 'Anonymous metrics readable';exception when insufficient_privilege then null;end;
begin perform count(*) from public.career_applications;raise exception 'Anonymous jobs readable';exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$begin
if (select count from public.career_daily_metrics where page='ai-engineer')<>2 then raise exception 'Metric count not aggregated';end if;
if (select count(*) from public.site_revisions where status='published')<>1 then raise exception 'Restore changed published site';end if;
if (select count(*) from public.site_revisions where status='draft')<>1 then raise exception 'Restore did not create one draft';end if;
end$$;
