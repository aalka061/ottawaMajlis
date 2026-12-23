-- The Shaykh's bio, on every course: no longer names Muraqabah's academic
-- vision, nor Habib Umar bin Hafiz among those he studied under.
--
-- A row update, no DDL. Run this once in the Supabase SQL editor.

update programs
   set teacher_bio = replace(teacher_bio, 'heads Muraqabah’s academic vision and is a graduate', 'is a graduate'),
       teacher_credentials = replace(teacher_credentials::text, ', including Habib Umar bin Hafiz', '')::jsonb
 where teacher_name = 'Shaykh Zakaria AbdilAziz';
