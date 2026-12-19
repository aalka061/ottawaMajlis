-- Beginning of Guidance: starts Tuesday 12 January 2027, and costs $75.
--
-- Supersedes the dates and the $50 fee in 0023. Seven Zoom sessions from the
-- 12th run to Tuesday 2 February, so the in-person session moves from
-- Saturday 30 January to Saturday 6 February and stays the last one.
-- Thursday 4 February is left free. The venue is still to be announced.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set term = 'Starts Tuesday 12 January 2027',
       meeting_note = 'Tuesdays and Thursdays, 8:45 pm ET on Zoom · 12, 14, 19, 21, 26 and 28 January, and 2 February 2027 · Last session in person on Saturday 6 February 2027',
       materials_note = 'The Zoom link comes to you before the first session on 12 January.',
       fee_note = '$75 for the whole course — all 8 sessions, including the in-person one, and every recording',
       fee_amount = 75
 where slug = 'beginning-of-guidance';
