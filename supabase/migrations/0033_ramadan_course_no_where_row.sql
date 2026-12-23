-- Get Ready for Ramadan: empties location, which drops the Where row from
-- the page. Format and When still say which sessions are on Zoom.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set location = ''
 where slug = 'purification-prayer-and-fasting';
