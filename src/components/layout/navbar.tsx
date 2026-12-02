"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/layout/brand";
import { Button } from "@/components/ui/button";
import { SIGNUP_URL, NAVIGATION } from "@/data/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close mobile menu when the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close mobile menu when clicking outside the navbar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (isOpen && navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header" ref={navbarRef}>
      <div className="wrap header-inner">
        <Brand href="/" />
        <button
          className={`nav-toggle ${isOpen ? "is-open" : ""}`}
          type="button"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={toggleMenu}
        >
          <span className="nav-toggle-bars" aria-hidden="true"></span>
          Menu
        </button>
        <nav
          className={`site-nav ${isOpen ? "is-open" : ""}`}
          id="site-nav"
          aria-label="Main"
        >
          <ul>
            {NAVIGATION.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === pathname ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild variant="primary" size="small">
            <Link href={SIGNUP_URL} target="_blank" rel="noopener">
              Sign up
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}