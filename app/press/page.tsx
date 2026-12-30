import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, BookOpen, Newspaper } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaBlock } from "@/components/site/cta-block";
import { articlePath, articles } from "@/content/articles";
import { formatPressDate, pressItems } from "@/content/press";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  topic: "Blog and Press",
  description:
    "Articles from our techs on pests and prices in Polk County, plus our VoyageTampa interview and Best Pest Control Company in Bartow award.",
  path: "/press",
});

export default function PressPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Press" }]}
        title="Blog and press"
        intro={
          <>
            <p>Advice from the people who do the work, plus stories and awards about our team.</p>
            <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-3">
              {[
                { href: "#blog", label: "Blog", icon: BookOpen },
                { href: "#press", label: "Press", icon: Newspaper },
              ].map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-green px-6 text-lg font-semibold text-green transition hover:bg-green hover:text-cream"
                >
                  <Icon aria-hidden="true" className="size-5" />
                  {label}
                </a>
              ))}
            </nav>
          </>
        }
        showCtas={false}
      />

      <Section id="blog" labelledBy="articles-title" className="scroll-mt-20 bg-white py-12 md:py-16">
        <SectionHeading id="articles-title" title="Blog" />
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <li key={a.slug} className="md:only:col-span-2">
              <Link
                href={articlePath(a)}
                className="group grid h-full overflow-hidden rounded-[20px] border border-line bg-cream transition hover:border-green sm:grid-cols-[14rem_1fr]"
              >
                <span className="relative aspect-[4/3] sm:aspect-auto sm:min-h-56">
                  <Image
                    src={a.photo.src}
                    alt={a.photo.alt}
                    fill
                    sizes="(min-width: 640px) 14rem, 100vw"
                    placeholder="blur"
                    className="object-cover object-[80%_50%]"
                  />
                </span>
                <span className="flex flex-col p-6 sm:p-8">
                  <span className="text-sm text-muted-ink">
                    {a.author}, <time dateTime={a.published}>{formatPressDate(a.published)}</time>
                  </span>
                  <h3 className="mt-2 text-2xl leading-tight font-extrabold text-ink sm:text-3xl">{a.title}</h3>
                  <span className="mt-3 text-lg text-ink/80">{a.description}</span>
                  <span className="mt-4 inline-flex items-center gap-1 font-semibold text-green underline-offset-4 group-hover:underline">
                    Read the article
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="press" labelledBy="press-list-title" className="scroll-mt-20 bg-cream">
        <SectionHeading id="press-list-title" title="Press" />
        <ul className="mt-8 space-y-8">
          {pressItems.map((item) => {
            const KindIcon = item.kind === "award" ? Award : Newspaper;
            const date = formatPressDate(item.date);
            return (
              <li key={item.id}>
                <article
                  aria-labelledby={`press-${item.id}`}
                  className="grid overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_60px_-32px_rgba(20,42,29,0.35)] md:grid-cols-[minmax(0,22rem)_1fr]"
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] md:aspect-auto md:min-h-80",
                      item.image.fit === "contain" && "flex items-center justify-center bg-green-dark p-10",
                    )}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      sizes="(min-width: 768px) 22rem, 100vw"
                      placeholder={item.image.fit === "cover" ? "blur" : "empty"}
                      className={cn(
                        item.image.fit === "cover"
                          ? "absolute inset-0 size-full object-cover object-top"
                          : "h-auto w-full max-w-64",
                      )}
                    />
                  </div>
                  <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-muted-ink">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-soft px-3 py-1 text-green">
                        <KindIcon aria-hidden="true" className="size-4" />
                        {item.kind === "award" ? "Award" : "Feature"}
                      </span>
                      <span>{item.source}</span>
                      {date && (
                        <time dateTime={item.date} className="font-normal">
                          {date}
                        </time>
                      )}
                    </p>
                    <h3
                      id={`press-${item.id}`}
                      className="mt-4 text-[1.75rem] leading-tight font-extrabold text-ink md:text-[2.25rem]"
                    >
                      {item.title}
                    </h3>
                    <p className="mt-4 text-lg text-ink/80">{item.summary}</p>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-lg bg-green px-5 font-semibold text-cream transition hover:bg-green-dark"
                      >
                        {item.linkLabel ?? "Read the story"}
                        <ArrowUpRight aria-hidden="true" className="size-5" />
                        <span className="sr-only">(opens on {item.source})</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBlock text={`Local, family owned, and here since ${site.foundingYear}. Call now or ask for a free quote.`} />
    </>
  );
}
