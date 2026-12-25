/** The two Lakeland pages: search tags, links in, and a working form and call button. */
import { expect, test } from "./fixtures";
import { site } from "@/content/site";

const RODENT = "/areas/lakeland/rodent-control";

test("the rodent page has its title, canonical, and Lakeland service data", async ({ request }) => {
  const html = await (await request.get(RODENT)).text();
  expect(html).toContain("<title>Rodent Control in Lakeland, FL | McDonald Exterminators</title>");
  expect(html).toMatch(new RegExp(`<link rel="canonical" href="[^"]*${RODENT}"`));
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const service = blocks.find((b) => b["@type"] === "Service");
  expect(service.areaServed).toBe("Lakeland, FL");
  expect(service.provider.address.addressLocality).toBe("Bartow");
  expect(blocks.find((b) => b["@type"] === "BreadcrumbList").itemListElement).toHaveLength(4);
});

test("the rodent page is linked from the Lakeland, rodent, rat, and mouse pages", async ({ request }) => {
  for (const path of ["/areas/lakeland", "/services/rodent-control", "/pests/rats", "/pests/mice"]) {
    const html = await (await request.get(path)).text();
    expect(html, path).toMatch(new RegExp(`<a[^>]+href="${RODENT}"[^>]*>rodent control in Lakeland`, "i"));
  }
});

for (const [path, pest] of [["/areas/lakeland", ""], [RODENT, "Rats"]]) {
  test(`${path} can be called and sends a quote request`, async ({ page }) => {
    const sent: Record<string, unknown>[] = [];
    await page.route("**/api/quote", async (route) => {
      sent.push(route.request().postDataJSON());
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto(path);
    await expect(page.locator(`main a[href="${site.phoneHref}"]`).first()).toBeVisible();
    await page.locator("main").getByRole("link", { name: "Get a Free Quote" }).first().click();
    await expect(page.locator("#quote-title")).toBeInViewport();

    const select = page.getByLabel("What pest are you seeing?");
    await expect(select).toHaveValue(pest);
    if (!pest) await select.selectOption("Ants");
    await page.getByLabel("First name").fill("Jane");
    await page.getByLabel("Last name").fill("Smith");
    await page.getByLabel(/phone/i).first().fill("863-555-0123");
    await page.getByLabel(/zip/i).first().fill("33801");
    await page.getByRole("button", { name: "Claim my free quote" }).last().click();
    await expect(page.getByRole("status")).toContainText("Thanks, Jane!");
    expect(sent).toEqual([expect.objectContaining({ pest: pest || "Ants", page: path })]);
  });
}
