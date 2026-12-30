import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { AreaMap } from "@/components/site/area-map";
import { Faq } from "@/components/site/faq";
import { PageHeader } from "@/components/site/page-header";
import { PriceTable } from "@/components/site/price-table";
import { QuoteSection } from "@/components/site/quote-form";
import { ReviewStrip } from "@/components/site/review-strip";
import { Section, SectionHeading } from "@/components/site/section";
import { getArea } from "@/content/areas";
import { lakelandDescription, lakelandFaqs, lakelandHomes, lakelandPrices, lakelandServices } from "@/content/lakeland";
import { scope } from "@/lib/pest-costs";
import { JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const area = getArea("lakeland")!;
const topic = "Pest Control in Lakeland, FL";
const description = lakelandDescription;
const path = "/areas/lakeland";

// Every price on the page, once each, for the structured data.
const shownPrices = [...new Set([...lakelandPrices, ...lakelandServices.flatMap((s) => s.prices)])];

export const metadata = pageMetadata({ topic, description, path });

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
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {lakelandServices.map((s) => (
            <li key={s.name} className="flex flex-col rounded-lg border border-line bg-white p-6 md:last:odd:col-span-2">
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-green text-cream">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <h3 className="text-2xl font-extrabold text-ink">{s.name}</h3>
              </div>
              <p className="mt-4 text-lg text-ink/85">{s.text}</p>
              <ul className="mt-4 mb-5 space-y-1">
                {s.prices.map((item) => (
                  <li key={item.id} className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-heading text-xl font-extrabold text-green tabular-nums">
                      {item.headline.prefix && `${item.headline.prefix} `}
                      {item.headline.amount}
                    </span>
                    <span className="text-muted-ink">
                      {item.name}
                      {scope(item.headline.label)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                {s.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex min-h-11 items-center gap-1 font-semibold text-green underline underline-offset-4"
                  >
                    {l.label}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ))}
              </p>
            </li>
          ))}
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
