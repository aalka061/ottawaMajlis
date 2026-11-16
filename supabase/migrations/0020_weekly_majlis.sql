-- The weekly majlis: a standing gathering beside the termly programs, with its
-- own page at /weekly. Run this once in the Supabase SQL editor.
--
-- Two tables. One row says what the gathering is and when it meets; the books
-- are a list because more than one text can be on the go at once, and a book
-- that is finished stays on the page under "read before" rather than vanishing.

create table if not exists weekly_majlis (
  id boolean primary key default true check (id),
  about text not null default '',
  meets text not null default '',
  location text not null default '',
  updated_at timestamptz not null default now()
);

insert into weekly_majlis (id) values (true) on conflict (id) do nothing;

create table if not exists weekly_books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_ar text,
  author text,
  -- Where the reading stopped last week, i.e. where it picks up next.
  current_page integer check (current_page is null or current_page > 0),
  -- Anything a page number does not say: "end of the chapter on patience".
  page_note text,
  arabic_pdf_url text,
  english_pdf_url text,
  status text not null default 'reading' check (status in ('reading', 'finished')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table weekly_majlis enable row level security;
alter table weekly_books enable row level security;
