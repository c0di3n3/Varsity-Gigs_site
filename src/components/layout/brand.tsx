import Link from "next/link";
import Image from "next/image";

export function Brand({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link href="/" aria-label="Varsity Gigs home" className="brand">
      <Image src="/assets/logo-full.webp" alt="" width={40} height={40} />
      <span className="flex items-center">
        Varsity<span className="text-amber">Gigs</span>
      </span>
    </Link>
  );
}
