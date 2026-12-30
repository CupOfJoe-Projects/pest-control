/**
 * Guard rails for content edits. These catch the mistakes that are easy to
 * make when editing the files in content/ by hand: a duplicate URL slug, a
 * link to a pest page that does not exist, a coupon with no questions, a
 * broken phone number.
 */
import { describe, expect, it } from "vitest";
import { articles } from "@/content/articles";
import { team } from "@/content/team";
import { areas } from "@/content/areas";
import * as lakeland from "@/content/lakeland";
import { pests } from "@/content/pests";
import { pestDetails } from "@/content/pest-details";
import { costFaq } from "@/lib/pest-costs";
import { services } from "@/content/services";
import { priceGroups, PRICE_NOTE } from "@/content/pricing";
import { pressItems } from "@/content/press";
import { faqs } from "@/content/faq";
import { GOOGLE_RATING, mainNav, SHOW_BED_BUGS, site } from "@/content/site";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dupes = (list: string[]) => list.filter((v, i) => list.indexOf(v) !== i);
const pestSlugs = new Set(pests.map((p) => p.slug));
const serviceSlugs = new Set(services.map((s) => s.slug));
const allPrices = priceGroups.flatMap((g) => g.items);

describe("business details", () => {
  it("has a 10 digit phone number that matches the tap to call link", () => {
    const digits = site.phone.replace(/\D/g, "");
    expect(digits).toHaveLength(10);
    expect(site.phoneHref.replace(/\D/g, "")).toMatch(new RegExp(`${digits}$`));
  });

  it("has a valid email and a 5 digit ZIP", () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
    expect(site.address.zip).toMatch(/^\d{5}$/);
  });

  it("links to social profiles over https, without tracking codes", () => {
    for (const url of [site.googleBusiness, ...Object.values(site.social)]) {
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toMatch(/fbclid|utm_|igsh/);
    }
  });

  it("has a believable Google rating, if one is shown", () => {
    if (!GOOGLE_RATING) return;
    expect(GOOGLE_RATING.value).toBeGreaterThanOrEqual(1);
    expect(GOOGLE_RATING.value).toBeLessThanOrEqual(5);
    expect(GOOGLE_RATING.countLabel.replace(/\D/g, "")).toBe(String(GOOGLE_RATING.count));
  });

  it("only links the main menu to pages on this site", () => {
    for (const item of mainNav) expect(item.href).toMatch(/^\/[a-z-]*$/);
  });
});

describe.each([
  ["service areas", areas.map((a) => a.slug)],
  ["pests", pests.map((p) => p.slug)],
  ["services", services.map((s) => s.slug)],
  ["coupons", allPrices.map((p) => p.id)],
  ["articles", articles.map((a) => a.slug)],
  ["press items", pressItems.map((p) => p.id)],
])("%s", (_, slugs) => {
  it("have unique, URL safe slugs", () => {
    expect(dupes(slugs)).toEqual([]);
    for (const slug of slugs) expect(slug).toMatch(slugPattern);
  });
});

describe("service areas", () => {
  it("only list pests that have a pest page", () => {
    for (const a of areas) for (const p of a.pests) expect(pestSlugs, `${a.name} lists "${p}"`).toContain(p);
  });

  it("have map coordinates in Polk County", () => {
    for (const a of areas) {
      const [lat, lon] = a.coords;
      expect(lat, a.name).toBeGreaterThan(27.5);
      expect(lat, a.name).toBeLessThan(28.4);
      expect(lon, a.name).toBeGreaterThan(-82.2);
      expect(lon, a.name).toBeLessThan(-81.1);
    }
  });

  it("have a blurb and intro text", () => {
    for (const a of areas) {
      expect(a.blurb.trim(), a.name).not.toBe("");
      expect(a.intro.length, a.name).toBeGreaterThan(0);
    }
  });
});

