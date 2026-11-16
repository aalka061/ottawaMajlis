-- The day the majlis began reading each book. Optional: left empty when nobody
-- remembers, rather than guessed.
alter table weekly_books add column if not exists started_on date;
