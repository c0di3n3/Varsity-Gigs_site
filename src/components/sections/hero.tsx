import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { Pill } from "@/components/ui/pill";
import { Actions } from "@/components/ui/actions";
import { Button } from "@/components/ui/button";

interface HeroProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  pillText?: React.ReactNode;
  ctaLabel?: React.ReactNode;
  ctaHref?: string;
  secondaryLabel?: React.ReactNode;
  secondaryHref?: string;
  consent?: React.ReactNode;
  showLogo?: boolean;
}

export function Hero({
  title,
  subtitle,
  pillText,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  consent,
  showLogo = false,
}: HeroProps) {
  return (
    <section className={["hero bg-gradient-to-b from-teal via-teal/95 to-teal-dark text-white", !showLogo ? "py-[48px] pb-[52px] md:py-[64px] md:pb-[68px]" : "py-[56px] pb-[64px] md:py-[84px] md:pb-[92px]"].join(" ")}>
      <div className="wrap hero-grid grid gap-[36px] items-center md:grid-cols-[1.15fr_0.85fr] md:gap-[56px]">
        <div>
          {pillText && <Pill>{pillText}</Pill>}
          <h1 className="text-white">{title}</h1>
          {subtitle && <p className="lead text-[1.125rem] text-white/88 max-w-[34em]">{subtitle}</p>}
          {ctaLabel || secondaryLabel ? (
            <Actions>
              {ctaLabel && ctaHref && (
                <Button asChild variant="primary">
                  <Link href={ctaHref} target="_blank" rel="noopener">
                    {ctaLabel}
                  </Link>
                </Button>
              )}
              {secondaryLabel && secondaryHref && (
                <Button asChild variant="ghost">
                  <Link href={secondaryHref}>{secondaryLabel}</Link>
                </Button>
              )}
            </Actions>
          ) : null}
          {consent && <p className="consent mt-[16px] text-[0.8125rem] text-white/72">{consent}</p>}
        </div>
        {showLogo && (
          <Image
            className="hero-logo w-[min(100%_380px)] mx-auto rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            src="/assets/logo-full.webp"
            alt="Varsity Gigs logo: a graduation cap above the letter V, with the words Real opportunities. Student ready."
            width={1254}
            height={1254}
          />
        )}
      </div>
    </section>
  );
}
