import Image from "next/image";
import Button from "@/components/Button";
import { Eyebrow, Heading, Section } from "@/components/Section";
import SubscribeForm from "@/components/SubscribeForm";
import Targets from "@/components/Targets";
import { SHOW_TARGETS } from "@/lib/flags";
import { asSeenIn, links, visiblePress as pressArticles } from "@/lib/site";

const credentials = [
  "Founder, Chairman & CEO, Tenth Street Group - Boca Raton, FL",
  <>
    Author of <em>The Hidden Upside</em>
  </>,
  "Operating companies in metals, building services, utility and infrastructure, and plumbing and refrigeration",
];

/* Desktop hero buttons shrink with the window height; see --u below. */
const heroButton =
  "lg:px-[calc(var(--u)*28)] lg:py-[calc(var(--u)*14)] lg:text-[length:max(0.75rem,calc(var(--u)*14))]";

export default function HomePage() {
  return (
    <>
      {/* On desktop the hero and the "As Seen In" strip are one block that
          is exactly as tall as the window: the strip takes its own height
          and the hero fills the rest. --u is one "hero pixel": 1px when the
          window is 800px tall or more, smaller on shorter windows, so the
          headline, paragraph, buttons and spacing shrink to fit. Below
          624px tall the block stops shrinking and the page scrolls. */}
      <div className="lg:flex lg:h-svh lg:min-h-[39rem] lg:flex-col lg:[--u:clamp(0.78px,calc(100svh/800),1px)]">
      {/* Hero: the photo keeps Sly clear of the text. On wide screens it
          fills the right side and fades into black behind the words; on
          phones it sits on top with the words underneath. */}
      <section className="relative overflow-hidden bg-black text-white lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
        <div className="relative h-[46svh] min-h-[20rem] md:h-[60svh] lg:absolute lg:inset-y-0 lg:left-[34%] lg:right-0 lg:h-auto">
          <Image
            src="/images/hero.jpg"
            alt="Sly Buford working at a laptop in his office"
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[44%_22%] lg:object-[38%_0%]"
          />
          {/* Keeps the menu readable over the photo. */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/75 to-transparent" />
          {/* Phones: fade the bottom of the photo into the text block. */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent lg:hidden" />
          {/* Wide screens: fade the left edge of the photo into black. */}
          <div
            className="absolute inset-y-0 -left-px hidden w-[62%] lg:block"
            style={{
              background:
                "linear-gradient(to right, #000 0%, #000 5%, rgba(0,0,0,0.96) 10%, rgba(0,0,0,0.88) 16%, rgba(0,0,0,0.76) 23%, rgba(0,0,0,0.6) 32%, rgba(0,0,0,0.42) 43%, rgba(0,0,0,0.26) 56%, rgba(0,0,0,0.12) 72%, rgba(0,0,0,0.04) 88%, rgba(0,0,0,0) 100%)",
            }}
          />
        </div>

        <div className="container-site relative pb-16 pt-2 lg:py-[5.25rem]">
          <div className="max-w-xl">
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Investor · Author · Founder
            </p>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:mt-[calc(var(--u)*24)] lg:text-[length:calc(var(--u)*60)] xl:text-[length:calc(var(--u)*72)]">
              I Buy <span className="accent block whitespace-normal lg:whitespace-nowrap">Small Businesses</span>
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-neutral-100 md:text-xl lg:mt-[calc(var(--u)*28)] lg:max-w-[calc(var(--u)*448)] lg:text-[length:calc(var(--u)*20)]">
              I&apos;m Sly Buford, Founder, Chairman &amp; CEO of Tenth Street Group.
              Through Tenth Street Equity, we buy and build essential American small
              businesses for the long term.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row lg:mt-[calc(var(--u)*40)]">
              <Button href="/invest" className={heroButton}>
                Partner With Me
              </Button>
              <Button href="/books" variant="outlineLight" className={heroButton}>
                Read the Book
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* As seen in */}
      <section className="shrink-0 border-y border-neutral-800 bg-neutral-950 py-8 text-white">
        <div className="container-site flex flex-col items-center gap-7 lg:flex-row lg:justify-center lg:gap-12">
          <p className="eyebrow shrink-0 text-brand">As Seen In</p>
          <ul className="grid w-full max-w-sm grid-cols-2 place-items-center gap-x-6 gap-y-8 sm:flex sm:max-w-none sm:justify-center sm:gap-10 lg:w-auto lg:gap-12">
            {asSeenIn.map((logo) => (
              <li key={logo.name} className="flex items-center justify-center">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  style={{ "--logo-h": `${logo.display}px` } as React.CSSProperties}
                  className="h-[calc(var(--logo-h)*0.8)] w-auto max-w-full lg:h-[var(--logo-h)]"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      </div>

      {/* About */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
          <Image
            src="/images/sly-portrait.jpg"
            alt="Portrait of Sly Buford"
            width={1200}
            height={1084}
            sizes="(min-width: 1024px) 480px, 90vw"
            className="aspect-[4/5] w-full max-w-md rounded-sm bg-black object-cover object-top"
          />
          <div>
            <Heading eyebrow="About Sly">
              An investor who buys and <em className="accent">builds</em> small businesses
            </Heading>
            <div className="prose-site mt-8">
              <p>
                Sly Buford is an investor, author and entrepreneur. He is the Founder,
                Chairman &amp; CEO of Tenth Street Group, the parent company of Tenth
                Street Equity and a family of operating companies in essential
                industries.
              </p>
              <p>
                He applies the value investing principles of Warren Buffett and Charlie
                Munger to small businesses: buy good businesses at fair prices, take
                care of the people who work in them, and own them for the long term.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {credentials.map((item, index) => (
                <li key={index} className="flex gap-3 text-base leading-relaxed text-neutral-800">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="/about" variant="black">
                Full Bio
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* The companies */}
      <Section tone="muted">
        <Heading eyebrow="The Companies">
          One parent company. One firm that <em className="accent">buys</em>.
        </Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-neutral-200 bg-white p-8 shadow-sm md:p-10">
            <Eyebrow>The parent company</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-black">Tenth Street Group</h3>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              The parent company. It owns Tenth Street Metals, Tenth Street Building
              Services, Tenth Street Utility &amp; Infrastructure and Tenth Street
              Plumbing &amp; Refrigeration.
            </p>
          </div>
          <div className="rounded-sm border border-neutral-200 bg-white p-8 shadow-sm md:p-10">
            <Eyebrow>The firm that buys businesses</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-black">Tenth Street Equity</h3>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              The firm that buys businesses. It finds and acquires essential small
              businesses across the United States.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Button href="/company" variant="black">
            See the Companies
          </Button>
        </div>
      </Section>

      {/* Invest */}
      <Section tone="black">
        <Heading
          eyebrow="Invest With Sly"
          dark
          text="Tenth Street Equity buys cash-flowing small businesses and opens select opportunities to accredited investors."
        >
          Invest in <em className="accent">essential</em> small businesses
        </Heading>
        {SHOW_TARGETS && (
          <div className="mt-14">
            <Targets />
          </div>
        )}
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Button href="/invest" className="shrink-0">
            Join the Investor List
          </Button>
          <p className="max-w-md text-lg leading-relaxed text-neutral-200">
            Want to hear about our next opportunity? Let&apos;s talk.
          </p>
        </div>
      </Section>

      {/* Books */}
      <Section tone="muted">
        <Heading eyebrow="Books">
          Written for <em className="accent">serious</em> investors
        </Heading>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col gap-8 rounded-sm border border-neutral-200 bg-white p-8 shadow-sm sm:flex-row">
            <Image
              src="/images/book-hidden-upside.png"
              alt="The Hidden Upside book cover"
              width={689}
              height={1100}
              sizes="160px"
              className="h-auto w-36 shrink-0 self-start"
            />
            <div className="flex flex-col">
              <Eyebrow>Available Now</Eyebrow>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-black">
                The Hidden Upside: Unlocking Wealth in Small Business Investing
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-700">
                Why small businesses are an overlooked asset class, and how accredited
                investors can invest in them.
              </p>
              <div className="mt-6">
                <Button href={links.amazon}>Buy on Amazon</Button>
              </div>
            </div>
          </article>
          <article className="flex flex-col gap-8 rounded-sm border border-neutral-200 bg-white p-8 shadow-sm sm:flex-row">
            <Image
              src="/images/book-fund-manager-blueprint.png"
              alt="Fund Manager Blueprint book cover"
              width={335}
              height={584}
              sizes="160px"
              className="h-auto w-36 shrink-0 self-start"
            />
            <div className="flex flex-col">
              <Eyebrow>Coming Soon</Eyebrow>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-black">
                Fund Manager Blueprint: How to Raise Capital from Your Network &amp;
                Invest in Private Deals
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-700">
                A step-by-step playbook for entrepreneurs who want to become fund
                managers and invest in private deals.
              </p>
              <div className="mt-6">
                <Button href="/books#waitlist" variant="outline">
                  Join the Waitlist
                </Button>
              </div>
            </div>
          </article>
        </div>
      </Section>

      {/* Press */}
      <Section tone="black">
        <Heading eyebrow="Press & Media" dark>
          Featured <em className="accent">stories</em>
        </Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pressArticles.map((article) => (
            <a
              key={article.href}
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-sm border border-neutral-700 bg-neutral-950 p-8 transition-colors hover:border-brand"
            >
              <p className="eyebrow text-brand">{article.outlet}</p>
              <h3 className="mt-4 text-xl font-bold leading-snug text-white">{article.headline}</h3>
              <p className="mt-3 text-base text-neutral-300">{article.date}</p>
              <span className="mt-auto pt-6 text-sm font-semibold uppercase tracking-[0.1em] text-white group-hover:text-brand">
                Read Article <span aria-hidden="true">→</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/media" variant="outlineLight">
            View All Press
          </Button>
        </div>
      </Section>

      {/* Newsletter */}
      <section className="border-t border-neutral-800 bg-neutral-950 py-20 text-center text-white md:py-28">
        <div className="container-site">
          <p className="eyebrow text-brand">Stay Connected</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-[2.75rem]">
            Join the <em className="accent">Investor List</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-neutral-200">
            Updates on deals, new content and opportunities from Sly and Tenth Street
            Group.
          </p>
          <div className="mt-10">
            <SubscribeForm
              form="newsletter"
              button="Subscribe"
              success="You're on the list. Thank you."
              consent="By subscribing, you agree to receive emails from Sly Buford and Tenth Street Group. You can unsubscribe at any time."
              center
            />
          </div>
        </div>
      </section>
    </>
  );
}
