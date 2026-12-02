import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Actions } from "@/components/ui/actions";

interface CTAProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  ctaLabel: React.ReactNode;
  ctaHref: string;
  consent?: React.ReactNode;
  secondaryLabel?: React.ReactNode;
  secondaryHref?: string;
}

export function CTA({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  consent,
  secondaryLabel,
  secondaryHref,
}: CTAProps) {
  return (
    <section className="flex justify-center section section-dark cta">
      <div className="wrap">
        <div className="flex-col justify-center section-head">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <Actions className="flex justify-center">
          <Button asChild variant="primary">
            <Link
              className="text-teal-dark opacity-100"
              style={{ color: "var(--teal-dark)" }}
              href={ctaHref}
              target="_blank"
              rel="noopener"
            >
              {ctaLabel}
            </Link>
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button asChild variant="ghost">
              <Link
                href={secondaryHref}
                style={{ color: "var(--white)" }}
              >
                {secondaryLabel}
              </Link>
            </Button>
          )}
        </Actions>
        {consent && <p className="consent">{consent}</p>}
      </div>
    </section>
  );
}
