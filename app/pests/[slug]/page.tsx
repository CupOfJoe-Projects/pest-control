import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Search, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Container, Section, SectionHeading } from "@/components/site/section";
import { CheckList } from "@/components/site/check-list";
import { PestGrid } from "@/components/site/pest-grid";
import { CtaBlock } from "@/components/site/cta-block";
import { QuoteSection } from "@/components/site/quote-form";
import { ReviewStrip } from "@/components/site/review-strip";
import { PriceSection } from "@/components/site/price-coupon";
import { CallButton, QuoteButton } from "@/components/site/cta-buttons";
import { Faq } from "@/components/site/faq";
import { areas } from "@/content/areas";
import { pestDetails, type PestPhoto } from "@/content/pest-details";
import { pricesForPest } from "@/content/pricing";
import { getPest, pests } from "@/content/pests";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { costFaq } from "@/lib/pest-costs";
import { JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return pests.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pests/[slug]">) {
  const { slug } = await params;
  const pest = getPest(slug);
  if (!pest) return {};
  const { title, description, photo } = pestDetails[pest.slug];
  return pageMetadata({
    topic: title,
    description,
    path: `/pests/${pest.slug}`,
    image: { src: photo.src.src, width: photo.src.width, height: photo.src.height, alt: photo.alt },
  });
}

/** A pest photo with its caption. Photos are AI generated, so captions stay generic. */
function Photo({ photo, sizes, preload, className }: { photo: PestPhoto; sizes: string; preload?: boolean; className?: string }) {
  return (
    <figure className={className}>
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        preload={preload}
        placeholder="blur"
        className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-lg"
      />
      <figcaption className="mt-3 text-sm text-muted-ink">{photo.caption}</figcaption>
    </figure>
  );
}

