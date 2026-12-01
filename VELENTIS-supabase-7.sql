-- VELENTIS setup, part 7: chat upgrades (replies, emoji reactions, photos, delete for everyone).
-- Run files 1 to 6 first. Then paste ALL of this into Supabase: SQL Editor, New query, Run. Safe to run twice.

alter table direct_messages add column if not exists reply_to bigint references direct_messages(id) on delete set null;
alter table direct_messages add column if not exists pic text check (pic is null or char_length(pic) <= 200000);
alter table direct_messages add column if not exists has_pic boolean not null default false;
alter table direct_messages add column if not exists deleted boolean not null default false;

create table if not exists dm_reactions (
  msg_id bigint not null references direct_messages(id) on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  emoji text not null check (emoji in ('like','love','haha','wow','sad')),
  primary key (msg_id, user_id)
);
alter table dm_reactions enable row level security;
drop policy if exists "see reactions" on dm_reactions;
create policy "see reactions" on dm_reactions for select to authenticated using (
  exists (select 1 from direct_messages m where m.id = msg_id and (m.sender = auth.uid() or m.recipient = auth.uid())));

-- a photo is limited to 10 a day per person, and a reply must be inside the same chat
create or replace function dm_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.has_pic := new.pic is not null and new.pic <> '';
  if new.pic is not null and new.pic <> '' then
    if left(new.pic, 11) <> 'data:image/' then raise exception 'That picture is not allowed.'; end if;
    if (select count(*) from direct_messages where sender = new.sender and has_pic and created_at > now() - interval '1 day') >= 10 then raise exception 'You can send 10 photos a day.'; end if;
  else new.pic := null; end if;
  new.deleted := false;
  if new.reply_to is not null and not exists (select 1 from direct_messages r where r.id = new.reply_to
      and ((r.sender = new.sender and r.recipient = new.recipient) or (r.sender = new.recipient and r.recipient = new.sender))) then
    new.reply_to := null;
  end if;
  return new;
end $$;
drop trigger if exists dm_ins on direct_messages;
create trigger dm_ins before insert on direct_messages for each row execute function dm_before_insert();

-- the person who receives a message may only mark it as read, never change it
create or replace function dm_before_update() returns trigger
language plpgsql as $$
begin
  if coalesce(current_setting('velentis.dm', true), '') <> '1' then
    new.sender := old.sender; new.recipient := old.recipient; new.body := old.body; new.created_at := old.created_at;
    new.reply_to := old.reply_to; new.pic := old.pic; new.has_pic := old.has_pic; new.deleted := old.deleted;
  end if;
  return new;
end $$;
drop trigger if exists dm_upd on direct_messages;
create trigger dm_upd before update on direct_messages for each row execute function dm_before_update();

create or replace function dm_react(mid bigint, e text) returns boolean
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or not exists (select 1 from direct_messages m where m.id = mid and (m.sender = me or m.recipient = me) and not m.deleted) then raise exception 'You cannot react to that.'; end if;
  if exists (select 1 from dm_reactions where msg_id = mid and user_id = me and emoji = e) then
    delete from dm_reactions where msg_id = mid and user_id = me; return false;
  end if;
  insert into dm_reactions (msg_id, user_id, emoji) values (mid, me, e)
  on conflict (msg_id, user_id) do update set emoji = excluded.emoji;
  return true;
end $$;

create or replace function dm_delete(mid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('velentis.dm', '1', true);
  update direct_messages set deleted = true, body = 'Message deleted', pic = null, has_pic = false, reply_to = null where id = mid and sender = auth.uid();
  delete from dm_reactions where msg_id = mid and exists (select 1 from direct_messages where id = mid and sender = auth.uid());
end $$;

-- photos in chats also disappear from the server after 5 days
create or replace function feed_cleanup() returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from post_pics using posts p where p.id = post_pics.post_id and p.created_at < now() - interval '5 days';
  delete from posts where created_at < now() - interval '30 days';
  perform set_config('velentis.dm', '1', true);
  update direct_messages set pic = null where pic is not null and created_at < now() - interval '5 days';
end $$;
revoke execute on function feed_cleanup() from public, anon, authenticated;
