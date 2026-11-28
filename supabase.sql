-- =====================================================================
--  SKEMA DATABASE — Website Lembaga Penggalangan Dana
--  Jalankan seluruh isi file ini di Supabase → SQL Editor → Run.
--  Aman dijalankan ulang (tidak menghapus data).
--
--  ★ WAJIB: ganti email di bagian paling bawah dengan email admin Anda.
-- =====================================================================

-- 1) Daftar email yang boleh mengelola website -------------------------
create table if not exists public.admin_users (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- 2) Seluruh isi website disimpan sebagai satu dokumen JSON -----------
create table if not exists public.site_config (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3) Catatan donasi ----------------------------------------------------
create table if not exists public.donasi (
  id bigint generated always as identity primary key,
  kampanye_id text not null check (char_length(kampanye_id) <= 100),
  nama text check (char_length(nama) <= 100),
  hp text check (char_length(hp) <= 30),
  nominal bigint not null check (nominal > 0 and nominal <= 100000000000),
  metode text not null default 'bank' check (metode in ('qris', 'bank', 'tunai', 'lainnya')),
  doa text check (char_length(doa) <= 500),
  status text not null default 'pending' check (status in ('pending', 'terverifikasi', 'ditolak')),
  catatan_admin text,
  created_at timestamptz not null default now()
);
create index if not exists donasi_kampanye_status_idx on public.donasi (kampanye_id, status);
create index if not exists donasi_created_idx on public.donasi (created_at desc);

-- 4) Keamanan (Row Level Security) -------------------------------------
alter table public.admin_users enable row level security;
alter table public.site_config enable row level security;
alter table public.donasi enable row level security;

drop policy if exists "admin lihat daftar admin" on public.admin_users;
create policy "admin lihat daftar admin" on public.admin_users
  for select to authenticated using (public.is_admin());

drop policy if exists "publik baca config" on public.site_config;
create policy "publik baca config" on public.site_config
  for select using (true);

drop policy if exists "admin kelola config" on public.site_config;
create policy "admin kelola config" on public.site_config
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Pengunjung hanya boleh MENGIRIM konfirmasi (status pending),
-- tidak bisa melihat / mengubah data donasi orang lain.
drop policy if exists "publik kirim konfirmasi" on public.donasi;
create policy "publik kirim konfirmasi" on public.donasi
  for insert to anon, authenticated
  with check (status = 'pending' and catatan_admin is null);

drop policy if exists "admin kelola donasi" on public.donasi;
create policy "admin kelola donasi" on public.donasi
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 5) Fungsi publik: rekap donasi terverifikasi --------------------------
create or replace function public.statistik_kampanye()
returns table (kampanye_id text, total bigint, jumlah bigint)
language sql stable security definer
set search_path = public
as $$
  select d.kampanye_id, coalesce(sum(d.nominal), 0)::bigint, count(*)::bigint
  from public.donasi d
  where d.status = 'terverifikasi'
  group by d.kampanye_id;
$$;

create or replace function public.donatur_terbaru(kid text, n int default 10)
returns table (nama text, nominal bigint, doa text, created_at timestamptz)
language sql stable security definer
set search_path = public
as $$
  select coalesce(nullif(trim(d.nama), ''), 'Hamba Allah'), d.nominal, d.doa, d.created_at
  from public.donasi d
  where d.status = 'terverifikasi' and d.kampanye_id = kid
  order by d.created_at desc
  limit least(greatest(n, 1), 50);
$$;

grant execute on function public.statistik_kampanye() to anon, authenticated;
grant execute on function public.donatur_terbaru(text, int) to anon, authenticated;

-- 6) Penyimpanan gambar (bucket "media", bisa dilihat publik) -----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media publik baca" on storage.objects;
create policy "media publik baca" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "admin upload media" on storage.objects;
create policy "admin upload media" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "admin ubah media" on storage.objects;
create policy "admin ubah media" on storage.objects
  for update to authenticated using (bucket_id = 'media' and public.is_admin());

drop policy if exists "admin hapus media" on storage.objects;
create policy "admin hapus media" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- 7) ★ EMAIL ADMIN — ganti dengan email Anda (boleh lebih dari satu) ----
insert into public.admin_users (email) values
  ('huznulabdi22@gmail.com'), ('admintbqk@gmail.com')
on conflict (email) do nothing;
