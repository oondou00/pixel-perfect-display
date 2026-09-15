import { supabase } from "@/integrations/supabase/client";

export const BUCKET = "boutique-images";

export function genererSlug(valeur: string) {
  return valeur
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

export function formaterPrix(prix: number) {
  return `${new Intl.NumberFormat("fr-FR").format(prix)} FCFA`;
}

export async function televerserImage(file: File, userId: string) {
  const ext = file.name.split(".").pop() ?? "jpg";
  const chemin = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(chemin, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  return chemin;
}

export async function urlImage(chemin: string | null) {
  if (!chemin) return null;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(chemin, 60 * 60 * 24);
  return data?.signedUrl ?? null;
}

export function lienWhatsApp(numero: string, message: string) {
  const tel = numero.replace(/[^0-9]/g, "");
  return `https://wa.me/${tel}?text=${encodeURIComponent(message)}`;
}
