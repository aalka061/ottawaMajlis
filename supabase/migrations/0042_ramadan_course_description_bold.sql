-- Get Ready for Ramadan: the openings of the three parts are set in bold.
-- **Two asterisks** either side is how the page is told; it has to be
-- deployed with that before this is run.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set summary = 'Sit with Shaykh Zakaria AbdilAziz as we prepare for the blessed month.

**We begin with purification:** how the body is made ready for worship, and how the heart is meant to come with it.

**We then turn to prayer;** we learn how to stand before Allah. In those moments the servant is in intimate discourse with his Lord. We ask what that asks of the heart: to be present, to know before whom we stand, and to pray with humility, as those who know that He sees us.

**We close with fasting:** we learn how the fast is kept, and what it is for. In those hours the servant leaves aside even what is lawful, for the sake of his Lord. Hunger and thirst then call the heart to remain present, and the fast becomes a means of drawing nearer to Allah.

Over nine sessions, this is a chance to return to the acts of worship we live by every day and every year, and to meet Ramadan with them tended with care.'
 where slug = 'purification-prayer-and-fasting';
