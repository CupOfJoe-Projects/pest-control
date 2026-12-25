import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { CtaBlock } from "@/components/site/cta-block";
import { pestDetails } from "@/content/pest-details";
import { pests } from "@/content/pests";
import { pricesForPest } from "@/content/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  topic: "Pests We Treat in Polk County, FL",
  description:
    "Ants, roaches, rats, termites, mosquitoes, bats, and more. See photos, signs, and prices for the pests we treat around Lakeland, Bartow, and Winter Haven.",
  path: "/pests",
});

/** "From $199" or "Free quote", from the pest's first coupon. */
function priceLabel(slug: string) {
  const headline = pricesForPest(slug)[0]?.headline;
  if (!headline) return "Free quote";
  if (headline.amount === "FREE") return `Free ${headline.label.split(" ").pop()}`;
  return [headline.prefix, headline.amount].filter(Boolean).join(" ");
}

export default function PestsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Pests" }]}
        eyebrow="What's bugging you?"
        title="Pests we treat in Polk County"
        intro={<p>Pick your pest to see what it looks like, what it costs to treat, and how to keep it out.</p>}
        showCtas={false}
      />
      <Section labelledBy="all-pests-title">
        <h2 id="all-pests-title" className="sr-only">
          All pests
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {pests.map((pest) => {
            const { photo } = pestDetails[pest.slug];
            return (
              <li key={pest.slug}>
                <Link
                  href={`/pests/${pest.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-green/40 hover:shadow-md"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 24rem, 50vw"
                    placeholder="blur"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="flex flex-1 flex-col p-3 sm:p-5">
                    <span className="font-heading text-lg leading-tight font-bold text-ink group-hover:underline sm:text-2xl">
                      {pest.name}
                    </span>
                    <span className="mt-1.5 hidden text-muted-ink sm:block">{pest.short}</span>
                    <span className="mt-auto pt-2 font-semibold text-green">{priceLabel(pest.slug)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
      <CtaBlock title="Not sure what you are looking at?" text="Send a photo through our text line or give us a call. We will tell you what it is." />
    </>
  );
}
