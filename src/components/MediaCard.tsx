import Image, { type StaticImageData } from "next/image";
import { Card } from "@/components/Card";

// Rendered at up to the width of the role cards they swap with
export const MEDIA_SIZES = "(min-width: 768px) 464px, 100vw";

/** A certificate, edge to edge in a card of its own shape */
export const CertificateCard = ({
  image,
  alt,
}: {
  image: StaticImageData;
  alt: string;
}) => (
  <Card className="size-full">
    <Image src={image} alt={alt} fill sizes={MEDIA_SIZES} className="object-cover" />
  </Card>
);
