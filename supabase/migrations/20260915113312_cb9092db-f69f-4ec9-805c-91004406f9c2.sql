CREATE TABLE public.boutiques (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  nom text NOT NULL,
  slug text NOT NULL UNIQUE,
  bio text,
  logo_url text,
  whatsapp text NOT NULL,
  ville text,
  categorie text,
  actif boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.boutiques TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.boutiques TO authenticated;
GRANT ALL ON public.boutiques TO service_role;
ALTER TABLE public.boutiques ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Boutiques actives visibles par tous"
  ON public.boutiques FOR SELECT TO anon, authenticated
  USING (actif = true OR auth.uid() = user_id);
CREATE POLICY "Le vendeur cree sa boutique"
  ON public.boutiques FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Le vendeur modifie sa boutique"
  ON public.boutiques FOR UPDATE TO authenticated
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Le vendeur supprime sa boutique"
  ON public.boutiques FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  boutique_id uuid NOT NULL REFERENCES public.boutiques(id) ON DELETE CASCADE,
  nom text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX categories_boutique_id_idx ON public.categories(boutique_id);

GRANT SELECT ON public.categories TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories visibles par tous"
  ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Le vendeur gere ses categories"
  ON public.categories FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.boutiques b WHERE b.id = boutique_id AND b.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.boutiques b WHERE b.id = boutique_id AND b.user_id = auth.uid()));

CREATE TABLE public.produits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  boutique_id uuid NOT NULL REFERENCES public.boutiques(id) ON DELETE CASCADE,
  categorie_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  titre text NOT NULL,
  description text,
  prix numeric(12,2) NOT NULL DEFAULT 0,
  image_url text,
  reference text,
  disponible boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX produits_boutique_id_idx ON public.produits(boutique_id);

GRANT SELECT ON public.produits TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.produits TO authenticated;
GRANT ALL ON public.produits TO service_role;
ALTER TABLE public.produits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Produits visibles par tous"
  ON public.produits FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Le vendeur gere ses produits"
  ON public.produits FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.boutiques b WHERE b.id = boutique_id AND b.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.boutiques b WHERE b.id = boutique_id AND b.user_id = auth.uid()));

CREATE TABLE public.variantes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  produit_id uuid NOT NULL REFERENCES public.produits(id) ON DELETE CASCADE,
  type text NOT NULL,
  valeur text NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX variantes_produit_id_idx ON public.variantes(produit_id);

GRANT SELECT ON public.variantes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.variantes TO authenticated;
GRANT ALL ON public.variantes TO service_role;
ALTER TABLE public.variantes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Variantes visibles par tous"
  ON public.variantes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Le vendeur gere ses variantes"
  ON public.variantes FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.produits p JOIN public.boutiques b ON b.id = p.boutique_id WHERE p.id = produit_id AND b.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.produits p JOIN public.boutiques b ON b.id = p.boutique_id WHERE p.id = produit_id AND b.user_id = auth.uid()));

CREATE TABLE public.clics_whatsapp (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  boutique_id uuid NOT NULL REFERENCES public.boutiques(id) ON DELETE CASCADE,
  produit_id uuid REFERENCES public.produits(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX clics_boutique_id_idx ON public.clics_whatsapp(boutique_id);

GRANT INSERT ON public.clics_whatsapp TO anon;
GRANT SELECT, INSERT ON public.clics_whatsapp TO authenticated;
GRANT ALL ON public.clics_whatsapp TO service_role;
ALTER TABLE public.clics_whatsapp ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tout visiteur peut enregistrer un clic"
  ON public.clics_whatsapp FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Le vendeur lit ses clics"
  ON public.clics_whatsapp FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.boutiques b WHERE b.id = boutique_id AND b.user_id = auth.uid()));

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER boutiques_updated_at BEFORE UPDATE ON public.boutiques
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER produits_updated_at BEFORE UPDATE ON public.produits
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();