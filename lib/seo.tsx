import type { Metadata } from "next";
import { articlePath, type Article } from "@/content/articles";
import { GOOGLE_RATING, site } from "@/content/site";
import { areas } from "@/content/areas";
import type { PriceItem } from "@/content/pricing";
import { services } from "@/content/services";

/**
 * Title pattern: "[Topic] | McDonald Exterminators | Polk County, FL". A topic
 * that already names the place ("... in Lakeland, FL") does not repeat it.
 */
export function pageTitle(topic: string) {
  if (/\bFL\b/.test(topic)) return `${topic} | ${site.name}`;
  return `${topic} | ${site.name} | ${site.region}`;
}

/**
 * The site wide share picture, made by app/opengraph-image.tsx. Next.js only adds
 * that file to the homepage once a page sets its own social tags, so every page names it.
 */
const defaultShareImage = {
  src: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}. ${site.tagline} Pest control in Polk County since 1959.`,
};

export function pageMetadata({
  description,
  path,
  image = defaultShareImage,
  article,
  ...name
}: ({ topic: string } | { /** The whole title, skipping the pattern. For titles written to fit on their own: homepage, Lakeland pages, articles. */ fullTitle: string }) & {
  description: string;
  path: string;
  /** Picture for shared links. Leave out to use the site wide one. */
  image?: { src: string; width: number; height: number; alt: string };
  /** Only for articles: who wrote it and when. */
  article?: { author: string; published: string; updated?: string };
}): Metadata {
  const title = "fullTitle" in name ? name.fullTitle : pageTitle(name.topic);
  return {
    title: { absolute: title },
    description,
    ...(article && { authors: [{ name: article.author }] }),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      ...(article
        ? { type: "article", publishedTime: article.published, modifiedTime: article.updated ?? article.published, authors: [article.author] }
        : { type: "website" }),
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
  };
}

/** The Bartow office. The only address we have, so it is the one on every page. */
const officeAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.state,
  postalCode: site.address.zip,
  addressCountry: "US",
};

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: "+1-863-533-1294",
    email: site.email,
    foundingDate: String(site.foundingYear),
    foundingLocation: { "@type": "Place", name: `${site.foundingCity}, FL` },
    description: `Family owned pest control serving Polk County, Florida since ${site.foundingYear}.`,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/brand/logo.png`,
    hasMap: site.googleBusiness,
    sameAs: [site.googleBusiness, site.social.facebook, site.social.instagram, site.social.linkedin],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    address: officeAddress,
    areaServed: [
      ...areas.map((a) => ({ "@type": "City", name: `${a.name}, FL` })),
      { "@type": "AdministrativeArea", name: "Polk County, FL" },
    ],
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
    })),
    // Controlled by GOOGLE_RATING in content/site.ts.
    ...(GOOGLE_RATING && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: GOOGLE_RATING.value,
        reviewCount: GOOGLE_RATING.count,
        bestRating: 5,
      },
    }),
  };
}

/** The "Home > Pests > Ants" trail. `crumbs` leaves out Home, and the last one is the current page. */
export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href && { item: `${site.url}${c.href}` }),
    })),
  };
}

/** One service, who provides it, where, and the prices shown on that page. */
export function serviceJsonLd({
  name,
  description,
  path,
  image,
  area = "Polk County, FL",
  prices = [],
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
  area?: string;
  prices?: PriceItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    ...(image && { image: `${site.url}${image}` }),
    areaServed: area,
    provider: { "@type": "LocalBusiness", "@id": `${site.url}/#business`, name: site.name, telephone: "+1-863-533-1294", address: officeAddress },
    ...(prices.length > 0 && {
      offers: prices.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: [p.headline.prefix, p.headline.amount, p.headline.label.toLowerCase()].filter(Boolean).join(" "),
        price: p.price ?? 0,
        priceCurrency: "USD",
        url: `${site.url}${path}`,
      })),
    }),
  };
}

/** An article: who wrote it, when, and who published it. */
export function articleJsonLd(a: Article) {
  const url = `${site.url}${articlePath(a)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    image: [a.shareImage.src, a.photo.src].map((i) => `${site.url}${i.src}`),
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    author: { "@type": "Person", name: a.author, url: `${site.url}/about`, worksFor: { "@id": `${site.url}/#business` } },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/brand/logo.png` },
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
