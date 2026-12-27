import type { Metadata } from "next";
import FormCard from "@/components/FormCard";
import LeadForm, { type LeadField } from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Heading, Section } from "@/components/Section";
import Targets from "@/components/Targets";
import { FORMS_ENABLED, SHOW_TARGETS } from "@/lib/flags";

export const metadata: Metadata = {
  title: "Invest",
  description:
    "Tenth Street Equity buys cash-flowing small businesses and opens select opportunities to accredited investors. Request a conversation with Sly Buford.",
};

const reasons = [
  {
    title: "Cash-Flowing Businesses",
    text: "We look for established businesses with a history of cash flow, not startups or speculative bets.",
  },
  {
    title: "Value Investing Principles",
    text: "We apply the value investing principles of Warren Buffett and Charlie Munger to small businesses: buy good businesses at fair prices and own them for the long term.",
  },
  {
    title: "Accredited Investors",
    text: "Investment opportunities are offered to accredited investors only.",
  },
  {
    title: "Essential Industries",
    text: "Metal services, building services, utility and infrastructure services, plumbing and refrigeration services, and building materials. These are services and products that people and companies rely on every day.",
  },
];

const fields: LeadField[] = [
  { key: "Phone", label: "Phone", type: "tel", autoComplete: "tel" },
  {
    key: "Accredited investor?",
    label: "Are you an accredited investor?",
    type: "select",
    required: true,
    options: ["Yes", "No", "Not sure"],
  },
  {
    key: "Investment range",
    label: "Investment range",
    type: "select",
    options: [
      "$25,000 - $50,000",
      "$50,000 - $100,000",
      "$100,000 - $250,000",
      "$250,000 - $500,000",
      "$500,000+",
    ],
  },
  {
    key: "Message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell me a bit about your investment goals.",
  },
];

export default function InvestPage() {
  return (
    <>
      <PageHero
        background="metal"
        eyebrow="Invest"
        title={
          <>
            Looking to be an <em className="accent">investor?</em>
          </>
        }
        text="Tenth Street Equity buys cash-flowing small businesses and opens select opportunities to accredited investors. Tell me a little about yourself and I will be in touch."
      />

      <Section tone="black" className="border-t border-neutral-800">
        {SHOW_TARGETS && <Targets />}

        <div className={`grid gap-14 lg:grid-cols-2 lg:gap-16 ${SHOW_TARGETS ? "mt-20" : ""}`}>
          <div>
            <Heading eyebrow="Why Invest With Sly" dark>
              Real businesses. <em className="accent">Long-term</em> ownership.
            </Heading>
            <ol className="mt-12 space-y-9">
              {reasons.map((reason, index) => (
                <li key={reason.title} className="flex gap-6">
                  <span className="text-2xl font-bold text-brand" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{reason.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-neutral-200">{reason.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <FormCard
            id="investor-form"
            title="Let's Connect"
            text={
              FORMS_ENABLED
                ? "Fill out the form and I will be in touch to talk about upcoming opportunities."
                : "Send me an email and I will be in touch to talk about upcoming opportunities."
            }
          >
            <LeadForm
              form="invest"
              fields={fields}
              button="Send Message"
              success="Thank you. Your message is on its way and I will be in touch shortly."
              error="Something went wrong and your message was not sent. Please try again."
              smallPrint="Submitting this form is not an offer to sell securities and does not commit you to invest."
            />
          </FormCard>
        </div>
      </Section>
    </>
  );
}
