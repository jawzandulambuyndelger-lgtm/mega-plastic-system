import Image from "next/image";

export function BrandLogo({ light = false, priority = false }: { light?: boolean; priority?: boolean }) {
  return <Image src={`/images/brand/logo-${light ? "light" : "transparent"}.png`} width={495} height={282} alt="MEGAPLASTIC SYSTEMS" priority={priority} unoptimized />;
}
