-- Get Ready for Ramadan: a shorter Where row.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set location = 'Online on Zoom, and one in person'
 where slug = 'purification-prayer-and-fasting';
