/**
 * Headless smoke test: loads every route, collects console errors,
 * page errors and failed requests, exercises scroll + navigation.
 * Run with the production server on :4378.
 */
import puppeteer from "puppeteer-core";

const BASE = "http://localhost:4378";
const ROUTES = ["/", "/projects", "/projects/the-basalt-residence", "/about", "/contact"];

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new",
  args: ["--no-sandbox", "--window-size=1440,900"],
});

let failures = 0;

for (const route of ROUTES) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => {
    const failure = req.failure()?.errorText ?? "";
    if (!failure.includes("ERR_ABORTED")) errors.push(`request: ${req.url()} ${failure}`);
  });

  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0", timeout: 30000 });
  // Let the preloader play out + scroll through the page to fire ScrollTriggers
  await new Promise((r) => setTimeout(r, route === "/" ? 4500 : 1500));
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 800));

  if (errors.length) {
    failures += 1;
    console.log(`✗ ${route}`);
    [...new Set(errors)].slice(0, 8).forEach((e) => console.log(`   ${e}`));
  } else {
    console.log(`✓ ${route} — no console/page/request errors`);
  }
  await page.close();
}

// Client-side navigation (page transition + frozen router path)
const page = await browser.newPage();
const navErrors = [];
page.on("pageerror", (err) => navErrors.push(err.message));
await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 4500));
for (const sel of ['a[href="/projects"]', 'a[href="/about"]', 'a[href="/contact"]']) {
  await page.click(sel);
  await new Promise((r) => setTimeout(r, 1600));
}
const finalUrl = page.url();
console.log(
  navErrors.length
    ? `✗ client nav errors: ${[...new Set(navErrors)].join("; ")}`
    : `✓ client-side navigation works (ended at ${finalUrl})`,
);
if (navErrors.length) failures += 1;

// Screenshots for visual review
const shot = await browser.newPage();
await shot.setViewport({ width: 1440, height: 900 });
await shot.goto(`${BASE}/`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 5000));
await shot.screenshot({ path: "/tmp/ska-hero.png" });
await shot.evaluate(() => window.scrollTo(0, 1600));
await new Promise((r) => setTimeout(r, 1500));
await shot.screenshot({ path: "/tmp/ska-works.png" });
await shot.goto(`${BASE}/projects/the-basalt-residence`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
await shot.screenshot({ path: "/tmp/ska-case.png" });
await shot.goto(`${BASE}/contact`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
await shot.screenshot({ path: "/tmp/ska-contact.png" });

await browser.close();
console.log(failures ? `\n${failures} route(s) with errors` : "\nAll smoke tests passed.");
process.exit(failures ? 1 : 0);
