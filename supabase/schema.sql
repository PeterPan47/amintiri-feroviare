create table if not exists public.site_catalog (
  id smallint primary key check (id = 1),
  products jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_catalog
  add column if not exists site_content jsonb not null default '{}'::jsonb;

alter table public.site_catalog enable row level security;
grant select on public.site_catalog to anon, authenticated;
grant insert, update on public.site_catalog to authenticated;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false);
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

drop policy if exists "Catalog is readable by everyone" on public.site_catalog;
create policy "Catalog is readable by everyone"
  on public.site_catalog for select
  using (true);

drop policy if exists "Only admins can insert catalog" on public.site_catalog;
create policy "Only admins can insert catalog"
  on public.site_catalog for insert to authenticated
  with check (public.is_site_admin());

drop policy if exists "Only admins can update catalog" on public.site_catalog;
create policy "Only admins can update catalog"
  on public.site_catalog for update to authenticated
  using (public.is_site_admin())
  with check (public.is_site_admin());

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = excluded.public;

insert into storage.buckets (id, name, public)
values ('catalog-files', 'catalog-files', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Product images are publicly readable" on storage.objects;
create policy "Product images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Only admins can upload product images" on storage.objects;
create policy "Only admins can upload product images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and public.is_site_admin());

drop policy if exists "Only admins can update product images" on storage.objects;
create policy "Only admins can update product images"
  on storage.objects for update to authenticated
  using (bucket_id = 'product-images' and public.is_site_admin())
  with check (bucket_id = 'product-images' and public.is_site_admin());

drop policy if exists "Only admins can delete product images" on storage.objects;
create policy "Only admins can delete product images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and public.is_site_admin());

drop policy if exists "Catalog files are publicly readable" on storage.objects;
create policy "Catalog files are publicly readable"
  on storage.objects for select
  using (bucket_id = 'catalog-files');

drop policy if exists "Only admins can upload catalog files" on storage.objects;
create policy "Only admins can upload catalog files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'catalog-files' and public.is_site_admin());

drop policy if exists "Only admins can update catalog files" on storage.objects;
create policy "Only admins can update catalog files"
  on storage.objects for update to authenticated
  using (bucket_id = 'catalog-files' and public.is_site_admin())
  with check (bucket_id = 'catalog-files' and public.is_site_admin());

drop policy if exists "Only admins can delete catalog files" on storage.objects;
create policy "Only admins can delete catalog files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'catalog-files' and public.is_site_admin());
