-- The winter course, brought into line with its poster.
--
-- Now called "Get Ready for Ramadan". Classes are at 7:30 pm ET, not 8:45,
-- and the eighth session is Thursday 4 February, not Saturday 6 February.
-- One session is in person in Ottawa, its date and venue still TBD, so the
-- page no longer says it is the last. Each session carries its own date.
--
-- This also OPENS REGISTRATION: the poster sends people to the site to sign
-- up. The slug stays as it is; the short address, /ramadan, is in
-- next.config.ts.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set title = 'Get Ready for Ramadan',
       tagline = 'Purification, prayer and fasting, put right before the month begins',
       term = 'Begins Tuesday 12 January 2027',
       format_note = '8 sessions over 4 weeks, 70 to 90 minutes each · Recordings posted after each session',
       meeting_note = 'Tuesdays and Thursdays, 7:30 pm ET · 12 January to 4 February 2027',
       location = 'Online on Zoom, plus one in-person session in Ottawa (date and venue to be announced)',
       fee_note = '$75 for the full course',
       fee_amount = 75,
       status = 'open',
       explore = '[
    {"date": "Tue 12 Jan", "title": "Purifying the Body and the Heart", "body": "The etiquette and method of wudū’."},
    {"date": "Thu 14 Jan", "title": "Completing Our Purification", "body": "Ghusl, its obligations and sunnahs."},
    {"date": "Tue 19 Jan", "title": "Standing Before Allah", "body": "The etiquette of prayer."},
    {"date": "Thu 21 Jan", "title": "Perfecting Our Prayer", "body": "The practical method of prayer."},
    {"date": "Tue 26 Jan", "title": "Praying Together", "body": "The etiquette of the imam and the congregation."},
    {"date": "Thu 28 Jan", "title": "The Purpose and Virtues of Fasting", "body": "An introduction to fasting."},
    {"date": "Tue 2 Feb", "title": "The Fiqh of Fasting", "body": "Its obligations, what invalidates it, and the consequences."},
    {"date": "Thu 4 Feb", "title": "Beyond Hunger and Thirst", "body": "The secrets of fasting."}
  ]'::jsonb
 where slug = 'purification-prayer-and-fasting';
