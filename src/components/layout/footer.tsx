import Link from "next/link";
import Image from "next/image";
import { SIGNUP_URL } from "@/data/navigation";
import instagramLogo from "@/../public/assets/instagram.png";
import tiktokLogo from "@/../public/assets/tiktok.png";
import whatsappLogo from "@/../public/assets/whatsapp.png";

const socialLinks = [
  {
    id: 0,
    platform: "Instagram",
    link: "https://www.instagram.com/varsitygigs/",
    logo: instagramLogo,
  },
  {
    id: 1,
    platform: "TikTok",
    link: "https://www.tiktok.com/@varsity.gigs",
    logo: tiktokLogo,
  },
  {
    id: 2,
    platform: "WhatsApp",
    link: "https://wa.me/message/O42U2NK7OLNKC1",
    logo: whatsappLogo,
  },
];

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
            <div className="mt-[20px] flex justify-center md:justify-start gap-[12px]">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                >
                  <Image
                    src={link.logo}
                    alt={link.platform}
                    width={20}
                    height={20}
                  />
                </a>
              ))}
            </div>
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
