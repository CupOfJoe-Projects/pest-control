import { describe, expect, it, vi } from "vitest";
import { localBusinessJsonLd, pageMetadata, pageTitle } from "@/lib/seo";
import { GOOGLE_RATING, IS_DEMO, site } from "@/content/site";
import { areas } from "@/content/areas";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("page metadata", () => {
  it("builds the title pattern, canonical URL, and social cards", () => {
    const m = pageMetadata({ topic: "Ant Control", description: "Ants, gone.", path: "/pests/ants" });
    expect(m.title).toEqual({ absolute: `Ant Control | ${site.name} | ${site.region}` });
    expect(m.alternates?.canonical).toBe("/pests/ants");
    expect(m.description).toBe("Ants, gone.");
    expect(m.openGraph).toMatchObject({ url: "/pests/ants", siteName: site.name });
    expect(pageTitle("X")).toContain(site.name);
    // A topic that already names the place does not say it twice.
    expect(pageTitle("Pest Control in Lakeland, FL")).toBe(`Pest Control in Lakeland, FL | ${site.name}`);
  });

  it("uses a whole title as is, for the homepage", () => {
    const m = pageMetadata({ fullTitle: "Whole Title", description: "D.", path: "/" });
    expect(m.title).toEqual({ absolute: "Whole Title" });
    expect(m.openGraph).toMatchObject({ title: "Whole Title", description: "D." });
    expect(m.twitter).toMatchObject({ title: "Whole Title", description: "D." });
  });
});

describe("share pictures", () => {
  it("uses the site wide picture unless the page has its own", () => {
    const base = { topic: "X", description: "D.", path: "/x" };
    expect(pageMetadata(base).openGraph).toMatchObject({ images: [{ url: "/opengraph-image" }] });
    expect(pageMetadata(base).twitter).toMatchObject({ images: ["/opengraph-image"] });
    const own = pageMetadata({ ...base, image: { src: "/own.jpg", width: 1200, height: 630, alt: "Own" } });
    expect(own.openGraph).toMatchObject({ images: [{ url: "/own.jpg" }] });
  });
});

describe("LocalBusiness structured data", () => {
  const data = localBusinessJsonLd();

  it("uses the same phone number as the rest of the site", () => {
    expect(data.telephone.replace(/\D/g, "")).toBe(`1${site.phone.replace(/\D/g, "")}`);
  });

  it("has the office address and every service area", () => {
    expect(data.address).toMatchObject({ streetAddress: site.address.street, postalCode: site.address.zip });
    for (const a of areas) expect(data.areaServed).toContainEqual({ "@type": "City", name: `${a.name}, FL` });
  });

  it("matches the Google rating shown on the page", () => {
    if (GOOGLE_RATING) expect(data.aggregateRating).toMatchObject({ reviewCount: GOOGLE_RATING.count });
    else expect(data).not.toHaveProperty("aggregateRating");
  });

  it("links the social profiles", () => {
    expect(data.sameAs).toEqual(expect.arrayContaining(Object.values(site.social)));
  });
});

describe("robots and sitemap", () => {
  it("match the demo switch", () => {
    if (IS_DEMO) {
      expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
      expect(sitemap()).toEqual([]);
    } else {
      expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);
    }
  });

  it("only let search engines in on the production deployment", async () => {
    vi.resetModules();
    vi.stubEnv("VERCEL_ENV", "preview");
    expect((await import("@/content/site")).IS_DEMO).toBe(true);
    vi.resetModules();
    vi.stubEnv("VERCEL_ENV", "production");
    expect((await import("@/content/site")).IS_DEMO).toBe(false);
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("allow everything on the live site and point to the sitemap", async () => {
    vi.resetModules();
    vi.doMock("@/content/site", async (orig) => ({ ...(await orig<object>()), IS_DEMO: false }));
    const { default: liveRobots } = await import("@/app/robots");
    expect(liveRobots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` });
    vi.doUnmock("@/content/site");
  });

  it("list every public page once the site is live", async () => {
    vi.resetModules();
    vi.doMock("@/content/site", async (orig) => ({ ...(await orig<object>()), IS_DEMO: false }));
    const { default: liveSitemap } = await import("@/app/sitemap");
    const { services } = await import("@/content/services");
    const { pests } = await import("@/content/pests");
    const urls = liveSitemap().map((e) => e.url.replace(site.url, ""));
    for (const path of ["", "/pricing", "/contact", "/about", "/press", "/areas", "/pests", "/services"]) {
      expect(urls).toContain(path);
    }
    for (const a of areas) expect(urls).toContain(`/areas/${a.slug}`);
    for (const s of services) expect(urls).toContain(`/services/${s.slug}`);
    for (const p of pests) expect(urls).toContain(`/pests/${p.slug}`);
    expect(urls).toContain("/areas/lakeland/rodent-control");
    const { articles } = await import("@/content/articles");
    for (const a of articles) expect(urls).toContain(`/press/${a.slug}`);
    expect(urls).not.toContain("/privacy");
    expect(urls).not.toContain("/terms");
    expect(new Set(urls).size, "no page listed twice").toBe(urls.length);
    vi.doUnmock("@/content/site");
  });
});
