import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AreaMap } from "@/components/site/area-map";
import { Faq } from "@/components/site/faq";
import { PageHeader } from "@/components/site/page-header";
import { PriceTable } from "@/components/site/price-table";
import { QuoteSection } from "@/components/site/quote-form";
import { ReviewStrip } from "@/components/site/review-strip";
import { Section, SectionHeading } from "@/components/site/section";
import { getArea } from "@/content/areas";
import { lakelandDescription, lakelandFaqs, lakelandHomes, lakelandPrices, lakelandServices, lakelandTitle, type LocalService } from "@/content/lakeland";
import { pestDetails, type PestPhoto } from "@/content/pest-details";
import { scope, shortPrice } from "@/lib/pest-costs";
import { JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const area = getArea("lakeland")!;
const topic = "Pest Control in Lakeland, FL";
const description = lakelandDescription;
const path = "/areas/lakeland";

// Every price on the page, once each, for the structured data.
const shownPrices = [...new Set([...lakelandPrices, ...lakelandServices.flatMap((s) => s.prices)])];

export const metadata = pageMetadata({ fullTitle: lakelandTitle, description, path });

export default function LakelandPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: topic, description, path, area: "Lakeland, FL", prices: shownPrices })} />
      <PageHeader
        crumbs={[{ label: "Service Areas", href: "/areas" }, { label: area.name }]}
        eyebrow={area.blurb}
        title={topic}
        intro={
          <div className="space-y-4">
            {area.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
        aside={
          <div className="rounded-lg border border-line bg-white p-3">
            <AreaMap activeSlug={area.slug} />
          </div>
        }
      />

      <Section labelledBy="local-services-title">
        <SectionHeading id="local-services-title" title="Lakeland exterminator services" />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {lakelandServices.map((s) =>
            s.pest ? <PestCard key={s.name} service={s} photo={pestDetails[s.pest].photo} /> : <PlainCard key={s.name} service={s} />,
          )}
        </ul>
      </Section>

      <Section labelledBy="homes-title" className="bg-white">
        <SectionHeading id="homes-title" title="Common pest problems in Lakeland homes" intro="What we find depends a lot on when the house was built." />
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-16">
          {lakelandHomes.map((h) => (
            <div key={h.title}>
              <h3 className="text-3xl font-extrabold text-ink">{h.title}</h3>
              <div className="mt-4 space-y-4 text-lg text-ink/85">
                {h.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="prices-title">
        <SectionHeading
          id="prices-title"
          title="What pest control costs in Lakeland"
          intro="One time prices, no monthly fees. Quarterly is the price of the first visit. A bigger house or yard can cost more, and you will know before we start."
        />
        <PriceTable items={lakelandPrices} className="mt-8 bg-white" />
        <p className="mt-5">
          <Link href="/pricing" className="font-semibold text-green underline underline-offset-4">
            See every price and what it includes
          </Link>
        </p>
        <p className="mt-3">
          <Link href="/press/pest-control-cost-lakeland-fl" className="font-semibold text-green underline underline-offset-4">
            Read what makes a Lakeland pest job cost more
          </Link>
        </p>
      </Section>

      <ReviewStrip match={["Lakeland"]} />
      <Faq title="Lakeland questions" items={lakelandFaqs} />
      <QuoteSection />
    </>
  );
}

/** One price for the small phone card. With two coupons it is "From" and the lower one, so neither pest is underquoted. */
function phonePrice({ prices }: LocalService) {
  if (prices.length === 1) return shortPrice(prices[0]);
  const dollars = prices.map((p) => Number(p.headline.amount.replace(/[^0-9.]/g, "")));
  return `From $${Math.min(...dollars)}`;
}

/** Photo card. The link covers the whole card. Phones show two across, so the text and price names wait for wider screens. */
function PestCard({ service, photo }: { service: LocalService; photo: PestPhoto }) {
  const [link] = service.links;
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:border-green/40 hover:shadow-md">
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes="(min-width: 1024px) 24rem, 50vw"
        placeholder="blur"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-lg leading-tight font-bold text-ink sm:text-2xl">{service.name}</h3>
        <p className="mt-2 hidden text-ink/85 sm:block">{service.text}</p>
        <p className="mt-1 font-semibold text-green sm:hidden">{phonePrice(service)}</p>
        <ul className="mt-3 mb-3 hidden space-y-1 sm:block">
          {service.prices.map((item) => (
            <li key={item.id} className="text-muted-ink">
              <span className="font-bold text-green tabular-nums">{shortPrice(item)}</span>
              {item.headline.amount !== "FREE" && ` ${item.name}${scope(item.headline.label)}`}
            </li>
          ))}
        </ul>
        <Link
          href={link.href}
          className="mt-auto pt-2 text-sm font-semibold text-green underline underline-offset-4 after:absolute after:inset-0 sm:text-base"
        >
          {link.label}
        </Link>
      </div>
    </li>
  );
}

/** Work that is not about one pest, so there is no photo. Fills the rest of the last row. */
function PlainCard({ service }: { service: LocalService }) {
  return (
    <li className="col-span-2 flex flex-col justify-center rounded-lg bg-green p-6 text-cream sm:p-8">
      <h3 className="text-2xl font-bold sm:text-3xl">{service.name}</h3>
      <p className="mt-3 text-lg text-cream/90">{service.text}</p>
      <p className="mt-3 text-lg font-bold">{service.prices.map(shortPrice).join(", ")}</p>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {service.links.map((l) => (
          <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">
            {l.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ))}
      </p>
    </li>
  );
}