describe("pest pages", () => {
  it.each(pests.map((p) => [p.name, p] as const))("%s has photos, facts, questions, and sources", (_, pest) => {
    const d = pestDetails[pest.slug];
    expect(d, `add "${pest.slug}" to content/pest-details.ts`).toBeTruthy();
    expect(d.title.length, "search title is short enough to show in Google").toBeLessThanOrEqual(38);
    expect(d.description.length, "search description").toBeLessThanOrEqual(165);
    expect(d.photo.alt.trim()).not.toBe("");
    expect(d.scene.alt.trim()).not.toBe("");
    expect(d.stats.length).toBeGreaterThanOrEqual(3);
    expect(d.kinds.length).toBeGreaterThanOrEqual(2);
    expect(d.faqs.length).toBeGreaterThanOrEqual(3);
    expect(d.sources.length, "numbers need a source").toBeGreaterThan(0);
    for (const s of d.sources) expect(s.url).toMatch(/^https:\/\//);
    expect(dupes([costFaq(pest).q, ...d.faqs.map((f) => f.q)])).toEqual([]);
  });

  it("only mention prices that match that pest's coupons", () => {
    for (const pest of pests) {
      const amounts = allPrices.filter((p) => p.pests?.includes(pest.slug)).map((p) => p.headline.amount);
      const { description, faqs: qs, problem, treat } = pestDetails[pest.slug];
      const text = [description, ...qs.map((f) => f.a), ...problem, ...treat].join(" ");
      for (const price of text.match(/\$\d+/g) ?? []) expect(amounts, `${pest.name} mentions ${price}`).toContain(price);
    }
  });
});

describe("articles", () => {
  it.each(articles.map((a) => [a.slug, a] as const))("%s has search tags that fit, a real author, and dates", (_, a) => {
    expect(a.title.length, "title is short enough to show in Google").toBeLessThanOrEqual(60);
    expect(a.description.length, "search description").toBeLessThanOrEqual(155);
    expect(team.map((t) => t.name)).toContain(a.author);
    expect(a.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(a.photo.alt.trim()).not.toBe("");
    expect(a.shareImage.alt.trim()).not.toBe("");
  });

  it("have no bold text and no bullets that start with a label (ARTICLE_GUIDE.md)", () => {
    expect(JSON.stringify(articles)).not.toMatch(/\*\*/);
    for (const a of articles)
      for (const b of a.body) if (b.type === "list") for (const item of b.items) expect(item).not.toMatch(/^[^.?]{1,30}:/);
  });
});

describe("copy style", () => {
  /** Every sentence in the content files, without links, slugs, and image paths. */
  function sentences(value: unknown): string[] {
    if (typeof value === "string") return /\s/.test(value) ? [value.replace(/\]\([^)]+\)/g, "]")] : [];
    if (Array.isArray(value)) return value.flatMap(sentences);
    if (value && typeof value === "object") return Object.values(value).flatMap(sentences);
    return [];
  }
  const copy = sentences([pests, pestDetails, services, priceGroups, PRICE_NOTE, faqs, areas, articles, { ...lakeland }, pests.map(costFaq)]);

  it("has no dashes or hyphenated words (phone numbers are fine)", () => {
    const bad = copy.filter((s) => /[–—]|[a-z]-[a-z]| - /i.test(s));
    expect(bad).toEqual([]);
  });

  it("skips the words the owner does not like", () => {
    expect(copy.filter((s) => /comprehensive|cutting edge|\bsolutions?\b|elevate/i.test(s))).toEqual([]);
  });
});

describe("bed bugs (not offered right now)", () => {
  it.skipIf(SHOW_BED_BUGS)("are not mentioned anywhere on the site", () => {
    const shown = pests.map((p) => [p, pestDetails[p.slug]]);
    expect(JSON.stringify([shown, services, priceGroups, faqs, areas, articles, pressItems])).not.toMatch(/bed.?bug/i);
  });
});

describe("rodent control (owner, December 2026)", () => {
  const service = services.find((s) => s.slug === "rodent-control")!;

  it("never lists sealing as included", () => {
    expect([...service.highlights, ...service.bullets].filter((b) => /seal/i.test(b))).toEqual([]);
  });

  it("covers mice in the rat control price", () => {
    expect(allPrices.find((p) => p.id === "rat")?.pests).toEqual(["rats", "mice"]);
  });
});

describe("Lakeland pages", () => {
  it("leave out pests the owner does not want mentioned", () => {
    expect(JSON.stringify({ ...lakeland })).not.toMatch(/bed.?bug|raccoon|squirrel/i);
  });

  it("have the number of questions asked for", () => {
    expect(lakeland.lakelandFaqs).toHaveLength(5);
    expect(lakeland.rodentFaqs).toHaveLength(6);
  });
});

describe("services", () => {
  it("only cover pests that have a pest page", () => {
    for (const s of services) for (const p of s.pests) expect(pestSlugs, `${s.name} covers "${p}"`).toContain(p);
  });
});

describe("coupons", () => {
  it("each have a price, a description, and at least one question", () => {
    for (const item of allPrices) {
      expect(item.headline.amount.trim(), item.name).not.toBe("");
      expect(item.description.trim(), item.name).not.toBe("");
      expect(item.faqs.length, item.name).toBeGreaterThan(0);
      for (const f of item.faqs) {
        expect(f.q.trim(), item.name).not.toBe("");
        expect(f.a.trim(), `${item.name}: ${f.q}`).not.toBe("");
      }
    }
  });

  it("only appear on pest and service pages that exist", () => {
    for (const item of allPrices) {
      for (const p of item.pests ?? []) expect(pestSlugs, `${item.name} -> pest "${p}"`).toContain(p);
      for (const s of item.services ?? []) expect(serviceSlugs, `${item.name} -> service "${s}"`).toContain(s);
    }
  });

  it("never promise a monthly fee (owner's rule: one time prices only)", () => {
    const text = JSON.stringify(priceGroups) + PRICE_NOTE;
    expect(text).not.toMatch(/\/\s?mo\b|per month|a month|monthly fee(?!s)/i);
  });
});

describe("press", () => {
  it("has dates as YYYY or YYYY-MM-DD and links over https", () => {
    for (const item of pressItems) {
      if (item.date) expect(item.date, item.id).toMatch(/^\d{4}(-\d{2}-\d{2})?$/);
      if (item.href) expect(item.href, item.id).toMatch(/^https:\/\//);
      expect(item.image.alt.trim(), item.id).not.toBe("");
    }
  });
});

describe("FAQ", () => {
  it("has no empty or duplicate questions", () => {
    const qs = faqs.map((f) => f.q);
    expect(dupes(qs)).toEqual([]);
    for (const f of faqs) expect(f.a.trim(), f.q).not.toBe("");
  });
});
