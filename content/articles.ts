import type { StaticImageData } from "next/image";
import vicTruck from "@/public/images/family/vic-truck.png";
import lakelandCostShare from "@/public/images/articles/pest-control-cost-lakeland-fl.jpg";
import { priceItems } from "@/content/pricing";
import { site } from "@/content/site";

/**
 * Our own articles, at /press/<slug>. Newest first. Follow ARTICLE_GUIDE.md
 * before adding one. Adding an entry creates the page, its card on /press, and
 * its sitemap entry. Make the share image with scripts/make-share-image.mjs.
 *
 * Links in text are written [words](address).
 */
export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] };

export type Article = {
  slug: string;
  /** The main heading, and the title in Google. Under 60 characters. */
  title: string;
  /** Shown under the title in Google. Under 155 characters. */
  description: string;
  /** Must match a name in content/team.ts. */
  author: string;
  /** ISO dates. Only change `updated` when the article really changed. */
  published: string;
  updated?: string;
  photo: { src: StaticImageData; alt: string; caption: string };
  /** The 1200 by 630 picture people see when the link is shared. */
  shareImage: { src: StaticImageData; alt: string };
  body: ArticleBlock[];
};

/** Prices come from content/pricing.ts, so an article never shows an old one. */
function price(id: string, withFrom = false) {
  const item = priceItems.find((p) => p.id === id);
  if (!item) throw new Error(`No coupon called "${id}" in content/pricing.ts`);
  const { prefix, amount } = item.headline;
  return withFrom && prefix ? `${prefix} ${amount}` : amount;
}

