-- Beginning of Guidance: the Shaykh's own outline for January 2027.
--
-- Replaces the eight sessions written in 0023. Still eight, now divided two
-- on purification, three on prayer and three on fasting, at 70 to 90 minutes
-- each. Titles and subjects are the Shaykh's. Waking, the walk to the masjid
-- and Friday no longer have sessions, so the summary stops promising them.
--
-- Dates, fee, venue and status are untouched.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set tagline = 'Purification, prayer and fasting, from Imām al-Ghazālī’s Bidāyat al-Hidāya',
       summary = 'Bidāyat al-Hidāya is Imām al-Ghazālī’s short guide for anyone who wants what they know to become what they do. Over eight sessions we study its teaching on acts of obedience: two sessions on purification, three on prayer and three on fasting. Each session covers the fiqh of an act together with Ghazālī’s account of what it is meant to do to the heart. The course ends shortly before Ramadan, and its last three sessions, on fasting, are a direct preparation for it.',
       format_note = '8 sessions of 70 to 90 minutes: 7 on Zoom, and the last in person · Recordings posted after each session',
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
 where slug = 'beginning-of-guidance';
