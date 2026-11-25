import Image from "next/image";
import { Art, type ArtKind } from "./Art";
import { photos } from "../content/photos";

/**
 * A slot for real project photography.
 *
 * - If `photos[kind]` has a path (a file placed in /public/images), it renders
 *   an optimised, cropped photograph.
 * - Otherwise it renders the matching line illustration, so no slot is ever
 *   empty or shows an unrelated stock image.
 */
export function Photo({
  kind,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority = false,
}: {
  kind: ArtKind;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = photos[kind];
  return (
    <div className={`relative overflow-hidden bg-deep ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <>
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
          <Art kind={kind} className="absolute inset-0 h-full w-full p-[8%] text-cyan" />
        </>
      )}
    </div>
  );
}
