create table public.content (id text primary key, data jsonb not null);
alter table public.content enable row level security;
grant select on public.content to anon, authenticated;
grant insert, update on public.content to authenticated;
create policy "lecture" on public.content for select using (true);
create policy "ajout admin" on public.content for insert to authenticated with check ((auth.jwt()->>'email') = 's2hztravaux@gmail.com');
create policy "modif admin" on public.content for update to authenticated using ((auth.jwt()->>'email') = 's2hztravaux@gmail.com');
