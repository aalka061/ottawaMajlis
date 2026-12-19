-- Beginning of Guidance: the course is no longer taught from a set book.
--
-- Takes the book and its author out of the tagline and the summary, and
-- empties book_note, which drops the Book row from the page.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set tagline = 'Purification, prayer and fasting',
       summary = 'A short course on the acts of worship we return to every day and every year. Over eight sessions we study purification, prayer and fasting: two sessions on purification, three on prayer and three on fasting. The course ends shortly before Ramadan, and its last three sessions, on fasting, are a direct preparation for it.',
       book_note = ''
 where slug = 'beginning-of-guidance';
