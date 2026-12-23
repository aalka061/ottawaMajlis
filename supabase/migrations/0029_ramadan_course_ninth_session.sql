-- Get Ready for Ramadan: nine sessions, not eight. The ninth is questions
-- and answers, its date still to be announced.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor: it appends
-- to explore, so a second run would add the session twice.

update programs
   set format_note = '9 sessions of 70 to 90 minutes, the last one for questions and answers · Recordings posted after each session',
       meeting_note = 'Tuesdays and Thursdays, 7:30 pm ET · 12 January to 4 February 2027 · Q&A session date to be announced',
       summary = 'A short course on the acts of worship we return to every day and every year. Over nine sessions we study purification, prayer and fasting: two sessions on purification, three on prayer and three on fasting, then a final session for questions and answers. The sessions on fasting are a direct preparation for Ramadan.',
       explore = explore || '[{"date": "Date to be announced", "title": "Questions and Answers", "body": "A closing session for your questions on everything we have covered."}]'::jsonb
 where slug = 'purification-prayer-and-fasting';
