import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { boutiques, categories } from "@/data/boutiques";

export const Route = createFileRoute("/boutiques")({
  head: () => ({
    meta: [
      { title: "Annuaire des boutiques — Sunu-Boutique" },
      {
        name: "description",
        content:
          "Parcourez les boutiques partenaires Sunu-Boutique : mode, cosmétiques, électronique et plus, partout au Sénégal.",
      },
      { property: "og:title", content: "Annuaire des boutiques — Sunu-Boutique" },
      {
        property: "og:description",
        content: "Trouvez un commerçant près de chez vous et commandez par WhatsApp.",
      },
    ],
  }),
  component: Annuaire,
});

function Annuaire() {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<string>("Toutes");

  const resultats = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return boutiques.filter((b) => {
      const okCat = categorie === "Toutes" || b.categorie === categorie;
      const okQ =
        !q ||
        b.nom.toLowerCase().includes(q) ||
        b.ville.toLowerCase().includes(q) ||
        b.bio.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [recherche, categorie]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-semibold md:text-5xl">Annuaire des boutiques</h1>
      <p className="mt-3 text-muted-foreground">
        {boutiques.length} boutiques partenaires enregistrées sur la plateforme.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher une boutique, une ville…"
            className="w-full rounded-full border border-input bg-card py-3 pr-4 pl-10 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["Toutes", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategorie(c)}
              className={
                categorie === c
                  ? "gradient-warm rounded-full px-4 py-1.5 text-sm font-semibold text-primary-foreground"
                  : "rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground"
              }
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {resultats.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">
          Aucune boutique ne correspond à votre recherche.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resultats.map((b) => (
            <article key={b.slug} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="gradient-warm flex size-12 items-center justify-center rounded-xl font-display text-primary-foreground">
                  {b.initiales}
                </span>
                <div>
                  <h2 className="text-base font-semibold">{b.nom}</h2>
                  <p className="text-xs text-muted-foreground">
                    {b.categorie} · {b.ville}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{b.bio}</p>
              <p className="mt-4 text-xs font-medium text-primary">{b.produits} produits</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
