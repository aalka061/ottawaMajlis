-- A short description of each weekly book, shown under its title on /weekly.
alter table weekly_books add column if not exists summary text;
