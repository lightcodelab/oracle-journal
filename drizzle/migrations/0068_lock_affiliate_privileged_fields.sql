CREATE OR REPLACE FUNCTION public.affiliates_guard_privileged_columns()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.status := 'pending';
    NEW.commission_signup_pct := NULL;
    NEW.commission_recurring_pct := NULL;
    NEW.approved_at := NULL;
    NEW.notes := NULL;
    NEW.stripe_connect_account_id := NULL;
    RETURN NEW;
  END IF;
  NEW.status := OLD.status;
  NEW.commission_signup_pct := OLD.commission_signup_pct;
  NEW.commission_recurring_pct := OLD.commission_recurring_pct;
  NEW.approved_at := OLD.approved_at;
  NEW.notes := OLD.notes;
  NEW.user_id := OLD.user_id;
  NEW.referral_code := OLD.referral_code;
  NEW.stripe_connect_account_id := OLD.stripe_connect_account_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS affiliates_guard_privileged_columns_ins_trg ON public.affiliates;
CREATE TRIGGER affiliates_guard_privileged_columns_ins_trg BEFORE INSERT ON public.affiliates
FOR EACH ROW EXECUTE FUNCTION public.affiliates_guard_privileged_columns();

ALTER TABLE public.affiliates
  ADD CONSTRAINT affiliates_commission_pct_range CHECK (
    (commission_signup_pct IS NULL OR commission_signup_pct BETWEEN 0 AND 100)
    AND (commission_recurring_pct IS NULL OR commission_recurring_pct BETWEEN 0 AND 100));

CREATE OR REPLACE FUNCTION public.affiliate_links_guard_model()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.commission_model := 'recurring';
    NEW.clicks := 0;
  ELSE
    NEW.commission_model := OLD.commission_model;
    NEW.clicks := OLD.clicks;
    NEW.affiliate_id := OLD.affiliate_id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS affiliate_links_guard_model_trg ON public.affiliate_links;
CREATE TRIGGER affiliate_links_guard_model_trg BEFORE INSERT OR UPDATE ON public.affiliate_links
FOR EACH ROW EXECUTE FUNCTION public.affiliate_links_guard_model();