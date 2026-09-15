import { useEffect, useState } from "react";
import { ImageIcon } from "lucide-react";
import { urlImage } from "@/lib/boutique";

export function ImageBoutique({
  chemin,
  alt,
  className,
}: {
  chemin: string | null;
  alt: string;
  className?: string;
}) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let vivant = true;
    urlImage(chemin).then((u) => {
      if (vivant) setUrl(u);
    });
    return () => {
      vivant = false;
    };
  }, [chemin]);

  if (!url) {
    return (
      <div
        className={`flex items-center justify-center bg-muted text-muted-foreground ${className ?? ""}`}
      >
        <ImageIcon className="size-6" />
      </div>
    );
  }

  return <img src={url} alt={alt} loading="lazy" className={className} />;
}
