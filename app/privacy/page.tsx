import type { Metadata } from "next";
import Link from "next/link";
import { AttorneyNote, DraftLabel } from "@/components/Draft";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How slybuford.com collects, uses and shares the information you send through its forms.",
};

const sections: { title: string; body: (string | string[])[] }[] = [
  {
    title: "Who we are",
    body: [
      "This website, slybuford.com, is the personal website of Sly Buford and is operated by Tenth Street Group, based in Boca Raton, Florida. In this policy, \"we\" and \"us\" mean Sly Buford and Tenth Street Group.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "We collect only what you choose to send us through a form on this website:",
      [
        "Newsletter and book waitlist: your email address.",
        "Contact form: your name, email address, phone number if you give one, the topic you choose and your message.",
        "Invest form: your name, email address, phone number if you give one, whether you are an accredited investor, an investment range if you choose one, and your message.",
        "Consulting, speaking and media forms: your name, email address, phone number if you give one, any company, organization, outlet, event date or deadline you enter, and your message.",
      ],
      "With each form we also record which form you used, the page it was sent from, the date and time, and whether you asked to receive email updates.",
      "Like most websites, our hosting provider automatically processes technical information such as your IP address and browser type in order to deliver the site and keep it secure. We use your IP address briefly to limit spam form submissions.",
      "This website does not use advertising cookies or third-party analytics trackers.",
    ],
  },
  {
    title: "How we use it",
    body: [
      [
        "To reply to your message or request.",
        "To send you email updates, if you signed up for the newsletter or book waitlist, or ticked the \"Send me updates\" box on another form.",
        "To keep a record of inquiries and follow up on them.",
        "To protect the website and its forms from spam and abuse.",
      ],
      "If you send a form without ticking the \"Send me updates\" box, we keep your details so we can respond to you, but we do not add you to our email updates.",
      "We do not sell your personal information.",
    ],
  },
  {
    title: "Where it goes",
    body: [
      "We use these service providers to run the website and handle form submissions. Each processes your information on our behalf:",
      [
        "Mailchimp (Intuit): stores your contact details and, if you opted in, sends our email updates.",
        "Pipedrive: our customer relationship system, where your inquiry and the details you entered are stored so we can follow up.",
        "Vercel: hosts this website and processes form submissions and technical logs.",
      ],
      "We may also share information when required by law.",
    ],
  },
  {
    title: "Your choices",
    body: [
      [
        "Unsubscribe: every email update has an unsubscribe link at the bottom.",
        "Access, correction or deletion: send a request through the contact form and we will respond.",
      ],
    ],
  },
  {
    title: "Children",
    body: ["This website is not directed to children, and we do not knowingly collect information from children under 13."],
  },
  {
    title: "Changes",
    body: ["We may update this policy. When we do, we will change the date at the top of this page."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title={
          <>
            Privacy <em className="accent">Policy</em>
          </>
        }
        text="How this website collects, uses and shares the information you send through its forms."
      />
      <Section>
        <div className="max-w-3xl">
          <DraftLabel>Draft - for attorney review. Not final.</DraftLabel>
          <p className="mt-5 text-base text-neutral-700">Effective date: [to be set when approved]</p>

          {sections.map((section) => (
            <div key={section.title} className="mt-12">
              <h2 className="text-2xl font-bold tracking-tight text-black">{section.title}</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-neutral-800">
                {section.body.map((block, index) =>
                  Array.isArray(block) ? (
                    <ul key={index} className="list-disc space-y-2 pl-6">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={index}>{block}</p>
                  ),
                )}
              </div>
            </div>
          ))}

          <div className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight text-black">Contact</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-800">
              Questions about this policy or your information? Use the{" "}
              <Link href="/contact" className="font-semibold text-brand-dark underline underline-offset-4">
                contact form
              </Link>
              .
            </p>
          </div>

          <div className="mt-12 space-y-3">
            <AttorneyNote>
              confirm the legal entity that operates this website and is responsible
              for this policy, and whether a mailing address must be shown.
            </AttorneyNote>
            <AttorneyNote>
              add how long form submissions are kept in Mailchimp and Pipedrive.
            </AttorneyNote>
            <AttorneyNote>
              add any state or international terms that apply, such as California or
              European privacy rights, and confirm the wording on children.
            </AttorneyNote>
          </div>
        </div>
      </Section>
    </>
  );
}
