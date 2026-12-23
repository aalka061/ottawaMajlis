-- Get Ready for Ramadan: the ninth session is the in-person one, an open
-- discussion with the Shaykh. The dates come off the list of what is studied;
-- the When row still says when the course runs.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set format_note = '9 sessions of 70 to 90 minutes: 8 on Zoom, and the last in person · Recordings posted after each session',
       meeting_note = 'Tuesdays and Thursdays, 7:30 pm ET on Zoom · 12 January to 4 February 2027 · In-person session date to be announced',
       location = 'Online on Zoom; the last session in person in Ottawa, venue to be announced',
       summary = 'A short course on the acts of worship we return to every day and every year. Over nine sessions we study purification, prayer and fasting: two sessions on purification, three on prayer and three on fasting, then an open discussion in person with the Shaykh. The sessions on fasting are a direct preparation for Ramadan.',
       explore = '[
    {"title": "Purifying the Body and the Heart", "body": "The etiquette and method of wudū’."},
    {"title": "Completing Our Purification", "body": "Ghusl, its obligations and sunnahs."},
    {"title": "Standing Before Allah", "body": "The etiquette of prayer."},
    {"title": "Perfecting Our Prayer", "body": "The practical method of prayer."},
    {"title": "Praying Together", "body": "The etiquette of the imam and the congregation."},
    {"title": "The Purpose and Virtues of Fasting", "body": "An introduction to fasting."},
    {"title": "The Fiqh of Fasting", "body": "Its obligations, what invalidates it, and the consequences."},
    {"title": "Beyond Hunger and Thirst", "body": "The secrets of fasting."},
    {"title": "Open Discussion with the Shaykh", "body": "In person in Ottawa. Bring your questions."}
  ]'::jsonb
 where slug = 'purification-prayer-and-fasting';
