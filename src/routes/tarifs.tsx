import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs & formules — Sunu-Boutique" },
      {
        name: "description",
        content:
          "Formules d'abonnement Sunu-Boutique payables par Wave ou Orange Money : Découverte, Pro et Business.",
      },
      { property: "og:title", content: "Tarifs & formules — Sunu-Boutique" },
      {
        property: "og:description",
        content: "Des abonnements simples en FCFA, réglés en Mobile Money.",
      },
    ],
  }),
  component: Tarifs,
});

const formules = [
  {
    nom: "Découverte",
    prix: "Gratuit",
    detail: "30 jours",
    points: ["Jusqu'à 10 produits", "Bouton WhatsApp", "Boutique avec lien unique"],
    vedette: false,
  },
  {
    nom: "Pro",
    prix: "5 000 FCFA",
    detail: "par mois",
    points: [
      "Produits illimités",
      "Catégories et variantes",
      "Statistiques de clics WhatsApp",
      "Présence dans l'annuaire",
    ],
    vedette: true,
  },
  {
    nom: "Business",
    prix: "12 000 FCFA",
    detail: "par mois",
    points: [
      "Tout le Pro",
      "Mise en avant dans l'annuaire",
      "Plusieurs gestionnaires",
      "Support prioritaire WhatsApp",
    ],
    vedette: false,
  },
];

function Tarifs() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold md:text-5xl">Des tarifs clairs, en FCFA</h1>
        <p className="mt-4 text-muted-foreground">
          Payez votre abonnement avec Wave ou Orange Money. Sans engagement, résiliable à
          tout moment.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {formules.map((f) => (
          <div
            key={f.nom}
            className={
              f.vedette
                ? "rounded-2xl border-2 border-primary bg-card p-6 shadow-warm"
                : "rounded-2xl border border-border bg-card p-6"
            }
          >
            {f.vedette && (
              <span className="gradient-warm inline-block rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground">
                Le plus choisi
              </span>
            )}
            <h2 className="mt-3 text-2xl font-semibold">{f.nom}</h2>
            <p className="mt-2 text-3xl font-semibold text-primary">{f.prix}</p>
            <p className="text-sm text-muted-foreground">{f.detail}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {f.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-whatsapp" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/inscription"
              className={
                f.vedette
                  ? "gradient-warm mt-6 block rounded-full px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                  : "mt-6 block rounded-full border border-border px-5 py-2.5 text-center text-sm font-semibold"
              }
            >
              Choisir {f.nom}
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-muted p-6">
        <h2 className="text-xl font-semibold">Modalités de paiement</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          L'abonnement se règle mensuellement par Wave ou Orange Money au numéro indiqué lors
          de la validation. Un reçu est enregistré dans votre espace vendeur.
        </p>
      </div>
    </div>
  );
}
