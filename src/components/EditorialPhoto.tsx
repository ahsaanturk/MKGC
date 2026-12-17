import type { CSSProperties } from "react";
import type { EditorialPhoto as Photo } from "@/data/division-stories";

export default function EditorialPhoto({ photo, className }: { photo: Photo; className?: string }) {
  const position = `${(photo.tile % 3) * 50}% ${photo.tile >= 3 ? 100 : 0}%`;
  const style: CSSProperties = {
    backgroundImage: `url(/images/${photo.collection}-editorial.webp)`,
    backgroundPosition: position,
  };
  return <div className={`editorial-photo ${className ?? ""}`} aria-hidden="true"><div style={style} /></div>;
}
