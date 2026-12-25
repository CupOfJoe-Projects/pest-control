import Image from "next/image";
import type { PestPhoto } from "@/content/pest-details";

/** A pest photo with its caption. Photos are AI generated, so captions stay generic. */
export function PestFigure({ photo, sizes, preload, className }: { photo: PestPhoto; sizes: string; preload?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-lg"
      />
      <figcaption className="mt-3 text-sm text-muted-ink">{photo.caption}</figcaption>
    </figure>
  );
}
