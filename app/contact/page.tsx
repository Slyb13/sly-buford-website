import type { Metadata } from "next";
import Link from "next/link";
import FormCard from "@/components/FormCard";
import { FORMS_ENABLED } from "@/lib/flags";
import LeadForm, { type LeadField } from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Heading, Section } from "@/components/Section";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sly Buford about investing, consulting, speaking, press or selling your business.",
};

const options = [
  {
    title: "Invest With Sly",
    text: FORMS_ENABLED
      ? "Interested in a future opportunity as an accredited investor? Fill out the investor form and I will be in touch."
      : "Interested in a future opportunity as an accredited investor? Send me an email and I will be in touch.",
    link: "Investor Inquiry",
    href: "/invest",
  },
  {
    title: "Consulting & Speaking",
    text: "Request a strategy call or check my availability for your event.",
    link: "See Services",
    href: "/services",
  },
  {
    title: "Press & Media",
    text: "For interviews, media opportunities and my official bio.",
    link: "Media Kit",
    href: "/media?tab=kit",
  },
  {
    title: "Selling Your Business",
    text: "Tenth Street Equity is the firm that buys businesses. See what it looks for.",
    link: "See the Criteria",
    href: links.equityCriteria,
  },
  {
    title: "Tenth Street Group",
    text: "The parent company of Tenth Street Equity and four operating companies.",
    link: "Explore the Company",
    href: "/company",
  },
  {
    title: "General Inquiry",
    text: FORMS_ENABLED
      ? "If nothing above fits, use the form and I will point you in the right direction."
      : "If nothing above fits, send me an email and I will point you in the right direction.",
  },
];

const fields: LeadField[] = [
  { key: "Phone", label: "Phone", type: "tel", autoComplete: "tel" },
  {
    key: "How can I help you?",
    label: "How can I help you?",
    type: "select",
    required: true,
    options: [
      "I want to invest with Sly",
      "I'm interested in consulting or advisory",
      "I want to book Sly to speak",
      "Press or media inquiry",
      "I want to sell my business",
      "General inquiry",
    ],
  },
  { key: "Message", label: "Message", type: "textarea", required: true, placeholder: "How can I help?" },
];

const linkClass =
  "mt-4 inline-block text-sm font-semibold uppercase tracking-[0.1em] text-brand-dark underline-offset-4 hover:underline";

export default function ContactPage() {
  return (
    <>
      <PageHero
        background="rooftop"
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <em className="accent">connect</em>
          </>
        }
        text="Pick the option that fits, or send me a message."
      />

      <Section tone="muted">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading eyebrow="How Can I Help?">
              Get in <em className="accent">touch</em>
            </Heading>
            <ul className="mt-10 divide-y divide-neutral-300 border-y border-neutral-300">
              {options.map((option) => (
                <li key={option.title} className="py-7">
                  <h3 className="text-xl font-bold tracking-tight text-black">{option.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-neutral-700">{option.text}</p>
                  {option.href &&
                    (option.href.startsWith("http") ? (
                      <a href={option.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {option.link} <span aria-hidden="true">→</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={option.href} className={linkClass}>
                        {option.link} <span aria-hidden="true">→</span>
                      </Link>
                    ))}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FormCard
              id="contact-form"
              title="Send a Message"
              text={
                FORMS_ENABLED
                  ? "Fill out the form and I or someone from my team will get back to you."
                  : "Send an email and I or someone from my team will get back to you."
              }
            >
              <LeadForm
                form="contact"
                fields={fields}
                button="Send Message"
                success="Thank you. Your message is on its way and we will be in touch shortly."
                error="Something went wrong and your message was not sent. Please try again."
              />
            </FormCard>
          </div>
        </div>
      </Section>
    </>
  );
}
