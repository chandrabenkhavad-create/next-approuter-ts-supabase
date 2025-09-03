# Next.js App Router + TypeScript + Tailwind + Supabase

Features:
- Interactive Purchase & Diesel forms (client-side validation).
- Save to Supabase via server Route Handlers (service role).
- DL-sized print page for Purchase tickets.
- Excel report (exceljs) from Supabase data.
- App Router + TS + Tailwind. Vercel ready.

## Setup

1) Install deps:
```bash
npm install
```

2) Create `.env.local` from `.env.example` and fill in values (Vercel → Project Settings → Environment Variables):
```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE=...
```

3) Supabase SQL (run in SQL Editor):
```sql
-- enable uuid extension if needed
create extension if not exists "uuid-ossp";

create table if not exists purchases (
  id uuid primary key default uuid_generate_v4(),
  purchase_name text,
  supplier_name text,
  gross_weight numeric,
  tare_weight numeric,
  net_weight numeric,
  driver_name text,
  site text,
  remarks text,
  created_at timestamp with time zone default now()
);

create table if not exists diesel (
  id uuid primary key default uuid_generate_v4(),
  vehicle_number text,
  liter numeric,
  rate numeric,
  amount numeric,
  driver_name text,
  pump text,
  odo_meter numeric,
  created_at timestamp with time zone default now()
);

-- RLS (optional): keep enabled; server routes use SERVICE ROLE (bypasses RLS).
alter table purchases enable row level security;
alter table diesel enable row level security;
-- Example read policy for anon (only if you want to read directly from client; not required here):
-- create policy "read_purchases" on purchases for select using (true);
-- create policy "read_diesel" on diesel for select using (true);
```

4) Run:
```bash
npm run dev
```

## Deploy to Vercel
- Upload this ZIP or connect repo.
- Add Environment Variables from `.env.example`.
- Deploy → API routes will run as serverless functions with SUPABASE_SERVICE_ROLE.
