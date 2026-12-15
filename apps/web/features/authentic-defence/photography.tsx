import Image from "next/image";
import type { SyntheticEvent } from "react";
import type { Photo } from "./photo-manifest";

interface PhotoProps {
  photo: Photo;
  sizes: string;
  decorative?: boolean;
  eager?: boolean;
  onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void;
}

export function DefencePhoto({
  photo,
  sizes,
  decorative,
  eager,
  onLoad,
}: PhotoProps) {
  const [small] = photo.variants;
  const srcSet = photo.variants
    .map((variant) => `${variant.path} ${variant.width}w`)
    .join(", ");
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <Image
        unoptimized
        src={small.path}
        width={small.width}
        height={small.height}
        alt={decorative ? "" : photo.subject}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        onLoad={onLoad}
      />
    </picture>
  );
}

export function PhotoCredit({ photo }: { photo: Photo }) {
  return (
    <>
      <a href={photo.source}>{photo.author}</a>
      {" · "}
      <a href={photo.licence.url}>{photo.licence.name}</a>
    </>
  );
}
