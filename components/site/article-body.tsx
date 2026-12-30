import Link from "next/link";
import type { ArticleBlock } from "@/content/articles";
import { TextUsLink } from "./text-us-link";

const linkClass = "font-semibold text-green underline underline-offset-4 hover:no-underline";

/** Turns [words](address) into links. "sms:" becomes a Text us link. */
function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const [, words, href] = link;
    if (href === "sms:") return <TextUsLink key={i} className={`${linkClass} whitespace-nowrap`}>{words}</TextUsLink>;
    if (href.startsWith("/")) return <Link key={i} href={href} className={linkClass}>{words}</Link>;
    if (href.startsWith("tel:")) return <a key={i} href={href} className={`${linkClass} whitespace-nowrap`}>{words}</a>;
    const external = href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" };
    return <a key={i} href={href} className={linkClass} {...external}>{words}</a>;
  });
}

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-ink/90">
      {blocks.map((b, i) => {
        if (b.type === "heading")
          return <h2 key={i} className="pt-7 text-3xl leading-tight font-extrabold text-ink sm:text-4xl">{b.text}</h2>;
        if (b.type === "text") return <p key={i}><RichText text={b.text} /></p>;
        if (b.type === "list")
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-orange">
              {b.items.map((item) => <li key={item}><RichText text={item} /></li>)}
            </ul>
          );
        return (
          <div key={i} className="overflow-hidden rounded-lg border border-line bg-white">
            <table className="w-full text-left">
              <thead className="bg-green text-cream">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">{b.head[0]}</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold sm:px-5">{b.head[1]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {b.rows.map(([name, value]) => (
                  <tr key={name}>
                    <th scope="row" className="px-4 py-3 font-normal text-ink sm:px-5">{name}</th>
                    <td className="px-4 py-3 text-right font-bold text-green tabular-nums sm:px-5">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
