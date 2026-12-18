import type { Metadata } from "next";

// The address Google should treat as the real site (the other vercel.app aliases point here via canonical tags).
// Set NEXT_PUBLIC_SITE_URL on Vercel when a custom domain is added.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://global-guidelines.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Global Guidelines Consultancy";
export const DEFAULT_DESCRIPTION =
  "Education consultancy in Putalisadak, Kathmandu for study in the USA, UK, Australia, New Zealand, Canada and Europe: admissions, visas and IELTS/PTE prep.";

// Branded 1200x630 picture made by app/opengraph-image.tsx
export const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Global Guidelines Consultancy" };

/** Title, description, canonical address and share-preview text for one page. */
export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_US", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Safe JSON for a <script type="application/ld+json"> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "Global Guidelines Consultancy and Visa Services Pvt. Ltd.",
  alternateName: "Global Guidelines",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/opengraph-image`,
  description: DEFAULT_DESCRIPTION,
  telephone: "+977-1-4525327",
  email: "info@globalguidelines.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Brihaspati Sadan (3rd Floor), Putalisadak",
    addressLocality: "Kathmandu",
    addressRegion: "Bagmati",
    addressCountry: "NP",
  },
  areaServed: "Nepal",
  sameAs: [
    "https://www.facebook.com/globalguidelinesnepal",
    "https://www.instagram.com/globalguidelines/",
    "https://www.tiktok.com/@globalguidelinesnepal",
  ],
};
