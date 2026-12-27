import Image from "next/image";
import Link from "next/link";
import { navItems, socialLinks } from "@/lib/site";
import { DraftLabel, FOOTER_DISCLAIMER } from "./Draft";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex" aria-label="Sly Buford - Home">
              <Image
                src="/images/logo-signature-white.png"
                alt="Sly Buford"
                width={1177}
                height={403}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-neutral-300">
              Investor, author and Founder, Chairman &amp; CEO of Tenth Street Group.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-brand">Menu</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-base">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-neutral-200 transition-colors hover:text-brand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-brand">Connect with Sly</h2>
            <ul className="mt-5 space-y-3 text-base">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-200 transition-colors hover:text-brand"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-neutral-800 pt-8">
          <DraftLabel />
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-neutral-300">
            {FOOTER_DISCLAIMER}{" "}
            <Link href="/invest#disclaimer" className="underline underline-offset-4 hover:text-brand">
              See the full disclaimer on the Invest page.
            </Link>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-neutral-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 Tenth Street Group. All rights reserved. Boca Raton, FL.</p>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-brand">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
