import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/site/article-body";
import { CtaBlock } from "@/components/site/cta-block";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { articlePath, articles, getArticle } from "@/content/articles";
import { formatPressDate } from "@/content/press";
import { team } from "@/content/team";
import { articleJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/press/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const { src, alt } = article.shareImage;
  return pageMetadata({
    fullTitle: article.title,
    description: article.description,
    path: articlePath(article),
    image: { src: src.src, width: src.width, height: src.height, alt },
    article: { author: article.author, published: article.published, updated: article.updated },
  });
}

export default async function ArticlePage({ params }: PageProps<"/press/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const { title, author, published, updated, photo, body } = article;
  const writer = team.find((t) => t.name === author);

  return (
    <article>
      <JsonLd data={articleJsonLd(article)} />
      <PageHeader
        crumbs={[{ label: "Press", href: "/press" }, { label: title }]}
        title={title}
        intro={
          <div className="flex items-center gap-3 text-base">
            {writer && <Image src={writer.photo} alt="" sizes="48px" className="size-12 rounded-full object-cover" />}
            <p>
              <span className="block font-semibold text-ink">By {author}, McDonald Exterminators</span>
              <time dateTime={published}>{formatPressDate(published)}</time>
              {updated && <> (updated <time dateTime={updated}>{formatPressDate(updated)}</time>)</>}
            </p>
          </div>
        }
        showCtas={false}
        asideOnPhones
        aside={
          <figure>
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 768px) 40vw, 100vw"
              preload
              placeholder="blur"
              className="aspect-[4/3] w-full rounded-[16px] object-cover object-[50%_60%] shadow-lg"
            />
            <figcaption className="mt-3 text-sm text-muted-ink">{photo.caption}</figcaption>
          </figure>
        }
      />
      <Section className="py-10 md:py-14">
        <div className="mx-auto max-w-[44rem]">
          <ArticleBody blocks={body} />
        </div>
      </Section>
      <CtaBlock className="pt-0 sm:pt-0" title="Want a price for your house?" />
    </article>
  );
}
