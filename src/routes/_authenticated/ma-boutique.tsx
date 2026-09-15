import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { DashboardNav } from "@/components/DashboardNav";
import { ImageBoutique } from "@/components/ImageBoutique";
import { genererSlug, televerserImage } from "@/lib/boutique";

export const Route = createFileRoute("/_authenticated/ma-boutique")({
  head: () => ({
    meta: [
      { title: "Ma boutique — Sunu-Boutique" },
      { name: "description", content: "Personnalisez le nom, le logo et le WhatsApp de votre boutique." },
      { property: "og:title", content: "Ma boutique — Sunu-Boutique" },
      { property: "og:description", content: "Réglages de la boutique du commerçant." },
    ],
  }),
  component: MaBoutique,
  errorComponent: () => (
    <p className="p-8 text-center text-muted-foreground">Impossible de charger votre boutique.</p>
  ),
});

const villes = ["Dakar", "Thiès", "Saint-Louis", "Kaolack", "Ziguinchor", "Touba", "Autre"];
const categories = ["Mode", "Cosmétiques", "Électronique", "Accessoires", "Alimentation", "Autre"];

function MaBoutique() {
  const queryClient = useQueryClient();
  const { data: boutique, isLoading } = useQuery({
    queryKey: ["ma-boutique"],
    queryFn: async () => {
      const { data, error } = await supabase.from("boutiques").select("*").maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState({
    nom: "",
    slug: "",
    bio: "",
    whatsapp: "",
    ville: "Dakar",
    categorie: "Mode",
    actif: true,
  });
  const [logo, setLogo] = useState<string | null>(null);
  const [enCours, setEnCours] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    if (boutique) {
      setForm({
        nom: boutique.nom,
        slug: boutique.slug,
        bio: boutique.bio ?? "",
        whatsapp: boutique.whatsapp,
        ville: boutique.ville ?? "Dakar",
        categorie: boutique.categorie ?? "Mode",
        actif: boutique.actif,
      });
      setLogo(boutique.logo_url);
    }
  }, [boutique]);

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault();
    setEnCours(true);
    setMessage(null);
    setErreur(null);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData.user!.id;
      const valeurs = {
        nom: form.nom,
        slug: form.slug || genererSlug(form.nom),
        bio: form.bio || null,
        whatsapp: form.whatsapp,
        ville: form.ville,
        categorie: form.categorie,
        actif: form.actif,
        logo_url: logo,
      };

      if (boutique) {
        const { error } = await supabase
          .from("boutiques")
          .update(valeurs)
          .eq("id", boutique.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("boutiques")
          .insert({ ...valeurs, user_id: userId });
        if (error) throw error;
      }
      await queryClient.invalidateQueries();
      setMessage("Boutique enregistrée.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      setErreur(
        msg.includes("duplicate") || msg.includes("unique")
          ? "Cette adresse de boutique est déjà prise, choisissez-en une autre."
          : "Enregistrement impossible. Vérifiez les champs et réessayez.",
      );
    } finally {
      setEnCours(false);
    }
  }

  async function changerLogo(file: File) {
    setErreur(null);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const chemin = await televerserImage(file, userData.user!.id);
      setLogo(chemin);
    } catch {
      setErreur("Envoi de l'image impossible.");
    }
  }

  return (
    <div>
      <DashboardNav />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="text-3xl font-semibold">Ma boutique</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ces informations apparaissent sur votre page publique.
        </p>

        {isLoading ? (
          <p className="mt-6 text-muted-foreground">Chargement…</p>
        ) : (
          <form onSubmit={enregistrer} className="mt-6 space-y-5">
            <div className="flex items-center gap-4">
              <ImageBoutique
                chemin={logo}
                alt="Logo de la boutique"
                className="size-20 rounded-2xl object-cover"
              />
              <label className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-medium">
                Changer le logo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void changerLogo(f);
                  }}
                />
              </label>
            </div>

            <Texte
              label="Nom de la boutique"
              valeur={form.nom}
              onChange={(v) =>
                setForm((f) => ({
                  ...f,
                  nom: v,
                  slug: boutique ? f.slug : genererSlug(v),
                }))
              }
              requis
            />
            <Texte
              label="Adresse de la boutique"
              valeur={form.slug}
              onChange={(v) => setForm((f) => ({ ...f, slug: genererSlug(v) }))}
              aide={`Votre lien : /boutique/${form.slug || "mon-nom"}`}
              requis
            />
            <Texte
              label="Numéro WhatsApp"
              valeur={form.whatsapp}
              onChange={(v) => setForm((f) => ({ ...f, whatsapp: v }))}
              aide="Avec l'indicatif, ex : +221 77 000 00 00"
              requis
            />

            <div>
              <label htmlFor="bio" className="text-sm font-medium">
                Description
              </label>
              <textarea
                id="bio"
                rows={3}
                value={form.bio}
                onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                placeholder="Quelques mots sur votre boutique…"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Liste
                label="Ville"
                valeur={form.ville}
                options={villes}
                onChange={(v) => setForm((f) => ({ ...f, ville: v }))}
              />
              <Liste
                label="Catégorie"
                valeur={form.categorie}
                options={categories}
                onChange={(v) => setForm((f) => ({ ...f, categorie: v }))}
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.actif}
                onChange={(e) => setForm((f) => ({ ...f, actif: e.target.checked }))}
                className="size-4 accent-[var(--primary)]"
              />
              Boutique visible dans l'annuaire public
            </label>

            {erreur && <p className="text-sm text-destructive">{erreur}</p>}
            {message && <p className="text-sm text-whatsapp">{message}</p>}

            <button
              type="submit"
              disabled={enCours}
              className="gradient-warm rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {enCours ? "Enregistrement…" : "Enregistrer"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Texte({
  label,
  valeur,
  onChange,
  aide,
  requis,
}: {
  label: string;
  valeur: string;
  onChange: (v: string) => void;
  aide?: string;
  requis?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        value={valeur}
        required={requis}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
      />
      {aide && <p className="mt-1 text-xs text-muted-foreground">{aide}</p>}
    </div>
  );
}

function Liste({
  label,
  valeur,
  options,
  onChange,
}: {
  label: string;
  valeur: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
