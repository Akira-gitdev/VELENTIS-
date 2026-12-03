-- VELENTIS part 9: "New version available" banner. Safe to run twice.
create table if not exists public.app_config (k text primary key, v text not null);
alter table public.app_config enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='app_config' and policyname='cfg_read') then
    create policy cfg_read on public.app_config for select to anon, authenticated using (true);
  end if;
end $$;
revoke insert, update, delete on public.app_config from anon, authenticated;
insert into public.app_config(k, v) values
  ('latest_build', '9'),
  ('update_url', 'https://github.com/Akira-gitdev/VELENTIS-/actions'),
  ('update_note', 'New version ready. Tap to get it.')
on conflict (k) do nothing;
