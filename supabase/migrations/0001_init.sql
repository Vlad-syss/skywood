create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  sort int default 0
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  category_id uuid references categories(id),
  price_usd numeric(10,2) not null check (price_usd >= 0),
  material text,
  badge text,
  stock int default 0 check (stock >= 0),
  model_url text,
  image_url text,
  swatches jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists profiles (
  user_id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  joined_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  contact_email text not null,
  contact_phone text,
  shipping jsonb not null,
  payment_method text not null,
  status text not null default 'pending_payment',
  subtotal numeric(10,2) not null check (subtotal >= 0),
  discount numeric(10,2) default 0 check (discount >= 0),
  shipping_cost numeric(10,2) default 0 check (shipping_cost >= 0),
  total numeric(10,2) not null check (total >= 0),
  notes text,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  qty int not null check (qty > 0),
  customization jsonb default '{}'::jsonb
);

alter table profiles enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table products enable row level security;
alter table categories enable row level security;

drop policy if exists "public read products" on products;
create policy "public read products" on products for select using (true);

drop policy if exists "public read categories" on categories;
create policy "public read categories" on categories for select using (true);

drop policy if exists "users read own profile" on profiles;
create policy "users read own profile" on profiles for select using (auth.uid() = user_id);

drop policy if exists "users update own profile" on profiles;
create policy "users update own profile" on profiles for update using (auth.uid() = user_id);

drop policy if exists "users insert own profile" on profiles;
create policy "users insert own profile" on profiles for insert with check (auth.uid() = user_id);

drop policy if exists "users read own orders" on orders;
create policy "users read own orders" on orders for select using (auth.uid() = user_id);

drop policy if exists "users create own orders" on orders;
create policy "users create own orders" on orders for insert with check (
  (auth.uid() = user_id) or (auth.uid() is null and user_id is null)
);

drop policy if exists "users read own order items" on order_items;
create policy "users read own order items" on order_items for select using (
  exists (
    select 1 from orders o
    where o.id = order_id
      and (o.user_id = auth.uid() or (o.user_id is null and auth.uid() is null))
  )
);

drop policy if exists "users insert own order items" on order_items;
create policy "users insert own order items" on order_items for insert with check (
  exists (
    select 1 from orders o
    where o.id = order_id
      and (o.user_id = auth.uid() or (o.user_id is null and auth.uid() is null))
  )
);

create or replace function public.handle_new_user() returns trigger as $$
begin
  insert into public.profiles (user_id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (user_id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
