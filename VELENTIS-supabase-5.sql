-- VELENTIS setup, part 5: online dots, typing, bonds, reports, announcements, and the owner admin tools.
-- Run VELENTIS-supabase.sql, -2.sql, -3.sql and -4.sql first. Then paste ALL of this into Supabase:
-- SQL Editor, New query, Run. It is safe to run more than once.
-- (The admin password and the admin name are NOT in this file. They go in VELENTIS-admin-setup.sql, which you keep private.)

-- ---------- columns on profiles ----------
alter table profiles add column if not exists last_seen timestamptz;
alter table profiles add column if not exists show_online boolean not null default true;
alter table profiles add column if not exists banned_until timestamptz;
alter table profiles add column if not exists ban_reason text;

-- ---------- tables ----------
create table if not exists typing (
  from_user uuid not null references auth.users on delete cascade,
  to_user uuid not null references auth.users on delete cascade,
  at timestamptz not null default now(),
  primary key (from_user, to_user)
);
create table if not exists bonds (
  a uuid not null references auth.users on delete cascade,
  b uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('buddy','bro','bestie','soulmate')),
  status text not null default 'pending' check (status in ('pending','active')),
  requested_by uuid not null,
  points int not null default 0,
  day date,
  day_pts int not null default 0,
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a < b)
);
create table if not exists reports (
  id bigint generated always as identity primary key,
  reporter uuid not null references auth.users on delete cascade,
  target uuid not null references auth.users on delete cascade,
  reason text not null check (char_length(reason) between 1 and 300),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);
create table if not exists announcements (
  id bigint generated always as identity primary key,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create table if not exists admin_grants (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('crystals','xp','loot','note')),
  amount int not null default 0,
  item text,
  note text not null default '',
  claimed boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists admins (
  user_id uuid primary key references auth.users on delete cascade,
  pin_hash text,
  unlocked_until timestamptz,
  fails int not null default 0,
  locked_until timestamptz
);
create table if not exists admin_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  admin uuid,
  action text not null,
  target uuid,
  detail jsonb not null default '{}'
);

alter table typing enable row level security;
alter table bonds enable row level security;
alter table reports enable row level security;
alter table announcements enable row level security;
alter table admin_grants enable row level security;
alter table admins enable row level security;
alter table admin_log enable row level security;

-- ---------- who is allowed what ----------
drop policy if exists "see typing to me" on typing;
create policy "see typing to me" on typing for select to authenticated using (auth.uid() = to_user);
drop policy if exists "my bonds" on bonds;
create policy "my bonds" on bonds for select to authenticated using (auth.uid() = a or auth.uid() = b);
drop policy if exists "my reports" on reports;
create policy "my reports" on reports for select to authenticated using (auth.uid() = reporter);
drop policy if exists "send report" on reports;
create policy "send report" on reports for insert to authenticated with check (auth.uid() = reporter and reporter <> target);
drop policy if exists "read news" on announcements;
create policy "read news" on announcements for select to authenticated using (true);
drop policy if exists "my grants" on admin_grants;
create policy "my grants" on admin_grants for select to authenticated using (auth.uid() = user_id);
-- admins, admin_log: no policy at all, so nobody can touch them from the app directly.

-- ---------- helpers ----------
create or replace function is_banned(uid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select coalesce((select banned_until > now() from profiles where id = uid), false);
$$;
create or replace function is_admin() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;
create or replace function admin_active() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid() and unlocked_until > now());
$$;

-- a banned player cannot send messages; nobody but the admin tools can change ban fields
drop policy if exists "dm send" on direct_messages;
create policy "dm send" on direct_messages for insert to authenticated with check (auth.uid() = sender and is_friend(sender, recipient) and not is_banned(sender));
drop policy if exists "gmsg send" on guild_messages;
create policy "gmsg send" on guild_messages for insert to authenticated with check (auth.uid() = sender and is_member(guild_id) and not is_banned(sender));

create or replace function guard_ban_fields() returns trigger
language plpgsql as $$
begin
  if coalesce(current_setting('velentis.admin', true), '') <> '1' then
    new.banned_until := old.banned_until;
    new.ban_reason := old.ban_reason;
  end if;
  return new;
