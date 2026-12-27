import type { Metadata } from "next";
import Image from "next/image";
import FormCard from "@/components/FormCard";
import LeadForm, { type LeadField } from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Eyebrow, Heading, Section } from "@/components/Section";
import Tabs from "@/components/Tabs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Consulting for business owners and investors, and keynote speaking on small business investing, from Sly Buford.",
};

const focusAreas = [
  {
    title: "Business Growth Strategy",
    text: "Build a clear plan to grow operations, revenue and margins, grounded in real numbers.",
  },
  {
    title: "Operational Turnarounds",
    text: "Find what is holding the business back and put better systems in place.",
  },
  {
    title: "Investment Readiness",
    text: "Prepare your business to raise capital, from the pitch through due diligence.",
  },
  {
    title: "Acquisition & Exit Planning",
    text: "Plan a purchase or a sale, and think through how the deal is structured.",
  },
];

const fit = [
  "Founders and CEOs of growing small to mid-sized businesses",
  "Investors who want to improve how a portfolio company performs",
  "Entrepreneurs preparing for an acquisition or a capital raise",
];

const formats = ["Keynotes", "Podcasts", "TV", "Radio", "Panels", "Offsites", "Team Meetings"];

const topics = [
  {
    title: "Investing in Essential Small Businesses",
    text: "Why I invest in metal, building, utility and trade businesses, and what I look for before I buy.",
  },
  {
    title: "The Entrepreneur's Advantage",
    text: "Lessons from buying and running companies, and how thinking like an owner helps in any market.",
  },
  {
    title: "Building Wealth Through Purpose, Not Hype",
    text: "How I think about long-term ownership: people, craftsmanship and patience over quick wins.",
  },
  {
    title: "The Retirement Wave",
    text: "Many business owners are reaching retirement. I explain what that means for owners, buyers and the people who work in those businesses.",
  },
];

const consultingFields: LeadField[] = [
  { key: "Phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "Company", label: "Company", type: "text", autoComplete: "organization" },
  {
    key: "Situation",
    label: "Tell me about your situation",
    type: "textarea",
    required: true,
    placeholder: "What are you working on?",
  },
];

const speakingFields: LeadField[] = [
  { key: "Phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "Organization or event", label: "Organization or Event Name", type: "text", autoComplete: "organization" },
  { key: "Event date", label: "Event Date", type: "text", placeholder: "Date or month, if known" },
  {
    key: "Event details",
    label: "Event Details",
    type: "textarea",
    required: true,
    placeholder: "Tell me about your event: location, audience and topic.",
  },
];

function Consulting() {
  return (
    <div className="space-y-20 md:space-y-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading eyebrow="Advisory">
            Strategic consulting for <em className="accent">business owners</em>
          </Heading>
          <div className="prose-site mt-8">
            <p>
              I buy and operate small businesses, and I work with owners, operators
              and fellow investors who want an outside view from someone who does this
              every day.
            </p>
            <p>
              Whether you are preparing for a sale, raising capital, or working
              through a business that has stalled, I can help you think it through and
              plan the next step.
            </p>
          </div>
        </div>
        <Image
          src="/images/hero.jpg"
          alt="Sly Buford working at a laptop in his office"
          width={2400}
          height={1350}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="aspect-[4/3] w-full rounded-sm object-cover object-[42%_20%]"
        />
      </div>

      <div>
        <Heading eyebrow="Expertise">
          Areas of <em className="accent">focus</em>
        </Heading>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <li key={area.title} className="rounded-sm border border-neutral-200 bg-white p-8 shadow-sm">
              <div className="mb-5 h-1 w-12 bg-brand" />
              <h3 className="text-xl font-bold tracking-tight text-black">{area.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-neutral-700">{area.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading eyebrow="Who I Work With">
            The right <em className="accent">fit</em>
          </Heading>
          <ul className="mt-10 space-y-5">
            {fit.map((item) => (
              <li key={item} className="flex gap-4 text-lg leading-relaxed text-neutral-800">
                <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <FormCard
          id="consulting-form"
          title={
            <>
              Request a <em className="accent">strategy call</em>
            </>
          }
          text="Tell me what you are working on and I will be in touch to set up a time."
        >
          <LeadForm
            form="consulting"
            fields={consultingFields}
            button="Request a Call"
            success="Thank you. Your request is on its way and I will be in touch shortly."
            error="Something went wrong and your request was not sent. Please try again."
          />
        </FormCard>
      </div>
    </div>
  );
}

function Speaking() {
  return (
    <div className="space-y-20 md:space-y-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading eyebrow="Keynotes">
            Small business investing, from someone who <em className="accent">does it</em>
          </Heading>
          <div className="prose-site mt-8">
            <p>
              I&apos;m an investor, author and speaker. I talk about what I do every
              day: buying, building and owning essential small businesses.
            </p>
            <p>
              My talks are practical and direct, drawn from my own deals and operating
              companies, for audiences of business owners, investors and leadership
              teams.
            </p>
          </div>
          <div className="mt-10">
            <Eyebrow>Available For</Eyebrow>
            <ul className="mt-5 flex flex-wrap gap-3">
              {formats.map((format) => (
                <li
                  key={format}
                  className="rounded-sm border border-neutral-300 px-4 py-2 text-base font-medium text-neutral-800"
                >
                  {format}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <Eyebrow>Speaking Topics</Eyebrow>
          <ul className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
            {topics.map((topic) => (
              <li key={topic.title} className="py-6">
                <h3 className="text-xl font-bold tracking-tight text-black">{topic.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-neutral-700">{topic.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="rounded-sm bg-black px-8 py-12 text-center text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
        Let&apos;s collaborate on a keynote that <em className="accent">moves people</em>.
      </p>

      <div className="mx-auto max-w-2xl">
        <FormCard
          id="speaking-form"
          title={
            <>
              Check my <em className="accent">availability</em>
            </>
          }
          text="Want me to speak at your event, podcast or organization? Share the details and I will be in touch."
        >
          <LeadForm
            form="speaking"
            fields={speakingFields}
            button="Send Inquiry"
            success="Thank you. Your inquiry is on its way and I will be in touch shortly."
            error="Something went wrong and your inquiry was not sent. Please try again."
          />
        </FormCard>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        background="building"
        eyebrow="Services"
        title={
          <>
            How Sly can <em className="accent">help you</em>
          </>
        }
        text="Consulting for business owners and investors. Keynotes for organizations and events."
      />
      <Section tone="muted">
        <Tabs
          tabs={[
            { id: "consulting", label: "Consulting & Advisory", content: <Consulting /> },
            { id: "speaking", label: "Speaking & Keynotes", content: <Speaking /> },
          ]}
        />
      </Section>
    </>
  );
}
