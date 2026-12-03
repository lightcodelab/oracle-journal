ALTER TABLE public.playlist_tracks
  ADD COLUMN resource_audio_file_id uuid REFERENCES public.healing_resource_audio_files(id) ON DELETE CASCADE,
  ADD COLUMN lesson_audio_file_id uuid REFERENCES public.lesson_audio_files(id) ON DELETE CASCADE;
DROP INDEX IF EXISTS public.playlist_tracks_lesson_unique;
DROP INDEX IF EXISTS public.playlist_tracks_resource_unique;
CREATE UNIQUE INDEX playlist_tracks_resource_unique ON public.playlist_tracks
  (playlist_id, resource_id, COALESCE(resource_audio_file_id, '00000000-0000-0000-0000-000000000000'::uuid))
  WHERE resource_id IS NOT NULL;
CREATE UNIQUE INDEX playlist_tracks_lesson_unique ON public.playlist_tracks
  (playlist_id, lesson_id, COALESCE(lesson_audio_file_id, '00000000-0000-0000-0000-000000000000'::uuid))
  WHERE lesson_id IS NOT NULL;