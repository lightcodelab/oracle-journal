ALTER TABLE public.playlist_tracks
  ADD COLUMN media_kind text NOT NULL DEFAULT 'audio' CHECK (media_kind IN ('audio','video')),
  ADD COLUMN card_id uuid REFERENCES public.cards(id) ON DELETE CASCADE,
  ADD COLUMN content_resource_id uuid REFERENCES public.content_resources(id) ON DELETE CASCADE;
ALTER TABLE public.playlist_tracks DROP CONSTRAINT playlist_tracks_has_source;
ALTER TABLE public.playlist_tracks ADD CONSTRAINT playlist_tracks_has_source
  CHECK (resource_id IS NOT NULL OR lesson_id IS NOT NULL OR card_id IS NOT NULL OR content_resource_id IS NOT NULL);
DROP INDEX IF EXISTS public.playlist_tracks_resource_unique;
DROP INDEX IF EXISTS public.playlist_tracks_lesson_unique;
CREATE UNIQUE INDEX playlist_tracks_resource_unique ON public.playlist_tracks
  (playlist_id, resource_id, media_kind, COALESCE(resource_audio_file_id, '00000000-0000-0000-0000-000000000000'::uuid))
  WHERE resource_id IS NOT NULL;
CREATE UNIQUE INDEX playlist_tracks_lesson_unique ON public.playlist_tracks
  (playlist_id, lesson_id, media_kind, COALESCE(lesson_audio_file_id, '00000000-0000-0000-0000-000000000000'::uuid))
  WHERE lesson_id IS NOT NULL;
CREATE UNIQUE INDEX playlist_tracks_card_unique ON public.playlist_tracks (playlist_id, card_id, media_kind) WHERE card_id IS NOT NULL;
CREATE UNIQUE INDEX playlist_tracks_content_unique ON public.playlist_tracks (playlist_id, content_resource_id, media_kind) WHERE content_resource_id IS NOT NULL;

ALTER TABLE public.ritual_steps DROP CONSTRAINT ritual_steps_resource_source_check;
ALTER TABLE public.ritual_steps ADD CONSTRAINT ritual_steps_resource_source_check
  CHECK (resource_source = ANY (ARRAY['content'::text, 'healing'::text, 'card_video'::text]));

CREATE OR REPLACE FUNCTION public.ritual_step_validate()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.kind = 'deck' THEN
    IF NEW.deck_id IS NULL OR NOT EXISTS (SELECT 1 FROM decks d WHERE d.id = NEW.deck_id AND d.is_published AND NOT COALESCE(d.is_starter,false)) THEN
      RAISE EXCEPTION 'This deck is not available for rituals';
    END IF;
    NEW.spread_type := NULL; NEW.resource_id := NULL; NEW.resource_source := NULL;
  ELSIF NEW.kind = 'spread' THEN
    IF NEW.spread_type IS NULL OR NEW.spread_type NOT IN ('past-present-future','daily-guidance','mind-body-spirit','situation-challenge-advice','shadow-and-light','inner-compass') THEN
      RAISE EXCEPTION 'This spread is not available for rituals';
    END IF;
    NEW.deck_id := NULL; NEW.resource_id := NULL; NEW.resource_source := NULL;
  ELSE
    IF NEW.resource_id IS NULL OR NEW.resource_source IS NULL THEN
      RAISE EXCEPTION 'A resource is required';
    END IF;
    IF TG_OP = 'INSERT' OR NEW.resource_id IS DISTINCT FROM OLD.resource_id OR NEW.resource_source IS DISTINCT FROM OLD.resource_source THEN
      IF NEW.resource_source = 'content' AND NOT EXISTS (SELECT 1 FROM content_resources c WHERE c.id = NEW.resource_id AND c.status = 'published' AND NOT COALESCE(c.is_course,false)) THEN
        RAISE EXCEPTION 'This resource is not available for rituals';
      ELSIF NEW.resource_source = 'healing' AND NOT EXISTS (SELECT 1 FROM healing_resources h WHERE h.id = NEW.resource_id AND h.status = 'published') THEN
        RAISE EXCEPTION 'This resource is not available for rituals';
      ELSIF NEW.resource_source = 'card_video' AND NOT EXISTS (
        SELECT 1 FROM cards c JOIN decks d ON d.id = c.deck_id
        WHERE c.id = NEW.resource_id AND d.is_published AND COALESCE(c.content_sections->>'vimeo_video','') <> '') THEN
        RAISE EXCEPTION 'This video is not available for rituals';
      END IF;
    END IF;
    NEW.deck_id := NULL; NEW.spread_type := NULL;
  END IF;
  RETURN NEW;
END $function$;