ALTER TABLE public.revelations_readings ADD COLUMN reading_context text;

DROP FUNCTION public.draw_revelation(text);

CREATE FUNCTION public.draw_revelation(_guiding_question text DEFAULT ''::text, _reading_context text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE result public.revelations_readings; picked public.cards;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Please sign in to draw your card.'; END IF;
 IF _guiding_question IS NULL OR length(_guiding_question) > 500 THEN RAISE EXCEPTION 'Your question must be 500 characters or fewer.'; END IF;
 IF _reading_context IS NULL OR length(_reading_context) > 2000 THEN RAISE EXCEPTION 'Your context must be 2000 characters or fewer.'; END IF;
 PERFORM id FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
 SELECT * INTO result FROM public.revelations_readings WHERE user_id = auth.uid();
 IF FOUND THEN RETURN to_jsonb(result); END IF;
 IF NOT public.has_full_temple_access(auth.uid()) AND NOT public.has_free_spread_access(auth.uid()) THEN RAISE EXCEPTION 'Your introductory reading has already been used. You can return to your saved reading.'; END IF;
 SELECT c.* INTO picked FROM public.cards c JOIN public.decks d ON c.deck_id = d.id
 WHERE d.id = '85dddf8a-cd5e-4cdd-8ccc-af034052e484' AND d.is_published = true ORDER BY random() LIMIT 1;
 IF NOT FOUND THEN RAISE EXCEPTION 'The Sacred Rewrite cards are not available right now.'; END IF;
 INSERT INTO public.revelations_readings (user_id, card_id, card_title, image_file_name, guiding_question, reading_context)
 VALUES (auth.uid(), picked.id, picked.card_title, picked.image_file_name, trim(_guiding_question), nullif(trim(_reading_context), '')) RETURNING * INTO result;
 RETURN to_jsonb(result);
END; $function$;
REVOKE EXECUTE ON FUNCTION public.draw_revelation(text, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.draw_revelation(text, text) TO authenticated;

CREATE TABLE public.editable_landing_pages (
 slug text PRIMARY KEY,
 content jsonb NOT NULL,
 revision integer NOT NULL DEFAULT 1,
 updated_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT landing_page_slug_valid CHECK (slug = 'join-revelations'),
 CONSTRAINT landing_page_content_valid CHECK (jsonb_typeof(content) = 'object' AND jsonb_typeof(content->'rows') = 'array' AND jsonb_array_length(content->'rows') <= 100 AND octet_length(content::text) <= 1000000)
);
GRANT SELECT ON public.editable_landing_pages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.editable_landing_pages TO authenticated;
GRANT ALL ON public.editable_landing_pages TO service_role;
ALTER TABLE public.editable_landing_pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view landing pages" ON public.editable_landing_pages FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert landing pages" ON public.editable_landing_pages FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update landing pages" ON public.editable_landing_pages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete landing pages" ON public.editable_landing_pages FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE FUNCTION public.landing_page_revision() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN NEW.updated_at := now(); IF TG_OP = 'UPDATE' THEN NEW.revision := OLD.revision + 1; END IF; RETURN NEW; END; $$;
CREATE TRIGGER landing_page_revision BEFORE INSERT OR UPDATE ON public.editable_landing_pages FOR EACH ROW EXECUTE FUNCTION public.landing_page_revision();