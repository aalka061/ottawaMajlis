-- Get Ready for Ramadan: classes run 7:30 to 8:45 pm. The Format row drops
-- "70 to 90 minutes", which no longer agrees with that.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set format_note = '8 sessions over 4 weeks',
       meeting_note = 'Tuesdays and Thursdays, 7:30–8:45 pm ET · 12 January to 4 February 2027'
 where slug = 'purification-prayer-and-fasting';
