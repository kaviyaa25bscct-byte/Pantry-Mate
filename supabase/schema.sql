create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.pantry_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  category text not null check (category in ('Vegetables','Fruit','Dairy','Protein','Pantry','Drinks')),
  quantity numeric(10,2) not null check (quantity > 0),
  unit text not null check (char_length(unit) between 1 and 30),
  expiry_date date not null,
  icon text not null default '📦',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  quantity text not null,
  category text not null,
  checked boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.pantry_items enable row level security;
alter table public.shopping_items enable row level security;

create policy "Users manage their profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users manage their pantry"
  on public.pantry_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage their shopping list"
  on public.shopping_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
