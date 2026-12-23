create table if not exists public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null check (char_length(trim(nombre)) between 1 and 120),
  negocio text check (char_length(negocio) <= 160),
  tipo text check (char_length(tipo) <= 80),
  ciudad text check (char_length(ciudad) <= 160),
  email text not null check (char_length(email) <= 254),
  telefono text not null check (char_length(telefono) <= 40),
  modalidad text not null check (char_length(modalidad) <= 80),
  dia_preferido date,
  mensaje text check (char_length(mensaje) <= 4000),
  estado text not null default 'nueva'
    check (estado in ('nueva', 'contactada', 'agendada', 'descartada'))
);

alter table public.solicitudes enable row level security;

drop policy if exists "Publicar solicitudes" on public.solicitudes;
create policy "Publicar solicitudes"
on public.solicitudes
for insert
to anon
with check (estado = 'nueva');

drop policy if exists "Leer solicitudes autenticadas" on public.solicitudes;
create policy "Leer solicitudes autenticadas"
on public.solicitudes
for select
to authenticated
using (true);

drop policy if exists "Actualizar solicitudes autenticadas" on public.solicitudes;
create policy "Actualizar solicitudes autenticadas"
on public.solicitudes
for update
to authenticated
using (true)
with check (true);

grant usage on schema public to anon, authenticated;
grant insert on public.solicitudes to anon;
grant select, update on public.solicitudes to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'solicitudes'
  ) then
    alter publication supabase_realtime add table public.solicitudes;
  end if;
end;
$$;