export default async function PestPage({ params }: PageProps<"/pests/[slug]">) {
  const { slug } = await params;
  const pest = getPest(slug);
  if (!pest) notFound();

  const detail = pestDetails[pest.slug];
  const prices = pricesForPest(pest.slug);
  const lower = pest.name.toLowerCase();
  const relatedServices = services.filter((s) => s.pests.includes(pest.slug));
  const otherPests = pests.filter((p) => p.slug !== pest.slug).slice(0, 8);
  // Towns that get the most calls about this pest come first.
  const towns = [...areas].sort((a, b) => Number(b.pests.includes(pest.slug)) - Number(a.pests.includes(pest.slug)));

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: detail.title,
          description: detail.description,
          path: `/pests/${pest.slug}`,
          image: detail.photo.src.src,
          prices,
        })}
      />
      <PageHeader
        crumbs={[{ label: "Pests", href: "/pests" }, { label: pest.name }]}
        eyebrow="Family owned since 1959"
        title={detail.title}
        intro={<p>{pest.short}</p>}
        asideOnPhones
        aside={<Photo photo={detail.photo} sizes="(min-width: 768px) 40vw, 100vw" preload />}
      />

      {prices.length > 0 ? (
        <PriceSection items={prices} title={`What ${pest.slug === "specialty-bugs" ? "treatment" : `${pest.singular.toLowerCase()} control`} costs`} />
      ) : (
        // For a pest with no public price. Add a coupon in content/pricing.ts and it replaces this box.
        <Container className="pt-12 sm:pt-16">
          <div className="rounded-lg border-2 border-dashed border-green/50 bg-white p-6 sm:p-9">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">Free {pest.singular.toLowerCase()} quote</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/80">
              The price depends on the size of your home and how far the problem has spread. Tell us what you are seeing
              and we will give you a price before we treat anything. No contract.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <QuoteButton label={`Get My ${pest.singular} Quote`} />
              <CallButton />
            </div>
          </div>
        </Container>
      )}

      <Section labelledBy="stats-title" className="bg-green text-cream">
        <SectionHeading id="stats-title" title={pest.slug === "specialty-bugs" ? "By the numbers" : `${pest.name} by the numbers`} tone="light" />
        <dl className={cn("mt-10 grid gap-8 sm:grid-cols-2", detail.stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {detail.stats.map((s) => (
            <div key={s.label} className="flex flex-col border-t border-cream/25 pt-4">
              <dt className="order-2 mt-2 text-lg text-cream/85">{s.label}</dt>
              <dd className="font-heading text-[2.25rem] leading-none font-extrabold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-cream/75">
          Numbers come from universities and government agencies.{" "}
          <a href="#sources" className="underline underline-offset-4 hover:text-cream">
            See the sources
          </a>
        </p>
      </Section>

      <Section labelledBy="kinds-title">
        <SectionHeading id="kinds-title" title={detail.kindsTitle} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {detail.kinds.map((k) => (
            <li key={k.name} className="rounded-lg border border-line bg-white p-6">
              <h3 className="text-2xl font-extrabold text-ink">{k.name}</h3>
              <p className="mt-2 text-lg text-ink/85">{k.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="signs-title" className="bg-white">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="signs-title" title={pest.slug === "specialty-bugs" ? "Signs to look for" : `Signs you have ${lower}`} />
            <CheckList items={pest.signs} icon={Search} className="mt-6" iconClassName="text-orange" />
          </div>
          <div>
            <SectionHeading id="florida-title" title="Why they show up in Florida" />
            <div className="mt-5 space-y-4 text-lg text-ink/85">
              {pest.florida.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="problem-title">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Photo photo={detail.scene} sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            <SectionHeading id="problem-title" title={detail.problemTitle} />
            <div className="mt-5 space-y-4 text-lg text-ink/85">
              {detail.problem.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="treat-title" className="bg-white">
        <SectionHeading id="treat-title" title={detail.treatTitle} />
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {detail.treat.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green font-heading text-lg font-extrabold text-cream"
              >
                {i + 1}
              </span>
              <p className="pt-1.5 text-lg text-ink">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <QuoteSection defaultPest={pest.name} />
      <ReviewStrip match={[pest.singular, pest.name, pest.singular.replace(/^cock/i, "")]} />

      <Section labelledBy="prevention-title">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="prevention-title" title="What you can do yourself" />
            <CheckList items={pest.prevention} icon={ShieldCheck} className="mt-6" />
          </div>
          <div className="self-start rounded-lg bg-green p-7 text-cream sm:p-9">
            <h2 className="text-3xl font-extrabold">When to call us</h2>
            <p className="mt-4 text-lg text-cream/90">{pest.whenToCall}</p>
            <a
              href={site.phoneHref}
              className="mt-6 inline-flex min-h-12 items-center gap-2 font-heading text-xl font-bold text-cream underline underline-offset-4 hover:no-underline"
            >
              <Phone aria-hidden="true" className="size-5" />
              {site.phone}
            </a>
          </div>
        </div>
      </Section>

      <Faq
        className="bg-white"
        title={pest.slug === "specialty-bugs" ? "Questions we get" : `${pest.singular} questions`}
        items={[costFaq(pest), ...detail.faqs]}
      />

      <Section labelledBy="towns-title">
        <SectionHeading
          id="towns-title"
          title="Where we work"
          intro="Our office is in Bartow and we cover all of Polk County."
        />
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {towns.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/areas/${a.slug}`}
                prefetch={false}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-white px-4 font-semibold text-ink transition hover:border-green hover:bg-green hover:text-cream"
              >
                <span aria-hidden="true" className="size-2 rounded-full bg-orange" />
                Pest control in {a.name}
              </Link>
            </li>
          ))}
        </ul>
        {relatedServices.length > 0 && (
          <p className="mt-8 text-lg text-ink">
            <span className="font-semibold">Related services: </span>
            {relatedServices.map((s, i) => (
              <span key={s.slug}>
                {i > 0 && ", "}
                <Link href={`/services/${s.slug}`} className="font-semibold text-green underline underline-offset-4">
                  {s.name}
                </Link>
              </span>
            ))}
          </p>
        )}
      </Section>

      <CtaBlock
        className="pt-0 sm:pt-0"
        title={pest.slug === "specialty-bugs" ? "Found something strange?" : `Done dealing with ${lower}?`}
      />

      <Section labelledBy="other-pests-title" className="pt-4">
        <SectionHeading id="other-pests-title" title="Other pests we handle" />
        <PestGrid pests={otherPests} className="mt-8" />
        <div id="sources" className="mt-14 border-t border-line pt-6 text-muted-ink">
          <h2 className="font-heading text-lg font-bold text-ink">Where our numbers come from</h2>
          <ul className="mt-3 space-y-2">
            {detail.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-green">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
