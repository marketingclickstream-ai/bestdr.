import { expect, test } from "@playwright/test";

// Release 5: 18 plastic surgery procedures x 4 cities. Everything stays noindex while prices are sample or null,
// no partner facility is confirmed and no reviewer is assigned.
const PILLARS = [
  "tummy-tuck", "rhinoplasty", "breast-augmentation", "breast-reduction", "blepharoplasty", "otoplasty",
  "arm-lift", "thigh-lift", "neck-lift", "brow-lift", "body-lift", "scar-revision",
  "facelift", "chin-augmentation", "cheek-augmentation", "breast-lift", "mommy-makeover", "earlobe-repair",
];
const CITIES = ["delhi", "gurgaon", "lucknow", "kanpur"];
const GROUPS = ["Face and neck", "Breast", "Body", "Ears and scars"];

async function expectOkNoindex(page: import("@playwright/test").Page, path: string) {
  const res = await page.goto(path);
  expect(res?.status(), path).toBe(200);
  await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute("content", /noindex/);
}

test.describe("release 5: every procedure and city", () => {
  test("a hub and a cost page for each of the 18 procedures: 200 and noindex", async ({ page }) => {
    for (const s of PILLARS) {
      await expectOkNoindex(page, `/${s}`);
      await expectOkNoindex(page, `/cost/${s}`);
    }
  });

  test("a city page for each of the 72 pairs: 200 and noindex", async ({ page }) => {
    for (const s of PILLARS) for (const c of CITIES) await expectOkNoindex(page, `/${s}-in-${c}`);
  });

  test("a city hub for each of the four cities lists every procedure", async ({ page }) => {
    for (const c of CITIES) {
      await expectOkNoindex(page, `/plastic-surgery-in-${c}`);
      const html = await page.content();
      for (const s of PILLARS) expect(html, `${c} hub links ${s}`).toContain(`href="/${s}-in-${c}"`);
      for (const g of GROUPS) expect(html).toContain(g);
    }
  });

  test("the plastic surgery hub lists all 18 grouped", async ({ page }) => {
    await expectOkNoindex(page, "/plastic-surgery");
    const html = await page.content();
    for (const s of PILLARS) expect(html, s).toContain(`href="/${s}"`);
    for (const g of GROUPS) expect(html).toContain(g);
  });

  test("other cities and unbuilt topics are 404", async ({ request }) => {
    for (const p of ["/tummy-tuck-in-pune", "/facelift-in-mumbai", "/labiaplasty", "/bbl", "/hymenoplasty", "/v-line-jaw", "/cost/labiaplasty"]) {
      expect((await request.get(p)).status(), p).toBe(404);
    }
  });

  test("the sitemap holds none of the gated plastic pages", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const s of PILLARS) for (const c of CITIES) expect(xml).not.toContain(`/${s}-in-${c}<`);
  });
});

test.describe("release 5 at 375px", () => {
  test.use({ viewport: { width: 375, height: 800 } });
  const overflow = (page: import("@playwright/test").Page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  for (const path of ["/plastic-surgery", "/plastic-surgery-in-delhi", "/facelift-in-delhi", "/mommy-makeover-in-kanpur", "/cost/earlobe-repair", "/earlobe-repair"]) {
    test(`${path} has no horizontal overflow`, async ({ page }) => {
      await expectOkNoindex(page, path);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    });
  }

  test("the open menu has no horizontal overflow and groups plastic surgery", async ({ page }) => {
    await page.goto("/facelift-in-delhi");
    await page.getByRole("button", { name: /menu/i }).first().click();
    await expect(page.locator("#mp")).toBeVisible();
    await page.locator("#mp nav button", { hasText: "Treatments" }).click();
    for (const g of GROUPS) await expect(page.locator("#mp").getByText(g, { exact: true }).first()).toBeVisible();
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    const box = await page.locator("#mp").boundingBox();
    expect(box!.width).toBeLessThanOrEqual(375);
  });
});

test.describe("release 5 desktop menu", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test("the Treatments menu shows the four plastic surgery groups inside the viewport", async ({ page }) => {
    await page.goto("/");
    await page.locator('button[aria-label="Treatments submenu"]').click();
    const sub = page.locator("#sub0");
    await expect(sub).toBeVisible();
    for (const g of GROUPS) await expect(sub.getByText(g, { exact: true })).toBeVisible();
    const box = await sub.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(1280);
    expect(box!.y + box!.height).toBeLessThanOrEqual(800 + 400);
  });
});
