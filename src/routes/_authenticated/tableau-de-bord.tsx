import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MessageCircle, Package, Tags, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { DashboardNav } from "@/components/DashboardNav";

export const Route = createFileRoute("/_authenticated/tableau-de-bord")({
  head: () => ({
    meta: [
      { title: "Tableau de bord — Sunu-Boutique" },
      { name: "description", content: "Suivi de votre boutique et de vos commandes WhatsApp." },
      { property: "og:title", content: "Tableau de bord — Sunu-Boutique" },
      { property: "og:description", content: "Espace vendeur Sunu-Boutique." },
    ],
  }),
  component: TableauDeBord,
  errorComponent: () => (
    <p className="p-8 text-center text-muted-foreground">
      Impossible de charger votre tableau de bord.
    </p>
  ),
});

function TableauDeBord() {
  const { data, isLoading } = useQuery({
    queryKey: ["tableau-de-bord"],
    queryFn: async () => {
      const { data: boutique } = await supabase
        .from("boutiques")
        .select("*")
        .maybeSingle();
      if (!boutique) return { boutique: null, produits: 0, categories: 0, clics: 0, top: [] };

      const [produits, categories, clics, top] = await Promise.all([
        supabase
          .from("produits")
          .select("id", { count: "exact", head: true })
          .eq("boutique_id", boutique.id),
        supabase
          .from("categories")
          .select("id", { count: "exact", head: true })
          .eq("boutique_id", boutique.id),
        supabase
          .from("clics_whatsapp")
          .select("id", { count: "exact", head: true })
          .eq("boutique_id", boutique.id),
        supabase
          .from("produits")
          .select("id, titre, clics_whatsapp(count)")
          .eq("boutique_id", boutique.id)
          .limit(5),
      ]);

      return {
        boutique,
        produits: produits.count ?? 0,
        categories: categories.count ?? 0,
        clics: clics.count ?? 0,
        top: top.data ?? [],
      };
    },
  });

  return (
    <div>
      <DashboardNav />
      <div className="mx-auto max-w-5xl px-4 py-8">
        {isLoading ? (
          <p className="text-muted-foreground">Chargement…</p>
        ) : !data?.boutique ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <h1 className="text-2xl font-semibold">Bienvenue !</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Configurez d'abord votre boutique pour commencer à ajouter des produits.
            </p>
            <Link
              to="/ma-boutique"
              className="gradient-warm mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Configurer ma boutique
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-3xl font-semibold">{data.boutique.nom}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Lien public : /boutique/{data.boutique.slug}
                </p>
              </div>
              <Link
                to="/mes-produits"
                className="gradient-warm inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Gérer mes produits <ExternalLink className="size-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Stat icon={Package} label="Produits" valeur={data.produits} />
              <Stat icon={Tags} label="Catégories" valeur={data.categories} />
              <Stat icon={MessageCircle} label="Clics WhatsApp" valeur={data.clics} />
            </div>

            <h2 className="mt-10 text-xl font-semibold">Clics par produit</h2>
            {data.top.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">Aucun produit pour l'instant.</p>
            ) : (
              <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
                {data.top.map((p) => (
                  <li key={p.id} className="flex items-center justify-between px-5 py-3 text-sm">
                    <span>{p.titre}</span>
                    <span className="font-semibold text-primary">
                      {p.clics_whatsapp?.[0]?.count ?? 0} clics
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  valeur,
}: {
  icon: typeof Package;
  label: string;
  valeur: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <Icon className="size-5 text-primary" />
      <p className="mt-3 text-3xl font-semibold">{valeur}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
