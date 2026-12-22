-- Plan de escalada: esquema para Supabase
-- Pegar completo en Supabase > SQL Editor > New query > Run.
-- Cada persona (usuario autenticado) solo ve y edita sus propios perfiles y registros.
-- El panel de Supabase (Table editor / SQL editor) ve todo, para analizar y exportar CSV.

create table if not exists public.athletes (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nombre text,
  data jsonb not null default '{}'::jsonb,   -- perfil completo tal como lo guarda la app
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.logs (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  athlete_id uuid not null references public.athletes(id) on delete cascade,
  fecha date not null,
  tipo text not null,
  minutos integer check (minutos >= 0),
  rpe integer check (rpe between 0 and 10),
  srpe integer generated always as (coalesce(minutos,0) * coalesce(rpe,0)) stored,
  dolor integer check (dolor between 0 and 10),
  zona text,
  test_kg numeric,            -- kg añadidos en test de dedos (negativo = asistencia)
  nota text,
  data jsonb not null default '{}'::jsonb,   -- registro completo tal como lo guarda la app
  created_at timestamptz not null default now()
);

create index if not exists logs_athlete_fecha on public.logs (athlete_id, fecha);
create index if not exists athletes_owner on public.athletes (owner);
create index if not exists logs_owner on public.logs (owner);

alter table public.athletes enable row level security;
alter table public.logs enable row level security;

drop policy if exists "athletes propios" on public.athletes;
create policy "athletes propios" on public.athletes
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

drop policy if exists "logs propios" on public.logs;
create policy "logs propios" on public.logs
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (
    owner = (select auth.uid())
    and exists (select 1 from public.athletes a where a.id = athlete_id and a.owner = (select auth.uid()))
  );

-- Permisos de la Data API (necesarios si el proyecto no concede acceso automático a tablas nuevas)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.athletes to authenticated;
grant select, insert, update, delete on public.logs to authenticated;

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists athletes_touch on public.athletes;
create trigger athletes_touch before update on public.athletes
  for each row execute function public.touch_updated_at();

-- Vistas para analizar (solo desde el panel; security_invoker respeta RLS si se consultan desde la app)
create or replace view public.v_carga_semanal with (security_invoker = true) as
select a.nombre, l.athlete_id, date_trunc('week', l.fecha)::date as semana,
       count(*) as sesiones, sum(l.srpe) as carga_srpe, max(l.dolor) as dolor_max
from public.logs l join public.athletes a on a.id = l.athlete_id
group by a.nombre, l.athlete_id, date_trunc('week', l.fecha);

create or replace view public.v_tests_dedos with (security_invoker = true) as
select a.nombre, l.fecha, l.test_kg,
       (a.data->>'peso')::numeric as peso,
       round(((a.data->>'peso')::numeric + l.test_kg) / nullif((a.data->>'peso')::numeric,0), 2) as ratio
from public.logs l join public.athletes a on a.id = l.athlete_id
where l.test_kg is not null;

grant select on public.v_carga_semanal to authenticated;
grant select on public.v_tests_dedos to authenticated;

-- Sin sesión iniciada no hay acceso a nada (además de RLS). En un proyecto ya creado, basta correr estas líneas.
revoke all on public.athletes, public.logs, public.v_carga_semanal, public.v_tests_dedos from anon;
