import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import { Eyebrow, Section } from "@/components/Section";
import SubscribeForm from "@/components/SubscribeForm";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Books",
  description:
    "The Hidden Upside, a book on small business investing by Sly Buford, and his upcoming second book, Fund Manager Blueprint.",
};

const insideBookOne = [
  "Why small businesses are an overlooked asset class",
  "How to source, evaluate and negotiate deals",
  "What makes a business valuable beyond its earnings",
  "How to manage risk, preserve culture and grow responsibly",
  "The key documents, structures and strategies used in acquisitions",
];

const insideBookTwo = [
  "How to identify and build relationships with capital partners in your existing network",
  "How to source, evaluate and structure private deals",
  "The legal, operational and compliance foundations of a fund",
  "How to manage investor relationships over time",
];

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8 rounded-sm border border-neutral-200 bg-neutral-50 p-6 md:p-8">
      <h3 className="eyebrow text-brand-dark">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-lg leading-relaxed text-neutral-800">
            <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BooksPage() {
  return (
    <>
      <PageHero
        background="utility"
        eyebrow="Books"
        title={
          <>
            Written for <em className="accent">serious</em> investors
          </>
        }
        text="Two books on small business investing and raising capital for private deals."
      />

      {/* Book one */}
      <Section>
        <article className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <Image
              src="/images/book-hidden-upside.png"
              alt="The Hidden Upside book cover"
              width={689}
              height={1100}
              priority
              sizes="(min-width: 1024px) 360px, 60vw"
              className="mx-auto h-auto w-full max-w-[18rem] lg:sticky lg:top-28 lg:max-w-sm"
            />
          </div>
          <div>
            <Eyebrow>Book One · Available Now</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-black md:text-[2.75rem]">
              The Hidden Upside: Unlocking Wealth in Small Business Investing
            </h2>
            <div className="mt-6 h-1 w-16 bg-brand" />
            <div className="prose-site mt-8">
              <p>
                Small businesses are the foundation of the American economy and an
                overlooked asset class. In <em>The Hidden Upside</em>, Sly Buford
                explains why he invests in them and how accredited investors can do
                the same.
              </p>
              <p>
                The book covers the wave of business owners approaching retirement,
                how small business acquisitions work, and the case for owning
                &ldquo;boring&rdquo; but essential companies like manufacturers,
                distributors and service firms. It is written for readers who want to
                invest as a limited partner or buy businesses directly.
              </p>
            </div>
            <Checklist title="Inside the Book" items={insideBookOne} />
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={links.amazon}>Buy on Amazon</Button>
              <Button href={links.bookSite} variant="outline">
                Visit the Book Site
              </Button>
            </div>
          </div>
        </article>
      </Section>

      {/* Book two */}
      <Section tone="muted">
        <article className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <Image
              src="/images/book-fund-manager-blueprint.png"
              alt="Fund Manager Blueprint book cover"
              width={335}
              height={584}
              sizes="(min-width: 1024px) 335px, 60vw"
              className="mx-auto h-auto w-full max-w-[18rem] lg:sticky lg:top-28"
            />
          </div>
          <div>
            <Eyebrow>Book Two · Coming Soon</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-black md:text-[2.75rem]">
              Fund Manager Blueprint: How to Raise Capital from Your Network &amp; Invest
              in Private Deals
            </h2>
            <div className="mt-6 h-1 w-16 bg-brand" />
            <div className="prose-site mt-8">
              <p>
                A step-by-step guide for entrepreneurs, investors and
                relationship-driven professionals who want to become fund managers and
                invest in private deals.
              </p>
              <p>
                The book walks through building an investor base from the people who
                already trust you, finding and structuring private deals, and the legal
                and operational foundations to understand before raising capital.
              </p>
            </div>
            <div className="[&>div]:bg-white">
              <Checklist title="What You'll Learn" items={insideBookTwo} />
            </div>

            <div id="waitlist" className="mt-10 rounded-sm bg-black p-8 text-white md:p-10">
              <h3 className="text-2xl font-bold tracking-tight">Join the Waitlist</h3>
              <p className="mt-3 text-lg leading-relaxed text-neutral-200">
                Be the first to know when Fund Manager Blueprint is released.
              </p>
              <div className="mt-6">
                <SubscribeForm
                  form="book-waitlist"
                  button="Notify Me"
                  success="You're on the waitlist. Thank you."
                  consent="By joining, you agree to receive emails from Sly Buford and Tenth Street Group. You can unsubscribe at any time."
                />
              </div>
            </div>
          </div>
        </article>
      </Section>
    </>
  );
}
