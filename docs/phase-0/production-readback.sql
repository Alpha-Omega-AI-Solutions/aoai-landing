-- Read-only evidence for AOAI Phase 0. Run in the existing production project.
-- Returns only the operational heartbeat and fields from three labeled test rows.
select 'health' as evidence, to_jsonb(h) as result
from (
  select service, status, last_checked_at, last_success_at, check_count
  from public.system_health
  where service = 'aoai-web'
) h
union all
select 'lead', to_jsonb(l)
from (
  select id, full_name, status, service, source_form, created_at
  from public.leads
  where id in (
    '06517682-10bf-4f4c-9d39-b9f940458a7e',
    '5c834de8-09b2-4d5e-aeb7-cf7861548633'
  )
) l
union all
select 'review', to_jsonb(r)
from (
  select id, name, status, rating, source, created_at
  from public.reviews
  where id = '0849f5b9-ad93-4e8c-b8b5-9aa82f131627'
) r;
