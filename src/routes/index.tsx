import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Store, Smartphone, Wallet, Search, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-boutique.jpg";
import { boutiques } from "@/data/boutiques";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sunu-Boutique — Votre boutique en ligne avec commande WhatsApp" },
      {
        name: "description",
        content:
          "Créez votre boutique en ligne en moins de 2 minutes et recevez vos commandes directement sur WhatsApp. Paiement Wave et Orange Money.",
      },
      { property: "og:title", content: "Sunu-Boutique — Vendez via WhatsApp" },
      {
        property: "og:description",
        content:
          "La plateforme des commerçants sénégalais : catalogue en ligne et commande WhatsApp en un clic.",
      },
    ],
  }),
  component: Accueil,
});

const etapes = [
  {
    icon: Store,
    titre: "Créez votre boutique",
    texte: "Nom, logo, description et numéro WhatsApp. Deux minutes suffisent.",
  },
  {
    icon: Smartphone,
    titre: "Ajoutez vos produits",
    texte: "Photos, prix, catégories, tailles et couleurs depuis votre téléphone.",
  },
  {
    icon: MessageCircle,
    titre: "Recevez les commandes",
    texte: "Le client clique, WhatsApp s'ouvre avec le message déjà rempli.",
  },
];

const atouts = [
  { icon: Wallet, titre: "Paiement Wave & Orange Money", texte: "Abonnement réglé en Mobile Money, sans carte bancaire." },
  { icon: BarChart3, titre: "Statistiques de clics", texte: "Voyez quels produits déclenchent le plus de commandes." },
  { icon: Search, titre: "Annuaire public", texte: "Votre boutique est visible dans le répertoire Sunu-Boutique." },
];

function Accueil() {
  return (
    <div>
      <section className="pattern-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card px-3 py-1 text-xs font-semibold text-primary">
              Fait au Sénégal, pensé pour le mobile
            </span>
            <h1 className="mt-5 text-4xl leading-[1.05] font-semibold md:text-6xl">
              Votre boutique en ligne, vos commandes sur WhatsApp
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted-foreground md:text-lg">
              Sunu-Boutique donne à chaque commerçant une vraie vitrine web avec un bouton
              « Commander via WhatsApp » sur chaque produit. Pas de panier compliqué, pas de
              carte bancaire.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/inscription"
                className="gradient-warm rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm"
              >
                Créer ma boutique
              </Link>
              <Link
                to="/boutiques"
                className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground"
              >
                Voir les boutiques
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImage}
              width={1280}
              height={1008}
              alt="Commerçante sénégalaise gérant sa boutique depuis son téléphone"
              className="w-full rounded-3xl object-cover shadow-warm"
            />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-warm sm:left-8">
              <span className="flex size-9 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground">
                <MessageCircle className="size-5" />
              </span>
              <div className="text-xs">
                <p className="font-semibold">Bonjour, je veux commander</p>
                <p className="text-muted-foreground">Sac wax — Taille M — 15 000 FCFA</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold md:text-4xl">Comment ça marche</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {etapes.map((e, i) => (
            <div key={e.titre} className="rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <e.icon className="size-5" />
              </span>
              <p className="mt-4 text-xs font-semibold tracking-widest text-primary">
                ÉTAPE {i + 1}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{e.titre}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-semibold md:text-4xl">Pourquoi Sunu-Boutique</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {atouts.map((a) => (
              <div key={a.titre} className="rounded-2xl bg-muted p-6">
                <a.icon className="size-6 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{a.titre}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-semibold md:text-4xl">Boutiques récentes</h2>
          <Link to="/boutiques" className="text-sm font-semibold text-primary">
            Tout l'annuaire →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boutiques.slice(0, 3).map((b) => (
            <div key={b.slug} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="gradient-warm flex size-11 items-center justify-center rounded-xl font-display text-primary-foreground">
                  {b.initiales}
                </span>
                <div>
                  <h3 className="text-base font-semibold">{b.nom}</h3>
                  <p className="text-xs text-muted-foreground">
                    {b.categorie} · {b.ville}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{b.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pattern-sand">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Prêt à digitaliser votre commerce ?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Formule d'essai gratuite, puis à partir de 2 500 FCFA par mois.
          </p>
          <Link
            to="/inscription"
            className="gradient-warm mt-7 inline-block rounded-full px-7 py-3 text-sm font-semibold text-primary-foreground shadow-warm"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>
    </div>
  );
}
