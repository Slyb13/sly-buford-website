import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import { Heading, Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sly Buford is an investor, author and entrepreneur, and the Founder, Chairman & CEO of Tenth Street Group. Read his story.",
};

const charities = [
  { name: "Boys & Girls Clubs of America", image: "/images/charity-boys-girls-club.png", width: 345, height: 270 },
  { name: "Boca Helping Hands", image: "/images/charity-boca-helping-hands.png", width: 1200, height: 669 },
  { name: "Junior Achievement", image: "/images/charity-junior-achievement.png", width: 1280, height: 289 },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        background="office"
        eyebrow="About"
        title={
          <>
            Sly <em className="accent">Buford</em>
          </>
        }
        text="Investor, author and entrepreneur. Founder, Chairman & CEO of Tenth Street Group."
      />

      {/* Biography */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Image
              src="/images/sly-portrait.jpg"
              alt="Portrait of Sly Buford"
              width={1200}
              height={1084}
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="aspect-[4/5] w-full max-w-md rounded-sm bg-black object-cover object-top lg:sticky lg:top-28"
            />
          </div>
          <div>
            <Heading eyebrow="Biography">
              From Lakeland to buying <em className="accent">small businesses</em>
            </Heading>
            <div className="prose-site mt-8">
              <p>
                Sly Buford is an investor, author and entrepreneur. He is the Founder,
                Chairman &amp; CEO of Tenth Street Group, the parent company of Tenth
                Street Equity and four operating companies: Tenth Street Metals, Tenth
                Street Building Services, Tenth Street Utility &amp; Infrastructure and
                Tenth Street Plumbing &amp; Refrigeration.
              </p>
              <p>
                Sly grew up in Lakeland, Florida. In 2007 he left home on a football
                scholarship, first to Montana and then to Nicholls State University in
                Thibodaux, Louisiana. After college he worked as a high school football
                coach and substitute teacher, then opened a small training gym.
              </p>
              <p>
                That gym changed his direction. Many of his clients worked in private
                equity, hedge funds and real estate, and through them he learned how
                investors think.
              </p>
              <p>
                He started in real estate, first with Buford Properties, which bought
                and renovated single family homes, and then with Elite Capital
                Partners, which invested in small multifamily properties. He took those
                lessons to small businesses and founded Tenth Street Group.
              </p>
              <p>
                Today, through Tenth Street Equity, Sly buys cash-flowing small
                businesses and opens select opportunities to accredited investors. He
                applies the value investing principles of Warren Buffett and Charlie
                Munger: buy good businesses at fair prices, take care of the people who
                work in them, and own them for the long term.
              </p>
              <p>
                Sly is the author of{" "}
                <em>The Hidden Upside: Unlocking Wealth in Small Business Investing</em>{" "}
                and is writing his second book, <em>Fund Manager Blueprint</em>.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/invest">Partner With Me</Button>
              <Button href="/contact" variant="outline">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* In his words */}
      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-center text-brand-dark">In His Words</p>
          <figure className="mt-8 text-center">
            <div className="mx-auto mb-8 h-1 w-16 bg-brand" />
            <blockquote className="text-2xl font-medium leading-snug tracking-tight text-black md:text-3xl">
              &ldquo;The highest form which civilization can reach is a seamless web of
              deserved trust. Not much procedure, just totally reliable people
              correctly trusting one another.&rdquo;
            </blockquote>
            <figcaption className="eyebrow mt-6 text-neutral-700">- Charlie Munger</figcaption>
          </figure>

          <div className="prose-site mx-auto mt-14 max-w-2xl">
            <p>
              My mission has been clear from the beginning - to be an investor of
              value. Not just financial value, but real value. For the owners who
              entrust us with the businesses they spent decades building. For the
              investors who trust us with their capital. For the employees who show up
              every day and deserve to know their future is in good hands.
            </p>
            <p>
              I believe the best businesses are built on trust, not transactions.
              That&apos;s why we take a collaboration-first approach - working alongside
              owners, investors and management teams to find the path where everyone
              wins.
            </p>
            <p>
              Albert Einstein put it simply: try not to become a man of success, but
              rather try to become a man of value. That&apos;s the standard I hold myself
              to every single day.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl">
            <p className="text-lg text-neutral-800">Be great,</p>
            <Image
              src="/images/signature.png"
              alt="Sly Buford's signature"
              width={465}
              height={159}
              className="mt-4 h-auto w-44"
            />
            <p className="eyebrow mt-4 text-neutral-700">Sly Buford, Founder, Chairman &amp; CEO</p>
          </div>
        </div>
      </Section>

      {/* Community */}
      <Section>
        <Heading
          eyebrow="Community"
          align="center"
          text="Sly supports organizations that invest in people and communities."
        >
          Charitable <em className="accent">involvement</em>
        </Heading>
        <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
          {charities.map((charity) => (
            <li key={charity.name}>
              <Image
                src={charity.image}
                alt={charity.name}
                width={charity.width}
                height={charity.height}
                sizes="200px"
                className="h-auto max-h-24 w-auto max-w-[200px] object-contain"
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
