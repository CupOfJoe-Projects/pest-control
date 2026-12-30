import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { CheckList } from "@/components/site/check-list";
import { Faq } from "@/components/site/faq";
import { PageHeader } from "@/components/site/page-header";
import { PestFigure } from "@/components/site/pest-photo";
import { PriceActionButton } from "@/components/site/price-action";
import { PriceCoupon } from "@/components/site/price-coupon";
import { QuoteSection } from "@/components/site/quote-form";
import { Section, SectionHeading } from "@/components/site/section";
import {
  LAKELAND_RODENT_PATH,
  lakelandRodentJobs,
  ratPrice,
  rodentEntry,
  rodentFaqs,
  rodentIntro,
  rodentKinds,
  rodentSigns,
  rodentSource,
  rodentSteps, lakelandRodentTitle } from "@/content/lakeland";
import { pestDetails } from "@/content/pest-details";
import { JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const topic = "Rodent Control in Lakeland, FL";
const description =
  "Rats or mice in your Lakeland home? Family owned since 1959. Rat control from $299, no contract, same day service if you call before 2 PM. 863-533-1294.";
const { photo, scene } = pestDetails.rats;

export const metadata = pageMetadata({
  fullTitle: lakelandRodentTitle,
  description,
  path: LAKELAND_RODENT_PATH,
  image: { src: photo.src.src, width: photo.src.width, height: photo.src.height, alt: photo.alt },
});

export default function LakelandRodentPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: topic,
          description,
          path: LAKELAND_RODENT_PATH,
          image: photo.src.src,
          area: "Lakeland, FL",
          prices: [ratPrice],
        })}
      />
      <PageHeader
        crumbs={[
          { label: "Service Areas", href: "/areas" },
          { label: "Lakeland", href: "/areas/lakeland" },
          { label: "Rodent Control" },
        ]}
        eyebrow="Family owned since 1959"
        title="Rat and Rodent Control in Lakeland, FL"
        intro={
          <div className="space-y-4">
            {rodentIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
        asideOnPhones
        aside={<PestFigure photo={photo} sizes="(min-width: 768px) 40vw, 100vw" preload />}
      />

      <Section labelledBy="signs-title">
        <SectionHeading id="signs-title" title="Signs you have rats or mice" />
        <CheckList items={rodentSigns} icon={Search} className="mt-8 max-w-3xl" iconClassName="text-orange" />
      </Section>

      <Section labelledBy="kinds-title" className="bg-white">
        <SectionHeading id="kinds-title" title="Rodents we treat" />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {rodentKinds.map((k) => (
            <li key={k.name} className="rounded-lg border border-line bg-cream p-6">
              <h3 className="text-2xl font-extrabold text-ink">{k.name}</h3>
              <p className="mt-3 text-lg text-ink/85">{k.tell}</p>
              <p className="mt-4 text-lg text-ink/85">
                <span className="font-semibold text-ink">Where they nest: </span>
                {k.nest}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg text-ink">
          Read more about{" "}
          <Link href="/pests/rats" className="font-semibold text-green underline underline-offset-4">
            rats
          </Link>{" "}
          and{" "}
          <Link href="/pests/mice" className="font-semibold text-green underline underline-offset-4">
            mice
          </Link>
          .
        </p>
      </Section>

      <Section labelledBy="entry-title">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="entry-title" title="How they get in" />
            <dl className="mt-6 space-y-5 text-lg">
              {rodentEntry.map((e) => (
                <div key={e.title}>
                  <dt className="font-heading text-xl font-bold text-ink">{e.title}</dt>
                  <dd className="mt-1 text-ink/85">{e.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-muted-ink">
              Source for the limbs and palm fruit:{" "}
              <a href={rodentSource.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-green">
                {rodentSource.name}
              </a>
            </p>
          </div>
          <PestFigure photo={scene} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </Section>

      <Section labelledBy="steps-title" className="bg-white">
        <SectionHeading id="steps-title" title="How we get rid of rats and mice" />
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {rodentSteps.map((s, i) => (
            <li key={s.title}>
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-full bg-green font-heading text-lg font-extrabold text-cream"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-ink">{s.title}</h3>
              <p className="mt-2 text-lg text-ink/85">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="price-title">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-12">
          <div>
            <PriceCoupon item={ratPrice} />
            <PriceActionButton action={ratPrice.action} service={ratPrice.name} className="mt-4" />
          </div>
          <div>
            <SectionHeading id="price-title" title="What rat control costs" />
            <div className="mt-5 max-w-2xl space-y-4 text-lg text-ink/85">
              <p>
                Rat control starts at {ratPrice.headline.amount} for homes up to 3,000 square feet, and mice are covered
                too. If your house is bigger, ask us for a quote.
              </p>
              <p>
                Sealing the entry points is separate work. Every roof is different, so we quote it after the inspection.
              </p>
              <p>
                <Link href="/pricing" className="font-semibold text-green underline underline-offset-4">
                  See our other prices
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Hidden until there is a real job in content/lakeland.ts. */}
      {lakelandRodentJobs.length > 0 && (
        <Section labelledBy="jobs-title" className="bg-white">
          <SectionHeading id="jobs-title" title="Recent Lakeland jobs" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lakelandRodentJobs.map((j) => (
              <li key={`${j.neighborhood} ${j.problem}`} className="overflow-hidden rounded-lg border border-line bg-cream">
                <Image
                  src={j.photo.src}
                  alt={j.photo.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-ink">{j.neighborhood}</h3>
                  <p className="mt-3 text-ink/85">
                    <span className="font-semibold text-ink">Problem: </span>
                    {j.problem}
                  </p>
                  <p className="mt-2 text-ink/85">
                    <span className="font-semibold text-ink">Fix: </span>
                    {j.fix}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Faq className="bg-white" title="Rodent questions" items={rodentFaqs} />
      <QuoteSection defaultPest="Rats" />
    </>
  );
}
