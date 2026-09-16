import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/tarifs", label: "Tarifs" },
  { to: "/boutiques", label: "Boutiques" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function deconnexion() {
    setOpen(false);
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="gradient-warm flex size-9 items-center justify-center rounded-xl font-display text-lg text-primary-foreground">
            S
          </span>
          <span className="font-display text-lg font-semibold">Sunu-Boutique</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <button
                type="button"
                onClick={() => void deconnexion()}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                Déconnexion
              </button>
              <Link
                to="/tableau-de-bord"
                className="gradient-warm inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-warm"
              >
                <LayoutDashboard className="size-4" /> Mon espace
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                Connexion
              </Link>
              <Link
                to="/auth"
                className="gradient-warm rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-warm"
              >
                Créer ma boutique
              </Link>
            </>
          )}
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-border p-2 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border bg-card px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                to="/tableau-de-bord"
                onClick={() => setOpen(false)}
                className="gradient-warm mt-1 rounded-lg px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
              >
                Mon espace
              </Link>
              <button
                type="button"
                onClick={() => void deconnexion()}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
              >
                Connexion
              </Link>
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="gradient-warm mt-1 rounded-lg px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
              >
                Créer ma boutique
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
