-- The winter course is renamed. "Beginning of Guidance" was the English name
-- of the book it no longer teaches from.
--
-- The slug changes with it, so the page moves from
-- /programs/beginning-of-guidance to /programs/purification-prayer-and-fasting.
-- The tagline changes because the old one is now the title.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set slug = 'purification-prayer-and-fasting',
       title = 'Purification, Prayer and Fasting',
       tagline = 'Eight sessions in preparation for Ramadan'
 where slug = 'beginning-of-guidance';
