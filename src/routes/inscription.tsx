import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/inscription")({
  head: () => ({
    meta: [
      { title: "Créer ma boutique — Sunu-Boutique" },
      {
        name: "description",
        content:
          "Inscrivez-vous en quelques secondes et lancez votre boutique en ligne avec commande WhatsApp.",
      },
      { property: "og:title", content: "Créer ma boutique — Sunu-Boutique" },
      {
        property: "og:description",
        content: "Formulaire d'inscription commerçant sur Sunu-Boutique.",
      },
    ],
  }),
  component: Inscription,
});

function Inscription() {
  const [envoye, setEnvoye] = useState(false);

  return (
    <div className="pattern-sand">
      <div className="mx-auto max-w-lg px-4 py-14">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-warm">
          <h1 className="text-3xl font-semibold">Créer ma boutique</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Moins de 2 minutes. Vous pourrez tout modifier ensuite.
          </p>

          {envoye ? (
            <div className="mt-6 rounded-2xl bg-muted p-5 text-sm">
              <p className="font-semibold">Merci ! Votre demande est enregistrée.</p>
              <p className="mt-2 text-muted-foreground">
                La création de compte sera active dès la mise en service de l'espace vendeur.
              </p>
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setEnvoye(true);
              }}
            >
              <Champ label="Nom de la boutique" name="boutique" placeholder="Dakar Fashion" />
              <Champ label="Votre nom complet" name="nom" placeholder="Awa Diop" />
              <Champ
                label="Numéro WhatsApp"
                name="whatsapp"
                type="tel"
                placeholder="+221 77 000 00 00"
              />
              <Champ label="Email" name="email" type="email" placeholder="awa@exemple.sn" />
              <Champ label="Mot de passe" name="motdepasse" type="password" placeholder="••••••••" />
              <button
                type="submit"
                className="gradient-warm w-full rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                Créer ma boutique
              </button>
            </form>
          )}

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Déjà inscrit ?{" "}
            <Link to="/connexion" className="font-semibold text-primary">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Champ({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}
