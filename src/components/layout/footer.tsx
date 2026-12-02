import Link from "next/link";
import Image from "next/image";
import { SIGNUP_URL } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="site-footer has-rule bg-teal-dark text-white/82 py-[32px] text-[0.9375rem] border-t border-white/12">
      <div className="wrap">
        <div className="footer-grid grid gap-[28px] md:grid-cols-[1.6fr_1fr]">
          <div>
            <Link href="/" aria-label="Varsity Gigs home" className="brand">
              <Image
                src="/assets/logo-full.webp"
                alt=""
                width={40}
                height={40}
              />
              <span className="flex items-center">
                Varsity<span className="text-amber">Gigs</span>
              </span>
            </Link>
            <p className="mt-[14px] max-w-[30em]">
              A student work platform in South Africa. We are an early-stage
              pilot, now building our first vetted standby pool.
            </p>
          </div>
          <ul className="footer-links list-none m-0 p-0 grid gap-[10px]">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/gigs">Browse gigs</Link>
            </li>
            <li>
              <Link href="/organisers">For organisers</Link>
            </li>
            <li>
              <Link href={SIGNUP_URL} target="_blank" rel="noopener">
                Sign up
              </Link>
            </li>
          </ul>
        </div>
        <p className="footer-bottom mt-[32px] pt-[20px] border-t border-white/12 text-[0.875rem] text-white/65">
          © <span id="year">2026</span> Varsity Gigs. Get vetted. Get booked.
          Get rated.
        </p>
      </div>
    </footer>
  );
}
