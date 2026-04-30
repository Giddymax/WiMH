import Image from "next/image";

/* eslint-disable @next/next/no-img-element */

type MediaImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
};

export function isOptimizableImage(src: string) {
  return src.startsWith("/") || src.includes(".supabase.co/storage/");
}

export function MediaImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
}: MediaImageProps) {
  if (!src) {
    return null;
  }

  if (!isOptimizableImage(src)) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={760}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      priority={priority}
    />
  );
}
