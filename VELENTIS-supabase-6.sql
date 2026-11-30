-- VELENTIS setup, part 6: the Feed (posts, pictures, likes, comments, reports).
-- Run files 1 to 5 first. Then paste ALL of this into Supabase: SQL Editor, New query, Run. Safe to run twice.
-- Pictures live on the server for 5 days only. Reported posts are frozen until the owner decides.

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  author uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('dungeon_win','dungeon_loss','run','cook','outfit','level','bond','custom')),
  caption text not null default '' check (char_length(caption) <= 200),
  meta jsonb not null default '{}',
  has_pic boolean not null default false,
  frozen boolean not null default false,
  removed boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists posts_time on posts (created_at desc);
create index if not exists posts_author on posts (author, created_at desc);
create table if not exists post_pics (
  post_id uuid primary key references posts on delete cascade,
  data text not null check (char_length(data) <= 300000)
);
create table if not exists post_likes (
  post_id uuid not null references posts on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  primary key (post_id, user_id)
);
create table if not exists post_comments (
  id bigint generated always as identity primary key,
  post_id uuid not null references posts on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists pc_post on post_comments (post_id, created_at);
create table if not exists post_reports (
  id bigint generated always as identity primary key,
  post_id uuid not null references posts on delete cascade,
  reporter uuid not null references auth.users on delete cascade,
  reason text not null check (char_length(reason) between 1 and 200),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now(),
  unique (post_id, reporter)
);

alter table posts enable row level security;
alter table post_pics enable row level security;
alter table post_likes enable row level security;
alter table post_comments enable row level security;
alter table post_reports enable row level security;

create or replace function can_see_post(pid uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from posts p where p.id = pid and not p.removed
    and (p.author = auth.uid() or (not p.frozen and is_friend(p.author, auth.uid()))));
$$;

drop policy if exists "see posts" on posts;
create policy "see posts" on posts for select to authenticated using (can_see_post(id));
drop policy if exists "see likes" on post_likes;
create policy "see likes" on post_likes for select to authenticated using (can_see_post(post_id));
drop policy if exists "see comments" on post_comments;
create policy "see comments" on post_comments for select to authenticated using (can_see_post(post_id));
-- post_pics and post_reports: no policy, so only the functions below can reach them.

create or replace function feed_cleanup() returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from post_pics using posts p where p.id = post_pics.post_id and p.created_at < now() - interval '5 days';
  delete from posts where created_at < now() - interval '30 days';
end $$;
revoke execute on function feed_cleanup() from public, anon, authenticated;

create or replace function feed_post(k text, cap text, m jsonb, pic text) returns uuid
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); pid uuid;
begin
  if me is null then raise exception 'Log in first.'; end if;
  if is_banned(me) then raise exception 'Your account is paused.'; end if;
  if (select count(*) from posts where author = me and created_at > now() - interval '1 day') >= 10 then raise exception 'You can post 10 times a day.'; end if;
  if pic is not null and pic <> '' then
    if left(pic, 11) <> 'data:image/' or char_length(pic) > 300000 then raise exception 'That picture is not allowed or too big.'; end if;
    if (select count(*) from posts where author = me and has_pic and created_at > now() - interval '1 day') >= 5 then raise exception 'You can post 5 pictures a day.'; end if;
  end if;
  insert into posts (author, kind, caption, meta, has_pic) values (me, k, left(coalesce(cap, ''), 200), coalesce(m, '{}'::jsonb), coalesce(pic, '') <> '') returning id into pid;
  if coalesce(pic, '') <> '' then insert into post_pics (post_id, data) values (pid, pic); end if;
  return pid;
end $$;

create or replace function feed_list() returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); res jsonb;
begin
  if me is null then return '{"posts":[],"removed":[]}'::jsonb; end if;
  perform feed_cleanup();
  select jsonb_build_object(
    'posts', coalesce((select jsonb_agg(x order by x.created_at desc) from (
      select p.id, p.author, pr.username as name, p.kind, p.caption, p.meta, p.has_pic, p.created_at,
        (p.has_pic and p.created_at > now() - interval '5 days' and not p.frozen and exists (select 1 from post_pics i where i.post_id = p.id)) as pic_ok,
        round(extract(epoch from (now() - p.created_at)) / 3600)::int as age_h,
        case when p.author = me then p.frozen else false end as frozen,
        (select count(*) from post_likes l where l.post_id = p.id)::int as likes,
        exists (select 1 from post_likes l where l.post_id = p.id and l.user_id = me) as liked,
        (select count(*) from post_comments c where c.post_id = p.id)::int as comments
      from posts p join profiles pr on pr.id = p.author
      where not p.removed and p.created_at > now() - interval '14 days'
        and (p.author = me or (not p.frozen and is_friend(p.author, me)))
      order by p.created_at desc limit 60) x), '[]'::jsonb),
    'removed', coalesce((select jsonb_agg(p.id) from posts p where p.removed and p.created_at > now() - interval '30 days' and (p.author = me or is_friend(p.author, me))), '[]'::jsonb))
  into res;
  return res;
