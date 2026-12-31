/**
 * SEO: every page must be fully rendered on the server, so search engines see
 * the content without running JavaScript. These requests do not run any JS.
 */
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { IS_DEMO, site } from "@/content/site";
import { pests } from "@/content/pests";
import { services } from "@/content/services";

// Read as text, because this test runner cannot import the photos in that file.
const articles = [...readFileSync("content/articles.ts", "utf8").matchAll(/^ {4}slug: "([^"]+)",\n {4}title: "([^"]+)"/gm)].map(
  ([, slug, title]) => ({ slug, title }),
);

const pages = [
  "/",
  "/pricing",
  "/contact",
  "/about",
  "/press",
  "/services",
  "/pests",
  "/areas",
  "/privacy",
  "/terms",
  "/areas/lakeland",
  "/areas/lakeland/rodent-control",
  "/areas/winter-haven",
  ...pests.map((p) => `/pests/${p.slug}`),
  ...articles.map((a) => `/press/${a.slug}`),
  `/services/${services[0].slug}`,
];

for (const path of pages) {
  test(`${path} is server rendered with SEO tags`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const html = await res.text();

    expect(html.match(/<h1[\s>]/g) ?? [], "exactly one <h1>").toHaveLength(1);
    expect(html).toMatch(/<title>[^<]{10,}<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{30,}"/);
    expect(html).toMatch(/<link rel="canonical" href="[^"]+"/);
    expect(html).toMatch(/<meta property="og:title"/);
    // One picture for shared links, so a texted or posted link never shows up blank.
    for (const tag of ["og:image", "twitter:image"]) {
      expect(html.match(new RegExp(`<meta (?:property|name)="${tag}" content="[^"]+"`, "g")) ?? [], tag).toHaveLength(1);
    }
    // Real text in the HTML, not an empty shell filled in by JavaScript.
    expect(html).toContain(site.phone);

    if (IS_DEMO) expect(html).toMatch(/<meta name="robots" content="noindex, nofollow"/);
    else expect(html).not.toMatch(/noindex/);
  });
}

test("homepage has valid LocalBusiness structured data", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1]),
  );
  const business = blocks.find((b) => b["@type"] === "LocalBusiness");
  expect(business).toBeTruthy();
  expect(business.name).toBe(site.name);
  expect(business.address.postalCode).toBe(site.address.zip);
});

test("pricing page has offer and FAQ structured data", async ({ request }) => {
  const html = await (await request.get("/pricing")).text();
  const types = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1])["@type"],
  );
  expect(types).toContain("FAQPage");
});

test("pest, service, and town pages have service and breadcrumb structured data", async ({ request }) => {
  for (const path of [`/pests/${pests[0].slug}`, `/services/${services[0].slug}`, "/areas/winter-haven", "/areas/lakeland", "/areas/lakeland/rodent-control"]) {
    const html = await (await request.get(path)).text();
    const types = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
      (m) => JSON.parse(m[1])["@type"],
    );
    expect(types, path).toEqual(expect.arrayContaining(["Service", "BreadcrumbList"]));
    if (path.startsWith("/pests/")) expect(types).toContain("FAQPage");
  }
});

test("the press page shows every article under Blog", async ({ request }) => {
  const html = await (await request.get("/press")).text();
  expect(html).toContain('href="#blog"');
  const blog = html.slice(html.indexOf('id="blog"'), html.indexOf('id="press"'));
  for (const a of articles) expect(blog).toContain(`href="/press/${a.slug}"`);
});

test("articles have article data and their own share image", async ({ request }) => {
  expect(articles.length).toBeGreaterThan(0);
  for (const a of articles) {
    const html = await (await request.get(`/press/${a.slug}`)).text();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const data = blocks.find((b) => b["@type"] === "Article");
    expect(data).toMatchObject({ headline: a.title, author: { "@type": "Person" }, publisher: { name: site.name } });
    expect(data.author.name).toBeTruthy();
    expect(data.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(html).toContain(`<title>${a.title}</title>`);
    expect(html).toContain('<meta property="og:type" content="article"');
    for (const tag of ["og:image", "twitter:image"]) {
      const url = html.match(new RegExp(`<meta (?:property|name)="${tag}" content="([^"]+)"`))?.[1];
      expect(url, tag).toContain(a.slug);
      const image = await request.get(new URL(url!).pathname);
      expect((await image.body()).length, "small enough for texting apps").toBeLessThan(300_000);
      expect(image.status()).toBe(200);
      expect(image.headers()["content-type"]).toBe("image/jpeg");
    }
  }
});

test("robots.txt and sitemap.xml respond", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  if (IS_DEMO) expect(await robots.text()).toContain("Disallow: /");
  else expect(await sitemap.text()).toContain(`${site.url}/pricing`);
});

test("unknown pages return 404", async ({ request }) => {
  expect((await request.get("/this-page-does-not-exist")).status()).toBe(404);
});

test("old site URLs redirect to the new pages", async ({ request }) => {
  const moved = {
    "/lakeland-pest-control": "/areas/lakeland",
    "/pestcontrolservices": "/services",
    "/PestControl": "/services",
    "/termites": "/services/termite-control",
    "/buglibrary": "/pests",
    "/service-areas": "/areas",
  };
  for (const [from, to] of Object.entries(moved)) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect([301, 308], from).toContain(res.status());
    expect(new URL(res.headers().location, site.url).pathname, from).toBe(to);
    expect((await request.get(to)).status(), to).toBe(200);
  }
});

test("homepage names the main towns in its title, description, and one h1", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const title = "Pest Control in Lakeland, Bartow &amp; Winter Haven FL | McDonald Exterminators";
  expect(html).toContain(`<title>${title}</title>`);
  expect(html).toContain(`<meta property="og:title" content="${title}"/>`);
  expect(html).toContain(`<meta name="twitter:title" content="${title}"/>`);
  expect(html).toContain(
    '<meta name="description" content="Family owned pest control in Lakeland, Bartow, Winter Haven and all of Polk County since 1959. No contracts. Same day service. Call 863-533-1294."/>',
  );
  expect(html.match(/<h1[\s>][\s\S]*?<\/h1>/g)).toEqual([
    expect.stringContaining("Pest Control in Lakeland, Bartow &amp; Polk County, FL"),
  ]);
  // The brand tagline stays, but not as a heading.
  expect(html).toMatch(/<p[^>]*>Keep Florida <span class="text-orange">outside\.<\/span><\/p>/);
});
