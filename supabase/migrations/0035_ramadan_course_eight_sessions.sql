-- Get Ready for Ramadan: back to eight sessions, as on the poster. The ninth,
-- the open discussion, is gone, and nothing says which session is in person.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set format_note = '8 sessions of 70 to 90 minutes · Recordings posted after each session',
       meeting_note = 'Tuesdays and Thursdays, 7:30 pm ET · 12 January to 4 February 2027',
       location = 'Online on Zoom, and one in person',
       summary = 'A short course on the acts of worship we return to every day and every year. Over eight sessions we study purification, prayer and fasting: two sessions on purification, three on prayer and three on fasting. The sessions on fasting are a direct preparation for Ramadan.',
       explore = '[
    {"title": "Purifying the Body and the Heart", "body": "The etiquette and method of wudū’."},
    {"title": "Completing Our Purification", "body": "Ghusl, its obligations and sunnahs."},
    {"title": "Standing Before Allah", "body": "The etiquette of prayer."},
    {"title": "Perfecting Our Prayer", "body": "The practical method of prayer."},
    {"title": "Praying Together", "body": "The etiquette of the imam and the congregation."},
    {"title": "The Purpose and Virtues of Fasting", "body": "An introduction to fasting."},
    {"title": "The Fiqh of Fasting", "body": "Its obligations, what invalidates it, and the consequences."},
    {"title": "Beyond Hunger and Thirst", "body": "The secrets of fasting."}
  ]'::jsonb
 where slug = 'purification-prayer-and-fasting';