end $$;
drop trigger if exists guard_ban on profiles;
create trigger guard_ban before update on profiles for each row execute function guard_ban_fields();

-- ---------- online dot, typing ----------
create or replace function ping() returns jsonb
language plpgsql security definer set search_path = public as $$
declare r profiles%rowtype;
begin
  update profiles set last_seen = case when show_online then now() else last_seen end where id = auth.uid() returning * into r;
  return jsonb_build_object('banned_until', r.banned_until, 'reason', r.ban_reason, 'show_online', r.show_online);
end $$;
create or replace function typing_ping(other uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not is_friend(auth.uid(), other) then return; end if;
  insert into typing (from_user, to_user, at) values (auth.uid(), other, now())
  on conflict (from_user, to_user) do update set at = now();
end $$;
create or replace function set_show_online(v boolean) returns void
language sql security definer set search_path = public as $$
  update profiles set show_online = v where id = auth.uid();
$$;

-- ---------- bonds ----------
create or replace function bond_add(u1 uuid, u2 uuid, n int) returns void
language plpgsql security definer set search_path = public as $$
declare x uuid; y uuid; room int;
begin
  if u1 < u2 then x := u1; y := u2; else x := u2; y := u1; end if;
  update bonds set
    day_pts = case when day = current_date then day_pts else 0 end,
    day = current_date
  where a = x and b = y and status = 'active';
  select greatest(0, 30 - day_pts) into room from bonds where a = x and b = y and status = 'active';
  if room is null or room <= 0 then return; end if;
  update bonds set points = points + least(n, room), day_pts = day_pts + least(n, room) where a = x and b = y and status = 'active';
end $$;
revoke execute on function bond_add(uuid, uuid, int) from public, anon, authenticated;

create or replace function bond_request(other uuid, k text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); x uuid; y uuid;
begin
  if me is null then raise exception 'Log in first.'; end if;
  if k not in ('buddy','bro','bestie','soulmate') then raise exception 'Unknown bond.'; end if;
  if not is_friend(me, other) then raise exception 'You can only bond with friends.'; end if;
  if me < other then x := me; y := other; else x := other; y := me; end if;
  if exists (select 1 from bonds where a = x and b = y) then raise exception 'You already have a bond or a request with this person. End it first to pick another.'; end if;
  if k = 'soulmate' and exists (select 1 from bonds where kind = 'soulmate' and (a in (me, other) or b in (me, other))) then
    raise exception 'Soulmate is for one person at a time, and one of you already has one.';
  end if;
  insert into bonds (a, b, kind, status, requested_by) values (x, y, k, 'pending', me);
end $$;
create or replace function bond_accept(other uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); x uuid; y uuid;
begin
  if me < other then x := me; y := other; else x := other; y := me; end if;
  update bonds set status = 'active', day = current_date where a = x and b = y and status = 'pending' and requested_by <> me;
  if not found then raise exception 'That request is gone.'; end if;
end $$;
create or replace function bond_end(other uuid) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); x uuid; y uuid;
begin
  if me < other then x := me; y := other; else x := other; y := me; end if;
  delete from bonds where a = x and b = y;
end $$;

-- points come from chatting and from gifts, with a daily limit per bond
create or replace function bond_from_message() returns trigger
language plpgsql security definer set search_path = public as $$
begin perform bond_add(new.sender, new.recipient, 1); return new; end $$;
drop trigger if exists bond_msg on direct_messages;
create trigger bond_msg after insert on direct_messages for each row execute function bond_from_message();
create or replace function bond_from_gift() returns trigger
language plpgsql security definer set search_path = public as $$
begin if new.sender is not null then perform bond_add(new.sender, new.recipient, 5); end if; return new; end $$;
drop trigger if exists bond_gift on gifts;
create trigger bond_gift after insert on gifts for each row execute function bond_from_gift();

-- ---------- grants from the owner (crystals, xp, loot). The phone claims them once. ----------
create or replace function grants_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare out jsonb;
begin
  with c as (update admin_grants set claimed = true where user_id = auth.uid() and not claimed returning kind, amount, item, note)
  select coalesce(jsonb_agg(to_jsonb(c)), '[]'::jsonb) into out from c;
  return out;
end $$;

