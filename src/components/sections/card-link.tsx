import Link from "next/link";
import * as React from "react";

interface CardLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function CardLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
}: CardLinkProps) {
  return (
    <Link
      href={href}
      className={["card card-link", className].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
