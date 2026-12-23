-- Get Ready for Ramadan: nine sessions, counting one open discussion in
-- person in Ottawa. The list of what is studied stays at its eight topics.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set format_note = '9 sessions, including one open discussion in person in Ottawa',
       summary = 'A short course on the acts of worship we return to every day and every year. Over nine sessions we study purification, prayer and fasting: two sessions on purification, three on prayer, three on fasting, and one open discussion in person. The sessions on fasting are a direct preparation for Ramadan.'
 where slug = 'purification-prayer-and-fasting';
