-- Beginning of Guidance: the winter course, and the Level row it brings.
--
-- 1. level_note. Last course had no line saying how much prior study it
--    assumed, and one student found it was not what they had signed up for.
--    This ADDS A COLUMN, so like 0010 it has to be run in the Supabase SQL
--    editor BEFORE the admin register can save a program again — the form
--    posts the field now.
--
-- 2. The program itself, as a DRAFT. It is not shown on the site until its
--    status is set to open in the admin register.
--
--    The in-person session's date is fixed: Saturday 30 January 2027, in
--    place of the Thursday 28 January class. It does not move. Its venue and
--    time are not decided yet; the page says "venue to be announced", and
--    they go into location and meeting_note from the admin register once
--    they are.
--
--    The fee, $50, is as settled with the Shaykh.
--
-- Run this once in the Supabase SQL editor.

alter table programs
  add column if not exists level_note text not null default '';

insert into programs (
  slug, title, tagline, term, lede, summary, book_note, format_note, meeting_note,
  location, audience_note, level_note, fee_note, fee_amount, materials_note, capacity,
  teacher_name, teacher_bio, teacher_photo, teacher_url, teacher_credentials,
  status, explore
) values (
  'beginning-of-guidance',
  'Beginning of Guidance',
  'Prayer and fasting, from Imām al-Ghazālī’s Bidāyat al-Hidāya',
  'Starts Tuesday 5 January 2027',
  null,
  'Bidāyat al-Hidāya is Imām al-Ghazālī’s short guide for anyone who wants what they know to become what they do. Over eight sessions we read the chapters on acts of obedience in part one, starting with waking and wudū’ and going on to the prayer, Friday and the fast. Each session covers the fiqh of an act together with Ghazālī’s account of what it is meant to do to the heart. The course ends a few weeks before Ramadan, and its last session, on fasting, is a direct preparation for it.',
  'Bidāyat al-Hidāya by Imām al-Ghazālī — part one, the chapters on acts of obedience',
  '8 sessions: 7 on Zoom, and the last in person · Recordings posted after each session',
  'Tuesdays and Thursdays, 8:45 pm ET on Zoom · 5, 7, 12, 14, 19, 21 and 26 January 2027 · Last session in person on Saturday 30 January 2027',
  'Online on Zoom; the last session in person, venue to be announced',
  '',
  'Introductory. No prior study required.',
  '$50 for the whole course — all 8 sessions, including the in-person one, and every recording',
  50,
  'The Zoom link comes to you before the first session on 5 January.',
  20,
  'Shaykh Zakaria AbdilAziz',
  'Shaykh Zakaria AbdilAziz heads Muraqabah’s academic vision and is a graduate of the distinguished Alimiyyah program at Dar al-Mustafa in Tarim, Yemen, where he spent nearly two decades immersed in the traditional curriculum.',
  '/shaykh-zakaria.webp',
  'https://www.muraqabah.ca/',
  '[
    "Graduate of the Alimiyyah program at Dar al-Mustafa, Tarim, Yemen",
    "Nearly two decades of traditional study under eminent scholars, including Habib Umar bin Hafiz",
    "Formal authorizations (ijazat), including Hadith and Shafi’i jurisprudence"
  ]'::jsonb,
  'draft',
  '[
    {"title": "Where Guidance Begins", "body": "Ghazālī’s opening, and the adab of waking. Why knowledge without practice is a burden, and how the day is set by its first minutes."},
    {"title": "Water and the Heart", "body": "Wudū’, its fiqh and what each limb is meant to wash away."},
    {"title": "When There Is No Water", "body": "Ghusl and tayammum. The rulings people most often get wrong."},
    {"title": "The Walk to the Masjid", "body": "Leaving the house, the adhān, entering, and what to do while waiting for the iqāma."},
    {"title": "Standing Before God", "body": "The fiqh of the prayer. Arkān, wājibāt, sunan, and what actually invalidates it."},
    {"title": "Presence", "body": "Khushūʿ. Ghazālī on the difference between a prayer performed and a prayer accepted."},
    {"title": "Behind the Imam, and Friday", "body": "Jamāʿa, following the imam, and the adab of Jumuʿa."},
    {"title": "The Fast", "body": "The fiqh of fasting, and Ghazālī’s three levels of it. A direct preparation for Ramadan."}
  ]'::jsonb
)
on conflict (slug) do nothing;
