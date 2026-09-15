import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { DashboardNav } from "@/components/DashboardNav";
import { ImageBoutique } from "@/components/ImageBoutique";
import { formaterPrix, televerserImage } from "@/lib/boutique";

export const Route = createFileRoute("/_authenticated/mes-produits")({
  head: () => ({
    meta: [
      { title: "Mes produits — Sunu-Boutique" },
      { name: "description", content: "Ajoutez et gérez les produits et catégories de votre boutique." },
      { property: "og:title", content: "Mes produits — Sunu-Boutique" },
      { property: "og:description", content: "Gestion du catalogue de la boutique." },
    ],
  }),
  component: MesProduits,
  errorComponent: () => (
    <p className="p-8 text-center text-muted-foreground">Impossible de charger vos produits.</p>
  ),
});

type Variante = { id?: string; type: string; valeur: string; stock: number };

function MesProduits() {
  const queryClient = useQueryClient();
  const [edition, setEdition] = useState<string | "nouveau" | null>(null);
  const [nouvelleCategorie, setNouvelleCategorie] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["mes-produits"],
    queryFn: async () => {
      const { data: boutique } = await supabase.from("boutiques").select("*").maybeSingle();
      if (!boutique) return { boutique: null, produits: [], categories: [] };
      const [produits, categories] = await Promise.all([
        supabase
          .from("produits")
          .select("*, variantes(*)")
          .eq("boutique_id", boutique.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("categories")
          .select("*")
          .eq("boutique_id", boutique.id)
          .order("position"),
      ]);
      return {
        boutique,
        produits: produits.data ?? [],
        categories: categories.data ?? [],
      };
    },
  });

  async function ajouterCategorie() {
    if (!nouvelleCategorie.trim() || !data?.boutique) return;
    await supabase
      .from("categories")
      .insert({ boutique_id: data.boutique.id, nom: nouvelleCategorie.trim() });
    setNouvelleCategorie("");
    await queryClient.invalidateQueries({ queryKey: ["mes-produits"] });
  }

  async function supprimerCategorie(id: string) {
    await supabase.from("categories").delete().eq("id", id);
    await queryClient.invalidateQueries({ queryKey: ["mes-produits"] });
  }

  async function supprimerProduit(id: string) {
    await supabase.from("produits").delete().eq("id", id);
    await queryClient.invalidateQueries();
  }

  if (isLoading) {
    return (
      <div>
        <DashboardNav />
        <p className="p-8 text-muted-foreground">Chargement…</p>
      </div>
    );
  }

  if (!data?.boutique) {
    return (
      <div>
        <DashboardNav />
        <div className="mx-auto max-w-xl px-4 py-12 text-center">
          <p className="text-muted-foreground">
            Créez d'abord votre boutique pour ajouter des produits.
          </p>
          <Link
            to="/ma-boutique"
            className="gradient-warm mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Configurer ma boutique
          </Link>
        </div>
      </div>
    );
  }

  const produitEdite =
    edition && edition !== "nouveau" ? data.produits.find((p) => p.id === edition) : null;

  return (
    <div>
      <DashboardNav />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Catégories</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.categories.map((c) => (
              <span
                key={c.id}
                className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm"
              >
                {c.nom}
                <button
                  type="button"
                  aria-label={`Supprimer ${c.nom}`}
                  onClick={() => void supprimerCategorie(c.id)}
                >
                  <X className="size-3.5 text-muted-foreground" />
                </button>
              </span>
            ))}
            {data.categories.length === 0 && (
              <p className="text-sm text-muted-foreground">Aucune catégorie pour l'instant.</p>
            )}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              value={nouvelleCategorie}
              onChange={(e) => setNouvelleCategorie(e.target.value)}
              placeholder="Ex : Chaussures"
              className="flex-1 rounded-xl border border-input bg-background px-4 py-2 text-sm outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={() => void ajouterCategorie()}
              className="rounded-xl border border-border px-4 py-2 text-sm font-semibold"
            >
              Ajouter
            </button>
          </div>
        </section>

        <div className="mt-8 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Produits ({data.produits.length})</h1>
          <button
            type="button"
            onClick={() => setEdition("nouveau")}
            className="gradient-warm inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <Plus className="size-4" /> Nouveau produit
          </button>
        </div>

        {data.produits.length === 0 ? (
          <p className="mt-6 text-sm text-muted-foreground">
            Ajoutez votre premier produit pour le rendre visible dans votre boutique.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.produits.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                <ImageBoutique
                  chemin={p.image_url}
                  alt={p.titre}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold">{p.titre}</h3>
                  <p className="text-sm text-primary">{formaterPrix(Number(p.prix))}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.variantes?.length ?? 0} variante(s) ·{" "}
                    {p.disponible ? "Disponible" : "Masqué"}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEdition(p.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium"
                    >
                      <Pencil className="size-3.5" /> Modifier
                    </button>
                    <button
                      type="button"
                      onClick={() => void supprimerProduit(p.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-destructive"
                    >
                      <Trash2 className="size-3.5" /> Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {edition && (
        <FormulaireProduit
          boutiqueId={data.boutique.id}
          categories={data.categories}
          produit={produitEdite ?? null}
          onFerme={() => setEdition(null)}
          onEnregistre={async () => {
            setEdition(null);
            await queryClient.invalidateQueries();
          }}
        />
      )}
    </div>
  );
}

function FormulaireProduit({
  boutiqueId,
  categories,
  produit,
  onFerme,
  onEnregistre,
}: {
  boutiqueId: string;
  categories: { id: string; nom: string }[];
  produit: {
    id: string;
    titre: string;
    description: string | null;
    prix: number;
    image_url: string | null;
    reference: string | null;
    categorie_id: string | null;
    disponible: boolean;
    variantes?: { id: string; type: string; valeur: string; stock: number }[];
  } | null;
  onFerme: () => void;
  onEnregistre: () => void | Promise<void>;
}) {
  const [titre, setTitre] = useState(produit?.titre ?? "");
  const [description, setDescription] = useState(produit?.description ?? "");
  const [prix, setPrix] = useState(String(produit?.prix ?? ""));
  const [reference, setReference] = useState(produit?.reference ?? "");
  const [categorieId, setCategorieId] = useState(produit?.categorie_id ?? "");
  const [disponible, setDisponible] = useState(produit?.disponible ?? true);
  const [image, setImage] = useState<string | null>(produit?.image_url ?? null);
  const [variantes, setVariantes] = useState<Variante[]>(produit?.variantes ?? []);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault();
    setEnCours(true);
    setErreur(null);
    try {
      const valeurs = {
        titre,
        description: description || null,
        prix: Number(prix) || 0,
        reference: reference || null,
        categorie_id: categorieId || null,
        disponible,
        image_url: image,
      };

      let produitId = produit?.id;
      if (produit) {
        const { error } = await supabase.from("produits").update(valeurs).eq("id", produit.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("produits")
          .insert({ ...valeurs, boutique_id: boutiqueId })
          .select("id")
          .single();
        if (error) throw error;
        produitId = data.id;
      }

      await supabase.from("variantes").delete().eq("produit_id", produitId!);
      const aInserer = variantes.filter((v) => v.valeur.trim());
      if (aInserer.length > 0) {
        const { error } = await supabase.from("variantes").insert(
          aInserer.map((v) => ({
            produit_id: produitId!,
            type: v.type,
            valeur: v.valeur,
            stock: v.stock,
          })),
        );
        if (error) throw error;
      }

      await onEnregistre();
    } catch {
      setErreur("Enregistrement impossible. Réessayez.");
    } finally {
      setEnCours(false);
    }
  }

  async function changerImage(file: File) {
    try {
      const { data } = await supabase.auth.getUser();
      setImage(await televerserImage(file, data.user!.id));
    } catch {
      setErreur("Envoi de l'image impossible.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/50 p-4">
      <form
        onSubmit={enregistrer}
        className="my-8 w-full max-w-lg rounded-3xl border border-border bg-card p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {produit ? "Modifier le produit" : "Nouveau produit"}
          </h2>
          <button type="button" onClick={onFerme} aria-label="Fermer">
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-4">
            <ImageBoutique
              chemin={image}
              alt="Photo du produit"
              className="size-20 rounded-xl object-cover"
            />
            <label className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-medium">
              Choisir une photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void changerImage(f);
                }}
              />
            </label>
          </div>

          <input
            value={titre}
            required
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Titre du produit"
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
          <textarea
            value={description}
            rows={3}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={prix}
              required
              type="number"
              min="0"
              onChange={(e) => setPrix(e.target.value)}
              placeholder="Prix en FCFA"
              className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Référence (facultatif)"
              className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>
          <select
            value={categorieId}
            onChange={(e) => setCategorieId(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="">Sans catégorie</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>

          <div>
            <p className="text-sm font-medium">Variantes</p>
            <div className="mt-2 space-y-2">
              {variantes.map((v, i) => (
                <div key={i} className="flex gap-2">
                  <select
                    value={v.type}
                    onChange={(e) =>
                      setVariantes((list) =>
                        list.map((x, j) => (j === i ? { ...x, type: e.target.value } : x)),
                      )
                    }
                    className="w-28 rounded-xl border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Taille">Taille</option>
                    <option value="Couleur">Couleur</option>
                  </select>
                  <input
                    value={v.valeur}
                    placeholder="Ex : M"
                    onChange={(e) =>
                      setVariantes((list) =>
                        list.map((x, j) => (j === i ? { ...x, valeur: e.target.value } : x)),
                      )
                    }
                    className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm"
                  />
                  <input
                    value={v.stock}
                    type="number"
                    min="0"
                    onChange={(e) =>
                      setVariantes((list) =>
                        list.map((x, j) =>
                          j === i ? { ...x, stock: Number(e.target.value) } : x,
                        ),
                      )
                    }
                    className="w-20 rounded-xl border border-input bg-background px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    aria-label="Retirer la variante"
                    onClick={() => setVariantes((list) => list.filter((_, j) => j !== i))}
                  >
                    <X className="size-4 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setVariantes((l) => [...l, { type: "Taille", valeur: "", stock: 0 }])
              }
              className="mt-2 text-sm font-semibold text-primary"
            >
              + Ajouter une variante
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
              className="size-4 accent-[var(--primary)]"
            />
            Produit visible dans la boutique
          </label>

          {erreur && <p className="text-sm text-destructive">{erreur}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={enCours}
              className="gradient-warm flex-1 rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {enCours ? "Enregistrement…" : "Enregistrer"}
            </button>
            <button
              type="button"
              onClick={onFerme}
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold"
            >
              Annuler
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
