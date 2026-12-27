import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import PageHero from "@/components/PageHero";
import { Eyebrow, Heading, Section } from "@/components/Section";
import { links, operatingCompanies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Tenth Street Group is the parent company of Tenth Street Equity, the firm that buys businesses, and four operating companies in essential industries.",
};

const industries = [
  { name: "Metal Services", image: "/images/industry-metal.jpg", alt: "Sheet metal being formed in a fabrication shop" },
  { name: "Building Services", image: "/images/industry-building-services.jpg", alt: "Technician cleaning the floor of a commercial lobby" },
  { name: "Utility & Infrastructure Services", image: "/images/industry-utility.jpg", alt: "Lineman working on a utility pole" },
  { name: "Plumbing & Refrigeration Services", image: "/images/industry-plumbing.jpg", alt: "Technician servicing rooftop refrigeration units" },
  { name: "Building Materials", image: "/images/industry-materials.jpg", alt: "Aerial view of a building materials yard" },
];

const thesis = [
  {
    title: "Essential Businesses",
    text: "We look for businesses that provide services and products people and companies rely on.",
  },
  {
    title: "Value-Driven Acquisitions",
    text: "We buy at fair prices based on fundamentals: cash flow, margins, management and competitive position.",
  },
  {
    title: "Owners Ready for What's Next",
    text: "Many small business owners are reaching retirement and looking for the right buyer. We aim to be the buyer who continues what they built.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        background="materials"
        eyebrow="Company"
        title={
          <>
            Tenth Street <em className="accent">Group</em>
          </>
        }
        text="The parent company Sly founded to buy, build and own essential American small businesses."
      />

      {/* How it fits together */}
      <Section>
        <Heading eyebrow="How It Fits Together">
          One parent company. One firm that <em className="accent">buys</em>.
        </Heading>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-neutral-200 border-t-brand bg-white p-8 shadow-sm [border-top-width:4px] md:p-10">
            <Eyebrow>The parent company</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-black">Tenth Street Group</h3>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              The parent company, based in Boca Raton, Florida. Sly Buford is its
              Founder, Chairman &amp; CEO. It owns Tenth Street Equity and the four
              operating companies below.
            </p>
          </div>
          <div className="rounded-sm border border-neutral-200 border-t-brand bg-white p-8 shadow-sm [border-top-width:4px] md:p-10">
            <Eyebrow>The firm that buys businesses</Eyebrow>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-black">Tenth Street Equity</h3>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              The firm that buys businesses. It finds and acquires cash-flowing small
              businesses across the United States and opens select opportunities to
              accredited investors.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/invest">Partner With Me</Button>
          <Button href={links.equity} variant="outline">
            Visit Tenth Street Equity
          </Button>
        </div>
      </Section>

      {/* Operating companies */}
      <Section tone="muted">
        <Heading eyebrow="Portfolio" text="Four companies owned by Tenth Street Group.">
          Operating <em className="accent">companies</em>
        </Heading>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {operatingCompanies.map((company) => (
            <li key={company.name} className="rounded-sm border border-neutral-200 bg-white p-8 shadow-sm">
              <Eyebrow>{company.tag}</Eyebrow>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-black">{company.name}</h3>
              <p className="mt-3 text-lg leading-relaxed text-neutral-700">{company.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* What Tenth Street Equity buys */}
      <Section>
        <Heading eyebrow="What Tenth Street Equity Buys">
          Five <em className="accent">essential</em> industries
        </Heading>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {industries.map((industry, index) => (
            <li
              key={industry.name}
              className={`relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-sm bg-black ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3 lg:aspect-[2/1]"
              } ${index === 4 ? "sm:col-span-2" : ""}`}
            >
              <Image
                src={industry.image}
                alt={industry.alt}
                fill
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                className="-z-10 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <h3 className="p-6 text-xl font-bold leading-snug text-white">{industry.name}</h3>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <p className="max-w-2xl text-lg leading-relaxed text-neutral-700">
            Own a business in one of these industries and thinking about what comes
            next? Tenth Street Equity would like to hear from you.
          </p>
          <Button href={links.equityCriteria} variant="black" className="shrink-0">
            See the Criteria
          </Button>
        </div>
      </Section>

      {/* Thesis */}
      <Section tone="black">
        <Heading eyebrow="Investment Thesis" dark>
          How we <em className="accent">think</em> about investing
        </Heading>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {thesis.map((item, index) => (
            <li key={item.title} className="rounded-sm border border-neutral-700 bg-neutral-950 p-8">
              <span className="text-2xl font-bold text-brand" aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-neutral-200">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
