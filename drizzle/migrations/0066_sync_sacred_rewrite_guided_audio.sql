ALTER TABLE public.lesson_audio_files ADD COLUMN source_card_id uuid REFERENCES public.cards(id) ON DELETE CASCADE;
CREATE UNIQUE INDEX lesson_audio_files_source_card_unique ON public.lesson_audio_files(source_card_id) WHERE source_card_id IS NOT NULL;
CREATE OR REPLACE FUNCTION public.sync_sacred_rewrite_guided_audio() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE target_lesson uuid; audio_url text; audio_name text;
BEGIN
IF NEW.deck_id <> '85dddf8a-cd5e-4cdd-8ccc-af034052e484'::uuid THEN RETURN NEW; END IF;
audio_url := NULLIF(trim(NEW.content_sections->>'guided_audio_url'), '');
audio_name := COALESCE(NULLIF(NEW.content_sections->>'guided_audio_name',''), NEW.card_title || ' — Clearing');
SELECT id INTO target_lesson FROM public.lessons WHERE course_id = '26575f67-5d5d-410d-9766-00fb6d2a1d16'::uuid AND lesson_number = NEW.card_number;
IF audio_url IS NULL THEN
 DELETE FROM public.lesson_audio_files WHERE source_card_id = NEW.id;
ELSIF target_lesson IS NOT NULL THEN
 INSERT INTO public.lesson_audio_files(lesson_id,file_url,file_name,display_order,source_card_id)
 VALUES(target_lesson,audio_url,audio_name,COALESCE((SELECT max(display_order)+1 FROM public.lesson_audio_files WHERE lesson_id=target_lesson),0),NEW.id)
 ON CONFLICT(source_card_id) WHERE source_card_id IS NOT NULL DO UPDATE SET lesson_id=EXCLUDED.lesson_id,file_url=EXCLUDED.file_url,file_name=EXCLUDED.file_name;
END IF;
RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.sync_sacred_rewrite_guided_audio() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.sync_sacred_rewrite_guided_audio() TO service_role;
CREATE TRIGGER sync_sacred_rewrite_guided_audio AFTER INSERT OR UPDATE OF content_sections,card_number ON public.cards FOR EACH ROW EXECUTE FUNCTION public.sync_sacred_rewrite_guided_audio();