-- ---------- owner admin tools: every one checks that you are the admin AND unlocked ----------
create or replace function admin_unlock(p text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r admins%rowtype;
begin
  select * into r from admins where user_id = auth.uid();
  if not found then return jsonb_build_object('ok', false); end if;
  if r.locked_until is not null and r.locked_until > now() then return jsonb_build_object('ok', false, 'wait', true); end if;
  if r.pin_hash is not null and r.pin_hash = encode(sha256(convert_to(p || r.user_id::text, 'utf8')), 'hex') then
    update admins set unlocked_until = now() + interval '30 minutes', fails = 0, locked_until = null where user_id = r.user_id;
    insert into admin_log (admin, action) values (r.user_id, 'unlock');
    return jsonb_build_object('ok', true);
  end if;
  update admins set locked_until = case when fails + 1 >= 5 then now() + interval '10 minutes' else null end,
    fails = case when fails + 1 >= 5 then 0 else fails + 1 end where user_id = r.user_id;
  return jsonb_build_object('ok', false);
end $$;
create or replace function admin_lock() returns void
language sql security definer set search_path = public as $$
  update admins set unlocked_until = null where user_id = auth.uid();
$$;
create or replace function admin_status() returns boolean
language sql security definer stable set search_path = public as $$ select admin_active(); $$;

create or replace function admin_need() returns void
language plpgsql security definer set search_path = public as $$
begin if not admin_active() then raise exception 'Admin is locked.'; end if; end $$;
create or replace function admin_note(act text, tgt uuid, det jsonb) returns void
language sql security definer set search_path = public as $$
  insert into admin_log (admin, action, target, detail) values (auth.uid(), act, tgt, coalesce(det, '{}'::jsonb));
$$;
revoke execute on function admin_need() from public, anon, authenticated;
revoke execute on function admin_note(text, uuid, jsonb) from public, anon, authenticated;

create or replace function admin_players(q text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  return coalesce((select jsonb_agg(x) from (
    select p.id, p.username, p.level, p.total_xp, p.last_seen, p.banned_until, p.ban_reason, coalesce(w.gold, 0) as gold
    from profiles p left join wallets w on w.user_id = p.id
    where q is null or q = '' or p.username ilike '%' || q || '%'
    order by p.last_seen desc nulls last limit 100) x), '[]'::jsonb);
end $$;
create or replace function admin_player(uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  return jsonb_build_object(
    'profile', (select to_jsonb(p) from profiles p where p.id = uid),
    'gold', coalesce((select gold from wallets where user_id = uid), 0),
    'bonds', coalesce((select jsonb_agg(to_jsonb(b)) from bonds b where b.a = uid or b.b = uid), '[]'::jsonb),
    'gifts', coalesce((select jsonb_agg(to_jsonb(g)) from (select * from gifts where sender = uid or recipient = uid order by created_at desc limit 20) g), '[]'::jsonb),
    'trades', coalesce((select jsonb_agg(to_jsonb(t)) from (select * from trades where a = uid or b = uid order by created_at desc limit 20) t), '[]'::jsonb),
    'duels', coalesce((select jsonb_agg(to_jsonb(d)) from (select * from duels where a = uid or b = uid order by created_at desc limit 20) d), '[]'::jsonb),
    'grants', coalesce((select jsonb_agg(to_jsonb(g)) from (select * from admin_grants where user_id = uid order by created_at desc limit 20) g), '[]'::jsonb),
    'saved_at', (select updated_at from snapshots where user_id = uid));
end $$;
create or replace function admin_names() returns jsonb
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); return coalesce((select jsonb_object_agg(id, username) from profiles), '{}'::jsonb); end $$;
create or replace function admin_snapshot(uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); return (select data from snapshots where user_id = uid); end $$;
create or replace function admin_vault(uid uuid, k text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); return (select data from vault where user_id = uid and kind = k); end $$;
create or replace function admin_chats(uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need(); perform admin_note('read chats', uid, '{}');
  return coalesce((select jsonb_agg(to_jsonb(m)) from (select id, sender, recipient, body, created_at from direct_messages where sender = uid or recipient = uid order by created_at desc limit 200) m), '[]'::jsonb);
end $$;
create or replace function admin_activity(k text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  if k = 'trades' then return coalesce((select jsonb_agg(to_jsonb(t)) from (select * from trades order by created_at desc limit 60) t), '[]'::jsonb); end if;
  if k = 'duels' then return coalesce((select jsonb_agg(to_jsonb(t)) from (select * from duels order by created_at desc limit 60) t), '[]'::jsonb); end if;
  if k = 'gifts' then return coalesce((select jsonb_agg(to_jsonb(t)) from (select * from gifts order by created_at desc limit 60) t), '[]'::jsonb); end if;
  if k = 'dungeons' then return coalesce((select jsonb_agg(jsonb_build_object('id', s.user_id, 'dungeon', s.data -> 'velentis.dungeon.v1')) from snapshots s), '[]'::jsonb); end if;
  if k = 'log' then return coalesce((select jsonb_agg(to_jsonb(t)) from (select * from admin_log order by at desc limit 80) t), '[]'::jsonb); end if;
  raise exception 'Unknown list.';
end $$;
create or replace function admin_gold(uid uuid, delta int, why text) returns int
language plpgsql security definer set search_path = public as $$
declare g int;
begin
  perform admin_need(); perform ensure_wallet(uid);
  update wallets set gold = greatest(0, gold + delta) where user_id = uid returning gold into g;
  insert into gold_log (user_id, delta, why) values (uid, delta, left('admin: ' || coalesce(why, ''), 100));
  perform admin_note('gold', uid, jsonb_build_object('delta', delta, 'why', why));
  return g;
end $$;
create or replace function admin_grant(uid uuid, k text, amt int, itm text, nt text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  insert into admin_grants (user_id, kind, amount, item, note) values (uid, k, coalesce(amt, 0), itm, coalesce(nt, ''));
  perform admin_note('grant ' || k, uid, jsonb_build_object('amount', amt, 'item', itm, 'note', nt));
end $$;
create or replace function admin_grant_all(k text, amt int, itm text, nt text) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  perform admin_need();
  insert into admin_grants (user_id, kind, amount, item, note) select id, k, coalesce(amt, 0), itm, coalesce(nt, '') from profiles;
  get diagnostics n = row_count;
  perform admin_note('grant all ' || k, null, jsonb_build_object('amount', amt, 'item', itm, 'players', n));
  return n;
end $$;
create or replace function admin_ban(uid uuid, hours int, why text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  if uid = auth.uid() then raise exception 'You cannot ban yourself.'; end if;
  perform set_config('velentis.admin', '1', true);
  update profiles set
    banned_until = case when hours is null or hours = 0 then null when hours < 0 then 'infinity'::timestamptz else now() + (hours || ' hours')::interval end,
    ban_reason = case when hours is null or hours = 0 then null else left(coalesce(why, ''), 200) end
  where id = uid;
  perform admin_note(case when hours is null or hours = 0 then 'unban' else 'ban' end, uid, jsonb_build_object('hours', hours, 'why', why));
end $$;
create or replace function admin_delete_user(uid uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  if uid = auth.uid() then raise exception 'You cannot remove yourself.'; end if;
  perform admin_note('remove account', uid, '{}');
  delete from auth.users where id = uid;
end $$;
create or replace function admin_end_bond(p1 uuid, p2 uuid) returns void
language plpgsql security definer set search_path = public as $$
declare x uuid; y uuid;
begin
  perform admin_need();
  if p1 < p2 then x := p1; y := p2; else x := p2; y := p1; end if;
  delete from bonds where a = x and b = y;
  perform admin_note('end bond', p1, jsonb_build_object('with', p2));
end $$;
create or replace function admin_reports() returns jsonb
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); return coalesce((select jsonb_agg(to_jsonb(r)) from (select * from reports order by (status = 'open') desc, created_at desc limit 80) r), '[]'::jsonb); end $$;
create or replace function admin_report_close(rid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); update reports set status = 'closed' where id = rid; perform admin_note('close report', null, jsonb_build_object('id', rid)); end $$;
create or replace function admin_announce(txt text) returns void
language plpgsql security definer set search_path = public as $$
begin perform admin_need(); insert into announcements (body) values (left(txt, 300)); perform admin_note('announce', null, jsonb_build_object('text', txt)); end $$;