end $$;

create or replace function feed_pic(pid uuid) returns text
language plpgsql security definer set search_path = public as $$
declare d text;
begin
  if not can_see_post(pid) then return null; end if;
  select i.data into d from post_pics i join posts p on p.id = i.post_id
    where i.post_id = pid and p.created_at > now() - interval '5 days' and not p.frozen;
  return d;
end $$;

create or replace function feed_like(pid uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or not can_see_post(pid) then raise exception 'You cannot see that post.'; end if;
  if exists (select 1 from post_likes where post_id = pid and user_id = me) then
    delete from post_likes where post_id = pid and user_id = me; return false;
  end if;
  insert into post_likes (post_id, user_id) values (pid, me); return true;
end $$;

create or replace function feed_comments(pid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not can_see_post(pid) then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(x order by x.id) from (
    select c.id, c.user_id, pr.username as name, c.body, c.created_at from post_comments c join profiles pr on pr.id = c.user_id
    where c.post_id = pid order by c.id desc limit 100) x), '[]'::jsonb);
end $$;

create or replace function feed_comment(pid uuid, txt text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or not can_see_post(pid) then raise exception 'You cannot see that post.'; end if;
  if is_banned(me) then raise exception 'Your account is paused.'; end if;
  if (select count(*) from post_comments where user_id = me and created_at > now() - interval '1 hour') >= 30 then raise exception 'Slow down a little.'; end if;
  insert into post_comments (post_id, user_id, body) values (pid, me, left(trim(txt), 200));
end $$;

create or replace function feed_comment_delete(cid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from post_comments c using posts p where c.id = cid and p.id = c.post_id and (c.user_id = auth.uid() or p.author = auth.uid());
end $$;

-- a report freezes the post (nobody can see or save its picture) until the owner decides
create or replace function feed_report(pid uuid, why text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or not can_see_post(pid) then raise exception 'You cannot see that post.'; end if;
  if exists (select 1 from posts where id = pid and author = me) then raise exception 'That is your own post.'; end if;
  if (select count(*) from post_reports where reporter = me and created_at > now() - interval '1 day') >= 10 then raise exception 'You have sent many reports today.'; end if;
  insert into post_reports (post_id, reporter, reason) values (pid, me, left(coalesce(nullif(trim(why), ''), 'No reason'), 200)) on conflict do nothing;
  update posts set frozen = true where id = pid;
end $$;

create or replace function feed_delete(pid uuid) returns void
language sql security definer set search_path = public as $$
  delete from posts where id = pid and author = auth.uid();
$$;

-- owner review
create or replace function admin_feed_frozen() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  return coalesce((select jsonb_agg(x order by x.created_at desc) from (
    select p.id, p.author, pr.username as name, p.kind, p.caption, p.created_at,
      (select i.data from post_pics i where i.post_id = p.id) as pic,
      coalesce((select jsonb_agg(jsonb_build_object('reporter', r.reporter, 'reason', r.reason)) from post_reports r where r.post_id = p.id and r.status = 'open'), '[]'::jsonb) as reports
    from posts p join profiles pr on pr.id = p.author where p.frozen and not p.removed order by p.created_at desc limit 40) x), '[]'::jsonb);
end $$;
create or replace function admin_feed_resolve(pid uuid, act text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform admin_need();
  if act = 'release' then
    update posts set frozen = false where id = pid;
  elsif act = 'remove' then
    update posts set removed = true, frozen = false where id = pid;
    delete from post_pics where post_id = pid;
  else raise exception 'Unknown action.'; end if;
  update post_reports set status = 'closed' where post_id = pid;
  perform admin_note('post ' || act, (select author from posts where id = pid), jsonb_build_object('post', pid));
end $$;
