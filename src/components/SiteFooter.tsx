import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Sunu-Boutique — Dakar, Sénégal</p>
        <div className="flex gap-5">
          <Link to="/tarifs" className="hover:text-primary">
            Tarifs
          </Link>
          <Link to="/boutiques" className="hover:text-primary">
            Annuaire
          </Link>
          <Link to="/inscription" className="hover:text-primary">
            Inscription
          </Link>
        </div>
      </div>
    </footer>
  );
}
