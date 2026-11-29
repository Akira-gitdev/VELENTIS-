-- VELENTIS admin setup. PRIVATE: run this ONCE in Supabase (SQL Editor, New query, paste, Run).
-- Do NOT upload this file to GitHub. It holds your admin password.
-- Before running: open the app and make an account whose username is "aki" (sign up normally).
-- To change the password later, edit the number 1973 below and run it again.

do $$
declare uid uuid;
begin
  select id into uid from profiles where username = 'aki';
  if uid is null then
    raise exception 'There is no account with the username aki yet. Sign up as aki in the app first, then run this again.';
  end if;
  insert into admins (user_id, pin_hash)
  values (uid, encode(sha256(convert_to('1973' || uid::text, 'utf8')), 'hex'))
  on conflict (user_id) do update set pin_hash = excluded.pin_hash, fails = 0, locked_until = null;
end $$;
