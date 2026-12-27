"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // The mobile menu is open only for the page it was opened on, so it closes
  // by itself after a link is followed.
  const mobileOpen = menuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href;
  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? "border-neutral-800 bg-black/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site">
        <div className="flex h-20 items-center justify-between gap-10">
          {/* The signature keeps its own space: it never shrinks, and the
              full menu only appears once there is room for both. */}
          <Link href="/" className="flex shrink-0 items-center py-2" aria-label="Sly Buford - Home">
            <Image
              src="/images/logo-signature-white.png"
              alt="Sly Buford"
              width={1177}
              height={403}
              priority
              className="h-11 w-auto"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 nav:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`border-b-2 py-1 text-[0.95rem] font-medium transition-colors ${
                  isActive(item.href)
                    ? "border-brand text-white"
                    : "border-transparent text-neutral-200 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/invest"
              className="ml-2 inline-flex items-center justify-center whitespace-nowrap rounded-sm bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark"
            >
              Partner With Me
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-white nav:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuPath(mobileOpen ? null : pathname)}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="h-[calc(100dvh-5rem)] overflow-y-auto border-t border-neutral-800 bg-black pb-10 nav:hidden"
        >
          <nav aria-label="Mobile" className="container-site py-4">
            {[{ label: "Home", href: "/" }, ...navItems].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuPath(null)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block border-b border-neutral-800 py-4 text-lg font-medium ${
                  isActive(item.href) ? "text-brand" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/invest"
              onClick={() => setMenuPath(null)}
              className="mt-6 flex items-center justify-center rounded-sm bg-brand px-5 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white"
            >
              Partner With Me
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
