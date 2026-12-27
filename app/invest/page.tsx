import type { Metadata } from "next";
import { AttorneyNote, DraftLabel } from "@/components/Draft";
import FormCard from "@/components/FormCard";
import LeadForm, { type LeadField } from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Heading, Section } from "@/components/Section";
import Targets from "@/components/Targets";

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

const disclaimer = [
  "The content on this website is for informational and educational purposes only. It is not an offer to sell, or a solicitation of an offer to buy, any security or interest in any fund, company or investment vehicle.",
  "Any offer will be made only through definitive offering documents, only to investors who qualify as accredited investors under applicable securities laws, and only where permitted by law. Any securities offered have not been registered under the Securities Act of 1933 or any state securities laws and are offered under an exemption from registration. No regulatory authority has reviewed or approved any offering or the content of this website.",
  "Investing in private companies involves a high degree of risk. These investments are illiquid, may be held for long periods and can result in the loss of your entire investment. Nothing on this website is a guarantee or prediction of any result.",
  "Figures described as targets, including assets under management, capital raised and number of employees, are long-term goals. They are not current results, projections or promises, and they may never be reached. Past performance does not indicate future results.",
  "Nothing on this website is investment, legal, tax or accounting advice. Speak with your own advisors before making any investment decision. Books, articles, talks and other content by Sly Buford are educational and are not recommendations to buy or sell any security.",
  "Submitting a form on this website does not create an advisory, fiduciary or client relationship and does not commit you or us to any transaction.",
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
        <Targets />

        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-16">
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
            text="Fill out the form and I will be in touch to talk about upcoming opportunities."
          >
            <LeadForm
              form="invest"
              fields={fields}
              button="Send Message"
              success="Thank you. Your message is on its way and I will be in touch shortly."
              error="Something went wrong and your message was not sent. Please try again."
              smallPrint="Submitting this form is not an offer to sell securities and does not commit you to invest. See the disclaimer below."
            />
          </FormCard>
        </div>
      </Section>

      {/* Disclaimer */}
      <Section tone="muted" id="disclaimer">
        <div className="max-w-3xl">
          <DraftLabel>Draft - for attorney review. Not final.</DraftLabel>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-black md:text-3xl">
            Important Information
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-800">
            {disclaimer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 space-y-3">
            <AttorneyNote>
              confirm the legal entity names for Tenth Street Group and Tenth Street
              Equity, and name the entity making this statement.
            </AttorneyNote>
            <AttorneyNote>
              confirm which registration exemption applies. If offerings rely on an
              exemption that does not allow general solicitation, review whether this
              page, the targets and the investor form are permitted as written.
            </AttorneyNote>
            <AttorneyNote>
              add any required statement on broker-dealer or investment adviser
              registration status.
            </AttorneyNote>
          </div>
        </div>
      </Section>
    </>
  );
}
