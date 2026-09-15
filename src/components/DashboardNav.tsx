import { Link } from "@tanstack/react-router";

const onglets = [
  { to: "/tableau-de-bord", label: "Vue d'ensemble" },
  { to: "/ma-boutique", label: "Ma boutique" },
  { to: "/mes-produits", label: "Produits" },
] as const;

export function DashboardNav() {
  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4">
        {onglets.map((o) => (
          <Link
            key={o.to}
            to={o.to}
            activeProps={{ className: "border-primary text-primary" }}
            inactiveProps={{ className: "border-transparent text-muted-foreground" }}
            className="border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap"
          >
            {o.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
