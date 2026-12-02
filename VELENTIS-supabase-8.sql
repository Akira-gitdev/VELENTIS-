-- VELENTIS setup, part 8: invite codes and weekly guild quests.
-- Run files 1 to 7 first. Then paste ALL of this into Supabase: SQL Editor, New query, Run. Safe to run twice.

create table if not exists invite_codes (
  user_id uuid primary key references auth.users on delete cascade,
  code text not null unique
);
create table if not exists invite_redeems (
  user_id uuid primary key references auth.users on delete cascade,
  inviter uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists guild_quest_claims (
  guild_id uuid not null references guilds on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  week text not null,
  primary key (guild_id, user_id, week)
);
alter table invite_codes enable row level security;
alter table invite_redeems enable row level security;
alter table guild_quest_claims enable row level security;
-- no policies: only the functions below can touch these tables

create or replace function my_invite() returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c text;
begin
  if me is null then raise exception 'Log in first.'; end if;
  select code into c from invite_codes where user_id = me;
  if c is null then
    loop
      c := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
      begin insert into invite_codes (user_id, code) values (me, c); exit;
      exception when unique_violation then
        select code into c from invite_codes where user_id = me;
        if c is not null then exit; end if;
      end;
    end loop;
  end if;
  return jsonb_build_object('code', c, 'count', (select count(*) from invite_redeems where inviter = me),
    'used', exists (select 1 from invite_redeems where user_id = me));
end $$;

create or replace function redeem_invite(c text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); inv uuid; nm text;
begin
  if me is null then raise exception 'Log in first.'; end if;
  if exists (select 1 from invite_redeems where user_id = me) then raise exception 'You already used an invite code.'; end if;
  select user_id into inv from invite_codes where code = upper(trim(c));
  if inv is null then raise exception 'No one has that code.'; end if;
  if inv = me then raise exception 'That is your own code.'; end if;
  if (select created_at from auth.users where id = me) < now() - interval '7 days' then raise exception 'Invite codes are for new players, in their first 7 days.'; end if;
  if (select count(*) from invite_redeems where inviter = inv) >= 10 then raise exception 'That code has reached its limit.'; end if;
  insert into invite_redeems (user_id, inviter) values (me, inv);
  if not is_friend(me, inv) then
    delete from friends where (user_id = me and friend_id = inv) or (user_id = inv and friend_id = me);
    insert into friends (user_id, friend_id, status) values (inv, me, 'accepted');
  end if;
  insert into admin_grants (user_id, kind, amount, note) values (me, 'crystals', 20, 'Welcome gift from an invite');
  insert into admin_grants (user_id, kind, amount, note) values (inv, 'crystals', 20, 'A friend joined with your code');
  select username into nm from profiles where id = inv;
  return jsonb_build_object('friend', nm, 'crystals', 20);
end $$;

create or replace function guild_quest(gid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); n int; xp bigint; tgt int; wk text := to_char(now(), 'IYYY-IW');
begin
  if me is null or not is_member(gid) then raise exception 'Only guild members can see the quest.'; end if;
  select count(*), coalesce(sum(p.week_xp), 0) into n, xp from guild_members m join profiles p on p.id = m.user_id where m.guild_id = gid;
  tgt := least(5000, greatest(400, 200 * n));
  return jsonb_build_object('xp', xp, 'target', tgt, 'members', n, 'reward', 15, 'week', wk,
    'claimed', exists (select 1 from guild_quest_claims where guild_id = gid and user_id = me and week = wk));
end $$;

create or replace function guild_quest_claim(gid uuid) returns int
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); q jsonb; wk text := to_char(now(), 'IYYY-IW');
begin
  q := guild_quest(gid);
  if (q->>'xp')::bigint < (q->>'target')::int then raise exception 'The guild has not reached the goal yet.'; end if;
  if (q->>'claimed')::boolean then raise exception 'You already claimed this week.'; end if;
  insert into guild_quest_claims (guild_id, user_id, week) values (gid, me, wk);
  insert into admin_grants (user_id, kind, amount, note) values (me, 'crystals', 15, 'Guild quest reward');
  return 15;
end $$;
