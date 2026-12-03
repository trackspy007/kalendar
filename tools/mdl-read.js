// Read MyDramaList through a real browser.
//
// The site sits behind a Cloudflare "enable JavaScript and cookies"
// check that a plain HTTP fetch cannot answer. A real browser answers
// it the way any visitor's browser does, once per session, and the
// cookie then covers every later page in the same context — so one
// browser is opened for a whole run, not one per page.
//
// Its robots.txt allows crawling all paths (Allow: /) and signals
// use=reference with ai-train=no. Only structured facts are read here:
// never the synopsis prose, which Section 14 forbids copying.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function open() {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch({ args: ['--no-sandbox'], proxy: proxy ? { server: proxy } : undefined });
  const ctx = await browser.newContext({ userAgent: UA, locale: 'en-US', viewport: { width: 1280, height: 900 } });
  return { browser, ctx };
}

async function settle(page) {
  for (let i = 0; i < 12; i++) {
    const t = await page.title().catch(() => 'x');
    if (!/just a moment|one moment|attention required|checking your browser/i.test(t)) return true;
    await page.waitForTimeout(4000);
  }
  return false;
}

// Structured fields from a drama page. Deliberately does not touch the
// synopsis element.
async function drama(ctx, url) {
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (!await settle(p)) return { url, error: 'challenge not cleared' };
    const d = await p.evaluate(() => {
      const out = {};
      document.querySelectorAll('li.list-item, .list-item').forEach(li => {
        const b = li.querySelector('b'); if (!b) return;
        const k = b.innerText.replace(':', '').trim();
        if (!(k in out)) out[k] = li.innerText.replace(b.innerText, '').trim();
      });
      const img = document.querySelector('.film-cover img, img.img-responsive, .cover img');
      return { pageTitle: document.title, fields: out, image: img ? img.src : null };
    });
    return { url, ...d };
  } catch (e) {
    return { url, error: e.message.split('\n')[0] };
  } finally { await p.close(); }
}

// Site search -> candidate result URLs with their years.
async function search(ctx, q) {
  const p = await ctx.newPage();
  try {
    await p.goto('https://mydramalist.com/search?q=' + encodeURIComponent(q), { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (!await settle(p)) return { q, error: 'challenge not cleared' };
    const results = await p.evaluate(() =>
      Array.from(document.querySelectorAll('.box, .search-results .box')).slice(0, 10).map(box => {
        const a = box.querySelector('h6 a, .title a');
        if (!a) return null;
        const yr = (box.innerText.match(/\((\d{4})\)/) || [])[1] || null;
        return { title: a.innerText.trim(), href: a.href, year: yr };
      }).filter(Boolean));
    return { q, results };
  } catch (e) {
    return { q, error: e.message.split('\n')[0] };
  } finally { await p.close(); }
}

module.exports = { open, drama, search };
