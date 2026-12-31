create type public.app_role as enum ('user', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.plants (
  id uuid primary key default gen_random_uuid(),
  common_name text not null,
  scientific_name text not null,
  description text not null,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.plant_conditions (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid not null references public.plants(id) on delete cascade,
  sunlight text not null check (sunlight in ('Full sun', 'Partial shade', 'Full shade')),
  soil text not null,
  water text not null check (water in ('Low', 'Moderate', 'High')),
  environment text not null,
  region text,
  bloom text,
  extra_facts text,
  unique (plant_id)
);

create table public.favourites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  plant_id uuid not null references public.plants(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, plant_id)
);

create table public.personal_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plant_id uuid not null references public.plants(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index plants_common_name_idx on public.plants (common_name);
create index plants_scientific_name_idx on public.plants (scientific_name);
create index plant_conditions_sunlight_idx on public.plant_conditions (sunlight);
create index plant_conditions_soil_idx on public.plant_conditions (soil);
create index plant_conditions_water_idx on public.plant_conditions (water);
create index plant_conditions_environment_idx on public.plant_conditions (environment);
create index favourites_user_idx on public.favourites (user_id);
create index personal_notes_user_idx on public.personal_notes (user_id, updated_at desc);
create index personal_notes_plant_idx on public.personal_notes (plant_id);

alter table public.profiles enable row level security;
alter table public.plants enable row level security;
alter table public.plant_conditions enable row level security;
alter table public.favourites enable row level security;
alter table public.personal_notes enable row level security;

create policy "catalogue readable to everyone"
on public.plants for select using (true);

create policy "plant conditions readable to everyone"
on public.plant_conditions for select using (true);

create policy "users manage own profile"
on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "users manage own favourites"
on public.favourites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "users manage own notes"
on public.personal_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "admins manage plants"
on public.plants for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
) with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

create policy "admins manage plant conditions"
on public.plant_conditions for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
) with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
