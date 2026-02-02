import Image from "next/image";
import clsx from "clsx";

export default function LogoIcon({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/logos/primortial-groove-logo-light.svg"
      alt="Primordial Groove"
      width={size}
      height={size}
      className={clsx("h-auto", className)}
      priority
    />
  );
}
