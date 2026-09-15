import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Connexion vendeur — Sunu-Boutique" },
      {
        name: "description",
        content:
          "Connectez-vous ou créez votre compte commerçant pour gérer votre boutique Sunu-Boutique.",
      },
      { property: "og:title", content: "Connexion vendeur — Sunu-Boutique" },
      {
        property: "og:description",
        content: "Espace commerçant sécurisé de Sunu-Boutique.",
      },
    ],
  }),
  component: PageAuth,
});

function PageAuth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"connexion" | "inscription">("connexion");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/tableau-de-bord", replace: true });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && event === "SIGNED_IN") navigate({ to: "/tableau-de-bord", replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);
    setInfo(null);
    setEnCours(true);
    try {
      if (mode === "inscription") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: motDePasse,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        if (!data.session) {
          setInfo("Compte créé. Vérifiez votre boîte mail pour confirmer votre adresse.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password: motDePasse,
        });
        if (error) throw error;
      }
    } catch (err) {
      setErreur(traduireErreur(err));
    } finally {
      setEnCours(false);
    }
  }

  async function connexionGoogle() {
    setErreur(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setErreur("La connexion Google a échoué. Réessayez.");
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/tableau-de-bord", replace: true });
  }

  return (
    <div className="pattern-sand">
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-warm">
          <h1 className="text-3xl font-semibold">
            {mode === "connexion" ? "Connexion" : "Créer mon compte"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "connexion"
              ? "Accédez à votre tableau de bord vendeur."
              : "Lancez votre boutique en ligne en quelques minutes."}
          </p>

          <button
            type="button"
            onClick={connexionGoogle}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold"
          >
            Continuer avec Google
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            ou
            <span className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={soumettre}>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                minLength={6}
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>

            {erreur && <p className="text-sm text-destructive">{erreur}</p>}
            {info && <p className="text-sm text-muted-foreground">{info}</p>}

            <button
              type="submit"
              disabled={enCours}
              className="gradient-warm w-full rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {enCours
                ? "Patientez…"
                : mode === "connexion"
                  ? "Se connecter"
                  : "Créer mon compte"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {mode === "connexion" ? "Pas encore de boutique ? " : "Déjà inscrit ? "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "connexion" ? "inscription" : "connexion");
                setErreur(null);
                setInfo(null);
              }}
              className="font-semibold text-primary"
            >
              {mode === "connexion" ? "Créer un compte" : "Se connecter"}
            </button>
          </p>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            <Link to="/tarifs" className="hover:text-primary">
              Voir les formules d'abonnement
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function traduireErreur(err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  if (message.includes("Invalid login credentials")) return "Email ou mot de passe incorrect.";
  if (message.includes("already registered")) return "Cette adresse est déjà utilisée.";
  if (message.includes("Password should be"))
    return "Le mot de passe doit contenir au moins 6 caractères.";
  return "Une erreur est survenue. Réessayez.";
}
