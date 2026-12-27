import type { Metadata } from "next";
import Image from "next/image";
import CopyButton from "@/components/CopyButton";
import FormCard from "@/components/FormCard";
import { FORMS_ENABLED } from "@/lib/flags";
import LeadForm, { type LeadField } from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Eyebrow, Section } from "@/components/Section";
import Tabs from "@/components/Tabs";
import { visiblePress as pressArticles } from "@/lib/site";

export const metadata: Metadata = {
  title: "Media",
  description:
    FORMS_ENABLED
      ? "Press coverage of Sly Buford and Tenth Street Group, plus his official bio and a media inquiry form."
      : "Press coverage of Sly Buford and Tenth Street Group, plus his official bio and how to reach him for media inquiries.",
};

const BOOK_ONE = "The Hidden Upside: Unlocking Wealth in Small Business Investing";

const shortBio = `Sly Buford is an investor, author and entrepreneur, and the Founder, Chairman & CEO of Tenth Street Group. Based in Boca Raton, Florida, Tenth Street Group is the parent company of Tenth Street Equity, the firm that buys businesses, and four operating companies in essential industries. Sly is the author of ${BOOK_ONE}.`;

const longBio = [
  "Sly Buford is an investor, author and entrepreneur. He is the Founder, Chairman & CEO of Tenth Street Group, the parent company of Tenth Street Equity and four operating companies: Tenth Street Metals, Tenth Street Building Services, Tenth Street Utility & Infrastructure and Tenth Street Plumbing & Refrigeration.",
  "Sly grew up in Lakeland, Florida. He went to Montana on a football scholarship and later transferred to Nicholls State University. After college he worked as a high school football coach and substitute teacher, then opened a small training gym, where clients in private equity, hedge funds and real estate introduced him to investing. He began in real estate with Buford Properties and Elite Capital Partners before turning to small businesses and founding Tenth Street Group.",
  `Through Tenth Street Equity, Sly buys cash-flowing small businesses and opens select opportunities to accredited investors. He applies the value investing principles of Warren Buffett and Charlie Munger to small businesses. He is the author of ${BOOK_ONE} and is writing his second book, Fund Manager Blueprint.`,
];

const headshots = [
  {
    title: "Portrait",
    preview: "/images/headshot-portrait-preview.jpg",
    file: "/downloads/sly-buford-portrait.jpg",
    alt: "Sly Buford in a black suit and tie on a white background",
    position: "object-top",
  },
  {
    title: "At work",
    preview: "/images/hero.jpg",
    file: "/downloads/sly-buford-office.jpg",
    alt: "Sly Buford working at a laptop in his office",
    position: "object-[42%_20%]",
  },
];

const fields: LeadField[] = [
  { key: "Phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "Outlet or publication", label: "Outlet or Publication", type: "text", autoComplete: "organization" },
  { key: "Deadline", label: "Deadline", type: "text", placeholder: "If you have one" },
  {
    key: "Message",
    label: "Message",
    type: "textarea",
    required: true,
    placeholder: "Tell me about your media opportunity.",
  },
];

function Press() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {pressArticles.map((article) => (
        <li key={article.href}>
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col overflow-hidden rounded-sm border border-neutral-700 bg-neutral-950 transition-colors hover:border-brand"
          >
            <figure className="relative">
              <Image
                src={article.image}
                alt={article.imageAlt}
                width={1200}
                height={800}
                sizes="(min-width: 1280px) 570px, (min-width: 768px) 46vw, 92vw"
                className="aspect-[3/2] w-full bg-neutral-900 object-cover"
              />
              {article.credit && (
                <figcaption className="absolute bottom-0 right-0 bg-black/75 px-3 py-1.5 text-xs text-white">
                  {article.credit}
                </figcaption>
              )}
            </figure>
            <div className="flex flex-1 flex-col p-8 md:p-10">
              <p className="eyebrow text-brand">{article.outlet}</p>
              <p className="mt-2 text-base text-neutral-300">{article.date}</p>
              <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-white">
                {article.headline}
              </h2>
              <span className="mt-auto pt-8 text-sm font-semibold uppercase tracking-[0.1em] text-white group-hover:text-brand">
                Read Article <span aria-hidden="true">→</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

function MediaKit() {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
      <div className="space-y-14">
        <div>
          <Eyebrow dark>Biography</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
            Official <em className="accent">bio</em>
          </h2>

          <div className="mt-8 rounded-sm border border-neutral-700 bg-neutral-950 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-white">Short Bio</h3>
              <CopyButton text={shortBio} label="short bio" />
            </div>
            <p className="mt-5 text-lg leading-relaxed text-neutral-200">
              Sly Buford is an investor, author and entrepreneur, and the Founder,
              Chairman &amp; CEO of Tenth Street Group. Based in Boca Raton, Florida,
              Tenth Street Group is the parent company of Tenth Street Equity, the firm
              that buys businesses, and four operating companies in essential
              industries. Sly is the author of <em>{BOOK_ONE}</em>.
            </p>
          </div>

          <div className="mt-6 rounded-sm border border-neutral-700 bg-neutral-950 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-white">Long Bio</h3>
              <CopyButton text={longBio.join("\n\n")} label="long bio" />
            </div>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-neutral-200">
              <p>{longBio[0]}</p>
              <p>{longBio[1]}</p>
              <p>
                Through Tenth Street Equity, Sly buys cash-flowing small businesses and
                opens select opportunities to accredited investors. He applies the
                value investing principles of Warren Buffett and Charlie Munger to
                small businesses. He is the author of <em>{BOOK_ONE}</em> and is writing
                his second book, <em>Fund Manager Blueprint</em>.
              </p>
            </div>
          </div>
        </div>

        <div>
          <Eyebrow dark>Headshots</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
            Download <em className="accent">photos</em>
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {headshots.map((photo) => (
              <li key={photo.file} className="rounded-sm border border-neutral-700 bg-neutral-950 p-4">
                <Image
                  src={photo.preview}
                  alt={photo.alt}
                  width={800}
                  height={800}
                  sizes="(min-width: 640px) 280px, 90vw"
                  className={`aspect-square w-full rounded-sm bg-white object-cover ${photo.position}`}
                />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">{photo.title}</h3>
                  <a
                    href={photo.file}
                    download
                    className="rounded-sm border border-white/60 px-4 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
                  >
                    Download<span className="sr-only"> {photo.title} photo</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <FormCard
          id="media-form"
          title={
            <>
              Media &amp; press <em className="accent">inquiries</em>
            </>
          }
          text="For interviews, media opportunities and anything else press-related."
        >
          <LeadForm
            form="media"
            fields={fields}
            button="Submit Inquiry"
            success="Thank you. Your inquiry is on its way and I will be in touch shortly."
            error="Something went wrong and your inquiry was not sent. Please try again."
          />
        </FormCard>
      </div>
    </div>
  );
}

export default function MediaPage() {
  return (
    <>
      <PageHero
        background="officeWide"
        eyebrow="Media"
        title={
          <>
            Press &amp; <em className="accent">Media Kit</em>
          </>
        }
        text={
          FORMS_ENABLED
            ? "Press coverage, my official bio and a form for interview and media requests."
            : "Press coverage, my official bio and an email address for interview and media requests."
        }
      />
      <Section tone="black" className="border-t border-neutral-800">
        <Tabs
          tone="dark"
          tabs={[
            { id: "press", label: "Press", content: <Press /> },
            { id: "kit", label: "Media Kit", content: <MediaKit /> },
          ]}
        />
      </Section>
    </>
  );
}
