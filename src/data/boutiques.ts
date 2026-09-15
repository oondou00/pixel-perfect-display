export type Boutique = {
  slug: string;
  nom: string;
  ville: string;
  categorie: string;
  bio: string;
  produits: number;
  initiales: string;
};

export const categories = [
  "Mode",
  "Cosmétiques",
  "Électronique",
  "Accessoires",
  "Alimentation",
] as const;

export const boutiques: Boutique[] = [
  {
    slug: "dakar-fashion",
    nom: "Dakar Fashion",
    ville: "Dakar",
    categorie: "Mode",
    bio: "Prêt-à-porter wax, sur-mesure et tenues de cérémonie.",
    produits: 48,
    initiales: "DF",
  },
  {
    slug: "belle-peau",
    nom: "Belle Peau Naturel",
    ville: "Thiès",
    categorie: "Cosmétiques",
    bio: "Beurre de karité, huiles et savons 100% naturels.",
    produits: 32,
    initiales: "BP",
  },
  {
    slug: "teranga-tech",
    nom: "Teranga Tech",
    ville: "Dakar",
    categorie: "Électronique",
    bio: "Smartphones, accessoires et réparations express.",
    produits: 76,
    initiales: "TT",
  },
  {
    slug: "sacs-de-ngor",
    nom: "Sacs de Ngor",
    ville: "Ngor",
    categorie: "Accessoires",
    bio: "Sacs en cuir et pagne tissé faits main.",
    produits: 21,
    initiales: "SN",
  },
  {
    slug: "saveurs-du-sine",
    nom: "Saveurs du Sine",
    ville: "Kaolack",
    categorie: "Alimentation",
    bio: "Bissap, bouye, épices et produits du terroir.",
    produits: 18,
    initiales: "SS",
  },
  {
    slug: "kaay-sneakers",
    nom: "Kaay Sneakers",
    ville: "Saint-Louis",
    categorie: "Mode",
    bio: "Baskets neuves et éditions limitées.",
    produits: 55,
    initiales: "KS",
  },
];
