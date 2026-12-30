import type { Pest } from "@/content/pests";
import { pricesForPest, type PriceItem } from "@/content/pricing";

/** The part of a coupon label that changes what the price covers. */
export function scope(label: string) {
  if (label === "First service") return " for the first service";
  if (label === "Consultation") return " consultation";
  if (label === "A full year") return " for a full year";
  return label.startsWith("Per ") ? ` ${label.toLowerCase()}` : "";
}

/**
 * The "how much does it cost" question for a pest page, built from the coupons
 * in content/pricing.ts so the answer can never disagree with the price above it.
 */
export function costFaq(pest: Pest) {
  const items = pricesForPest(pest.slug);
  const subject = pest.slug === "specialty-bugs" ? "treatment" : `${pest.singular.toLowerCase()} control`;
  const q = `How much does ${subject} cost?`;
  if (!items.length) {
    return {
      q,
      a: "It depends on the size of your home and how far the problem has spread. Ask us for a free quote. You will know the price before we treat anything, and there is no contract.",
    };
  }
  const list = items
    .map((i) => {
      if (!i.price) return `The ${i.name.toLowerCase()} is free. If you need work done after that, you get a quote.`;
      return `${i.name} ${i.headline.prefix ? "starts at" : "is"} ${i.headline.amount}${scope(i.headline.label)}.`;
    })
    .join(" ");
  return { q, a: `${list} You will know your exact price before we treat anything. No monthly fees and no contract.` };
}

/** A coupon price in a few words for a small card: "From $199" or "Free inspection". */
export function shortPrice({ headline }: PriceItem) {
  if (headline.amount === "FREE") return `Free ${headline.label.split(" ").pop()?.toLowerCase()}`;
  return [headline.prefix, headline.amount].filter(Boolean).join(" ");
}
