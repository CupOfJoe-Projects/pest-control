/**
 * Makes the picture people see when an article is shared (1200 x 630 JPG).
 *
 *   node scripts/make-share-image.mjs <slug> <photo in public/> "<line>" "<highlight>" "<author>" [photo position]
 *
 * Saves public/images/articles/<slug>.jpg. Import it as `shareImage` in content/articles.ts.
 */
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const [slug, photo, line, highlight, author, position = "50% 50%"] = process.argv.slice(2);
if (!author) throw new Error("Missing something. See the top of this file.");
const data = async (file) => {
  const type = file.endsWith(".png") ? "png" : file.endsWith(".webp") ? "webp" : "jpeg";
  return `data:image/${type};base64,${(await readFile(`public/${file}`)).toString("base64")}`;
};
const phone = (await readFile("content/site.ts", "utf8")).match(/\bphone: "([^"]+)"/)[1];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(
  `<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@800" rel="stylesheet">
  <style>
    body { margin: 0; display: flex; width: 1200px; height: 630px; background: #1f3d2b; color: #faf7f0; font: 800 28px "Bricolage Grotesque", sans-serif; }
    main { box-sizing: border-box; width: 640px; padding: 52px 36px 52px 60px; display: flex; flex-direction: column; justify-content: space-between; }
    header { display: flex; align-items: center; gap: 20px; font-size: 30px; line-height: 1.12; }
    h1 { margin: 0; font-size: 76px; line-height: 1.02; letter-spacing: -2px; } b { display: block; color: #e8701a; }
    .photo { width: 560px; height: 630px; object-fit: cover; }
  </style>
  <main><header><img src="${await data("brand/logo.png")}" width="92" height="92"><span>McDonald<br>Exterminators</span></header>
  <h1>${line} <b>${highlight}</b></h1><span>By ${author} · ${phone}</span></main>
  <img class="photo" style="object-position:${position}" src="${await data(photo)}">`,
  { waitUntil: "networkidle" },
);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `public/images/articles/${slug}.jpg`, type: "jpeg", quality: 84 });
await browser.close();
