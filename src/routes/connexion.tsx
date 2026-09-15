import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/connexion")({
  head: () => ({
    meta: [
      { title: "Connexion vendeur — Sunu-Boutique" },
      {
        name: "description",
        content: "Accédez à votre tableau de bord vendeur Sunu-Boutique.",
      },
      { property: "og:title", content: "Connexion vendeur — Sunu-Boutique" },
      {
        property: "og:description",
        content: "Espace de connexion sécurisé des commerçants Sunu-Boutique.",
      },
    ],
  }),
  component: Connexion,
});

function Connexion() {
  return (
    <div className="pattern-sand">
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-warm">
          <h1 className="text-3xl font-semibold">Connexion</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Retrouvez votre tableau de bord vendeur.
          </p>
          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="awa@exemple.sn"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="mdp" className="text-sm font-medium">
                Mot de passe
              </label>
              <input
                id="mdp"
                type="password"
                required
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="gradient-warm w-full rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Se connecter
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            Pas encore de boutique ?{" "}
            <Link to="/inscription" className="font-semibold text-primary">
              Créer un compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
