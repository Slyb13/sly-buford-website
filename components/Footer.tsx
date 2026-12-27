import Image from "next/image";
import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { navItems, socialLinks } from "@/lib/site";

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
            {/* Each link is a 44px square so it is easy to tap; the negative
                margin lines the first icon up with the heading. */}
            <ul className="-ml-2.5 mt-3 flex flex-wrap gap-1">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Sly Buford on ${social.label} (opens in a new tab)`}
                    title={social.label}
                    className="flex size-11 items-center justify-center text-white transition-colors hover:text-brand focus-visible:text-brand"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-neutral-800 pt-8 text-sm leading-relaxed text-neutral-300">
          <p className="max-w-4xl">
            This website is for information only and is not an offer to sell or a
            solicitation of an offer to buy any security.
          </p>
          <p className="mt-4">© 2027 Tenth Street Group. All rights reserved. Boca Raton, FL.</p>
        </div>
      </div>
    </footer>
  );
}
