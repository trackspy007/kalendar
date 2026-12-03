// Load the app in a real browser, open Discover, and check it rendered.
//
// Counts the Discover tiles, the hangul sub-titles under each English
// title, and the poster <img> elements, and fails loudly on any
// uncaught page error. Run after every catalog edit, before committing.
//
// Lived in a scratch directory until 2026-12-03, when a container
// recycle took it with everything else in there. It runs every week, so
// it belongs in the repo.
const { chromium } = require("/opt/node22/lib/node_modules/playwright");

(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 420, height: 940 } });
  const errors = [];
  // A file:// origin cannot register a service worker; that one is noise.
  page.on("pageerror", e => { if (!/ServiceWorker/.test(e.message)) errors.push(e.message); });

  await page.goto("file:///home/user/kalendar/index.html");
  await page.waitForTimeout(1200);
  await page.locator('nav button, [role="tab"], .tabbar button, footer button')
    .filter({ hasText: "Discover" }).first().click();
  await page.waitForTimeout(1200);

  const counts = await page.evaluate(() => ({
    cards: document.querySelectorAll("#panel-discover .disc-card").length,
    kr: document.querySelectorAll("#panel-discover .tile-title-kr").length,
    imgs: document.querySelectorAll("#panel-discover .poster-img").length,
  }));
  const noPoster = await page.evaluate(() =>
    Array.from(document.querySelectorAll("#panel-discover .disc-card"))
      .filter(c => !c.querySelector(".poster-img"))
      .map(c => (c.querySelector(".tile-title, h3, .disc-title") || {}).textContent));

  console.log(JSON.stringify(counts));
  console.log("without a poster (" + noPoster.length + "): " + noPoster.join(", "));
  console.log("js errors: " + (errors.length ? JSON.stringify(errors) : "none"));

  await browser.close();
  // A tile count that collapses, or any page error, should fail a run.
  if (errors.length || counts.cards === 0 || counts.cards !== counts.kr) process.exit(1);
})();
