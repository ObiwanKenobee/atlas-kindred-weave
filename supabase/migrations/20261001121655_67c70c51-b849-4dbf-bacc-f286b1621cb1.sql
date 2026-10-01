CREATE TABLE public.capital_pools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  source_name text NOT NULL,
  source_type text NOT NULL DEFAULT 'investor',
  currency text NOT NULL DEFAULT 'KES',
  committed_amount numeric NOT NULL DEFAULT 0 CHECK (committed_amount >= 0),
  thesis text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.capital_pools TO authenticated;
GRANT ALL ON public.capital_pools TO service_role;
ALTER TABLE public.capital_pools ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own pools" ON public.capital_pools FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.capital_allocations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  pool_id uuid NOT NULL REFERENCES public.capital_pools(id) ON DELETE CASCADE,
  business_id uuid REFERENCES public.businesses(id) ON DELETE SET NULL,
  recipient_name text NOT NULL,
  amount numeric NOT NULL CHECK (amount > 0),
  purpose text NOT NULL,
  status text NOT NULL DEFAULT 'planned',
  recovered_amount numeric NOT NULL DEFAULT 0 CHECK (recovered_amount >= 0),
  deployed_at date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.capital_allocations TO authenticated;
GRANT ALL ON public.capital_allocations TO service_role;
ALTER TABLE public.capital_allocations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own allocations" ON public.capital_allocations FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.capital_pools p WHERE p.id = pool_id AND p.user_id = auth.uid()));

CREATE TABLE public.capital_outcomes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  allocation_id uuid NOT NULL REFERENCES public.capital_allocations(id) ON DELETE CASCADE,
  kind text NOT NULL,
  label text NOT NULL,
  value numeric NOT NULL DEFAULT 0,
  unit text,
  evidence_status text NOT NULL DEFAULT 'user_confirmed',
  recorded_at date NOT NULL DEFAULT current_date,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.capital_outcomes TO authenticated;
GRANT ALL ON public.capital_outcomes TO service_role;
ALTER TABLE public.capital_outcomes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own outcomes" ON public.capital_outcomes FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id AND EXISTS (SELECT 1 FROM public.capital_allocations a WHERE a.id = allocation_id AND a.user_id = auth.uid()));

CREATE OR REPLACE FUNCTION public.capital_touch_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
CREATE TRIGGER capital_pools_touch BEFORE UPDATE ON public.capital_pools FOR EACH ROW EXECUTE FUNCTION public.capital_touch_updated_at();
CREATE TRIGGER capital_allocations_touch BEFORE UPDATE ON public.capital_allocations FOR EACH ROW EXECUTE FUNCTION public.capital_touch_updated_at();