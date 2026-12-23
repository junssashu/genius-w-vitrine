/**
 * 09 — Portfolio demo (a build made with NEXT_PUBLIC_DEMO=1)
 *
 * Run with `npm run test:demo` against a demo build. The demo must never show
 * the house's real contact details, pretend to send a message, open the admin
 * area, or be indexed by search engines.
 */
import { test, expect } from "@playwright/test";

const REAL_CONTACT = /juniuswabo@|695\s?299\s?095|672\s?473\s?291|genius-wabo\.com/;
const PAGES = [
  "/", "/a-propos", "/services", "/portfolio", "/temoignages", "/blog",
  "/faq", "/contact", "/mentions-legales", "/admin/login",
];

for (const path of PAGES) {
  test(`${path} shows the demo notice and no real contact details`, async ({ page }) => {
    const res = await page.goto(path);
    expect(await res!.text()).not.toMatch(REAL_CONTACT);
    expect(await page.content()).not.toMatch(REAL_CONTACT);
    await expect(page.locator("[data-demo-notice]")).toBeVisible();
    await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
  });

  test(`${path} asks search engines not to index it`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res!.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
}

test("sitemap and robots.txt do not point at the real site", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest"]) {
    const res = await request.get(path);
    expect(res.ok()).toBe(true);
    expect(await res.text()).not.toMatch(REAL_CONTACT);
  }
});

test("the notice credits both authors", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-demo-notice]")).toContainText("Juns Sashu");
  await expect(page.locator("[data-demo-notice]")).toContainText("Collyn Nguebeh");
});

test("the contact form says that nothing was sent", async ({ page }) => {
  await page.goto("/contact");
  await page.fill('input[name="name"]', "Test Visitor");
  await page.fill('input[name="email"]', "visitor@example.com");
  await page.fill('textarea[name="message"]', "Hello");
  await page.click('form button[type="submit"]');
  await expect(page.getByRole("status").filter({ hasText: /nothing was sent|rien n.a été envoyé/i })).toBeVisible();
});

test("the admin area stays closed", async ({ page, request }) => {
  const res = await request.post("/api/admin/auth", { data: { password: "anything" } });
  expect(res.status()).toBe(503);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.locator("#password")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Navigation admin" })).toHaveCount(0);
});
