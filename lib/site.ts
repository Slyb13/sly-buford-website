/** Site-wide links and lists. Nothing here is a secret. */

export const SITE_URL = "https://www.slybuford.com";

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Invest", href: "/invest" },
  { label: "Company", href: "/company" },
  { label: "Services", href: "/services" },
  { label: "Books", href: "/books" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

/** Footer order. `icon` names a mark in components/SocialIcon.tsx. */
export const socialLinks = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/slybufordfan" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/sly-buford/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/slybuford/" },
  { label: "X", icon: "x", href: "https://x.com/sly_buford" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@slybuford" },
] as const;

export const links = {
  amazon:
    "https://www.amazon.com/Hidden-Upside-Unlocking-Business-Investing/dp/B0FGSD69RT/",
  bookSite: "https://www.thehiddenupsidebook.com/",
  equity: "https://www.tenthstreetequity.com/",
  equityCriteria: "https://www.tenthstreetequity.com/criteria",
};

/**
 * White logos for the home page strip. `width` and `height` are the file's
 * pixel size. `display` is the height in px on desktop, set per logo so the
 * four carry the same visual weight.
 */
export const asSeenIn = [
  {
    name: "South Florida Business Journal",
    src: "/images/press/south-florida-business-journal.png",
    width: 600,
    height: 141,
    display: 36,
  },
  {
    name: "Business Observer",
    src: "/images/press/business-observer.png",
    width: 600,
    height: 185,
    display: 38,
  },
  {
    name: "The Ledger",
    src: "/images/press/the-ledger.png",
    width: 600,
    height: 116,
    display: 34,
  },
  {
    name: "Yahoo Finance",
    src: "/images/press/yahoo-finance.png",
    width: 600,
    height: 220,
    display: 42,
  },
];

/**
 * Newest first. `confirmed` is false until Sly has checked the link.
 * `image` is a 1200x800 cover. `credit` is the photo credit that the cover
 * carried before it was cropped; it shows as a caption on the card.
 */
export const pressArticles = [
  {
    outlet: "Business Observer",
    date: "Oct 23, 2023",
    headline:
      "Tampa Bay business brokers: Selling a business not as easy as it sounds",
    text: "Sly talks about the small businesses that large private equity firms tend to ignore, and why finding the right buyer is hard.",
    href: "https://www.businessobserverfl.com/news/2023/oct/23/selling-business-florida-not-as-easy-as-it-sounds/",
    image: "/images/press/covers/business-observer.jpg",
    imageAlt: "A man in a white shirt standing in front of an arched window",
    credit: "",
    confirmed: true,
  },
  {
    outlet: "South Florida Business Journal",
    date: "Sep 2, 2022",
    headline: "Small Businesses a Hot Commodity",
    text: "Sly shares his view on buying small and mid-sized businesses.",
    href: "https://www.bizjournals.com/southflorida/news/2022/09/02/cover-story-buyers-clamor-for-family-owned-biz.html",
    image: "/images/press/covers/south-florida-business-journal.jpg",
    imageAlt: "A man standing at the counter of a sandwich shop",
    credit: "Image: South Florida Business Journal",
    confirmed: true,
  },
  {
    outlet: "The Business Journals",
    date: "Jul 5, 2022",
    headline:
      "Thinking of buying or selling a business? Here are some tips from experts.",
    text: "Sly shares tips on buying and selling businesses.",
    href: "https://www.bizjournals.com/bizjournals/news/2022/07/05/buying-selling-business-owners-tips-what-to-know.html",
    image: "/images/press/covers/business-journals.jpg",
    imageAlt: "Hands holding a yellow sign that reads Business for Sale",
    credit: "Image: Kirby Hamilton",
    confirmed: true,
  },
  {
    outlet: "The Ledger",
    date: "Jun 1, 2022",
    headline:
      "Private equity firm started by Lakelander offers $1 million toward local economic growth",
    text: "A profile of Sly and his plan to invest in businesses in his hometown of Lakeland.",
    href: "https://www.theledger.com/story/business/2022/06/01/private-equity-firm-started-lakelander-offers-1-million-toward-local-economic-growth/9804423002/",
    image: "/images/press/covers/the-ledger.jpg",
    imageAlt:
      "Two men leaning on a fence in front of a high school stadium scoreboard",
    credit: "",
    confirmed: true,
  },
];

/** Only articles whose link has been opened and checked are shown. */
export const visiblePress = pressArticles.filter((article) => article.confirmed);

export const operatingCompanies = [
  {
    name: "Tenth Street Metals",
    tag: "Metal Services",
    text: "Metal fabrication and metal services.",
  },
  {
    name: "Tenth Street Building Services",
    tag: "Building Services",
    text: "The trades and services that keep buildings running.",
  },
  {
    name: "Tenth Street Utility & Infrastructure",
    tag: "Utility & Infrastructure",
    text: "Services that build and maintain utility and infrastructure systems.",
  },
  {
    name: "Tenth Street Plumbing & Refrigeration",
    tag: "Plumbing & Refrigeration",
    text: "Plumbing and refrigeration services.",
  },
];

export const targets = [
  { figure: "$1B", label: "Target AUM" },
  { figure: "$500M", label: "Target Capital Raised" },
  { figure: "1,000+", label: "Target Employees" },
];

export const TARGETS_NOTE = "These are long-term targets, not current results.";

/**
 * Public address shown in place of the forms while FORMS_ENABLED is false
 * (see lib/flags.ts).
 */
export const CONTACT_EMAIL = "info@tenthstreetgroup.com";