export const articles: Article[] = [
  {
    slug: "pest-control-cost-lakeland-fl",
    title: "How Much Does Pest Control Cost in Lakeland, FL?",
    description: `Real prices from a local Lakeland tech: ${price("quarterly")} for a first visit, ${price("one-time")} one time, what makes a job cost more, and when you shouldn't pay at all.`,
    author: "Vic Ames",
    published: "2026-12-30",
    photo: {
      src: vicTruck,
      alt: "Vic Ames holding a sprayer beside a McDonald Exterminators truck at Southgate Shopping Center",
      caption: "Vic at Southgate Shopping Center in Lakeland.",
    },
    shareImage: {
      src: lakelandCostShare,
      alt: "What pest control costs in Lakeland, FL, by Vic Ames of McDonald Exterminators, shown beside the company truck",
    },
    body: [
      {
        type: "text",
        text: `Pest control in Lakeland starts at ${price("quarterly")} with us for the first visit, on a home up to 2,500 square feet. A one time visit is ${price("one-time")}. Rat control starts at ${price("rat")} too. After that, the price mostly comes down to what you have and how many trips it takes to get rid of it.`,
      },
      {
        type: "text",
        text: "If you've been searching for a number, you've probably seen some useless ones. One cost guide says $102 to $2,548 for Lakeland. Here are ours.",
      },
      {
        type: "table",
        head: ["Service", "Price"],
        rows: [
          ["Quarterly pest control, first visit", price("quarterly", true)],
          ["One time pest treatment", price("one-time", true)],
          ["German roach treatment", price("german-roach", true)],
          ["Flea treatment", price("flea", true)],
          ["Rat and mouse control", price("rat", true)],
          ["Mosquito yard treatment", price("mosquito", true)],
          ["Fire ants in the yard", `${price("fire-ant", true)} per half acre`],
          ["Termite inspection", "Free"],
        ],
      },
      { type: "heading", text: "What a $299 job in Lakeland looked like" },
      {
        type: "text",
        text: "A Lakeland customer called us about fleas, inside and out. They have several dogs, and the dogs were already on flea medicine. Wildlife kept dropping new fleas in the yard, and the dogs kept carrying them in.",
      },
      {
        type: "text",
        text: "They also had big palmetto roaches showing up in the house. When that many come inside, we look for water. There was a small plumbing leak nobody knew about.",
      },
      {
        type: "text",
        text: "We spot treated the carpet and the furniture where the fleas were, then did the whole yard. We treated the outside of the house 3 feet up the wall and 10 feet out. We put granules down in the mulch, because bugs hide under it and a spray on top doesn't reach them. We also pointed out the gaps the roaches were using so they could be sealed.",
      },
      {
        type: "text",
        text: "That took one tech about two hours and cost $299. We went back about two weeks later, which matters with fleas. The University of Florida says they can [sit in their cocoons for up to five weeks](https://ask.ifas.ufl.edu/publication/IG087), so some hatch after the first treatment.",
      },
      { type: "heading", text: "German roaches take three visits" },
      {
        type: "text",
        text: "Most bugs that crawl or fly into a Lakeland house fall under general pest control. [German roaches](/pests/cockroaches) don't. They're the small tan ones that live in the kitchen, and [one egg case holds 30 to 40 of them](https://ask.ifas.ufl.edu/publication/IN1190).",
      },
      {
        type: "text",
        text: "We treat them three times over about a month. If the problem was left alone for a long time it can take longer, and we keep coming back at no extra charge until they're gone.",
      },
      {
        type: "text",
        text: "Carpenter ants are stubborn too. They scatter when you disturb them and it looks like you've made it worse. Give it one to two weeks, or about three for a bad case.",
      },
      {
        type: "text",
        text: `With rats, the ${price("rat")} doesn't include sealing the holes. Every roof is different, so we price that after we look. There's more on our page about [rodent control in Lakeland](/areas/lakeland/rodent-control).`,
      },
      { type: "heading", text: "The $2,000 termite job that was ants" },
      {
        type: "text",
        text: "This happens more than you'd think. Someone sees dirt piles by the baseboard, gets a termite quote, and calls us for a second one. We get there and it's bigheaded ants. Realtors call us with this right before a sale. One of those went from about $2,000 to about $300.",
      },
      {
        type: "text",
        text: "It's an easy mistake. Bigheaded ants push up loose sandy dirt and sometimes build little tunnels, and [the University of Florida says people confuse them with termites](https://ask.ifas.ufl.edu/publication/IN712). The ants don't damage the house.",
      },
      {
        type: "text",
        text: `If you find one with wings, look at the middle. An ant has a [narrow waist and a termite is thick all the way down](https://ask.ifas.ufl.edu/publication/IN455). Still not sure? Text us a picture at [${site.textNumber}](sms:). Our [termite inspection](/services/termite-control) is free, so get it before you sign anything for thousands of dollars.`,
      },
      { type: "heading", text: "When you shouldn't pay anybody" },
      {
        type: "text",
        text: "Some calls end on the phone. We ask what you're seeing, tell you how to check, and if it's small we'll tell you how to handle it.",
      },
      {
        type: "text",
        text: "People call about fleas and don't have fleas. Sometimes the whole problem is one old rug, and it goes away when the rug goes in the trash. If we drive out and there's no pest problem, we don't charge for the visit.",
      },
      {
        type: "text",
        text: "I can say that because our techs earn a flat rate. Nobody here makes more by selling you something. Our average customer has been with us seven years.",
      },
      { type: "heading", text: "Why the cheap monthly price may not be the price" },
      {
        type: "text",
        text: "We checked Lakeland pages from other companies on December 30, 2026. Monthly plans were advertised at $35 and $50, and one at $29.99 as an introductory rate. The $35 plan also has a start up fee that changes with the house.",
      },
      {
        type: "text",
        text: "Those may be fair deals. You can't tell until you ask a few things, and you should ask us too:",
      },
      {
        type: "list",
        items: [
          "How many visits does the first price cover?",
          "What will the next visit cost, and how often do you come?",
          "Is the inside of the house included?",
          "Are you licensed for household pests, or only for lawns?",
        ],
      },
      { type: "heading", text: "Your lawn company can't treat your house" },
      {
        type: "text",
        text: "People ask us if they still need pest control when a lawn company already sprays the yard. If you want the roaches and ants out of the house, yes.",
      },
      {
        type: "text",
        text: "Florida [licenses lawn work and household pest work separately](https://www.flsenate.gov/Laws/Statutes/2026/Chapter482/All). A company with only the lawn license can treat your grass for army worms. It can't treat inside your house for roaches, and it can't treat against the base of the house either, which is where they get in. A certificate to spread fertilizer doesn't cover bug spray at all.",
      },
      {
        type: "text",
        text: `For a price on your place, call [${site.phone}](${site.phoneHref}) or see [what we treat in Lakeland](/areas/lakeland).`,
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articlePath = (a: Article) => `/press/${a.slug}`;
