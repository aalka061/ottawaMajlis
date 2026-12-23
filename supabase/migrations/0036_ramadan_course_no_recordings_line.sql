-- Get Ready for Ramadan: the Format row no longer mentions recordings.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set format_note = '8 sessions of 70 to 90 minutes'
 where slug = 'purification-prayer-and-fasting';
