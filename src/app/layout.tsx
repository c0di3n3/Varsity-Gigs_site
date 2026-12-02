import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/ui/skip-link";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Varsity Gigs | Get vetted. Get booked. Get rated.",
  description:
    "Varsity Gigs is a South African student work platform: get vetted, get booked, get rated. We are an early-stage pilot, now building our first vetted standby pool.",
  metadataBase: new URL("https://varsitygigs.co.za"),
  openGraph: {
    title: "Varsity Gigs",
    description:
      "Get vetted. Get booked. Get rated. An early-stage pilot for student work in South Africa.",
    images: ["/assets/logo-full.webp"],
  },
  icons: {
    icon: "/assets/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA" className={inter.className}>
      <head></head>
      <body className="antialiased min-h-screen flex flex-col">
        <SkipLink />
        <Navbar />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <Footer />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.getElementById('year')?.textContent?.replace?.(new Date().getFullYear()) || (document.getElementById('year').textContent = new Date().getFullYear());`,
          }}
        />
      </body>
    </html>
  );
}