import { expect, test } from "@playwright/test";

// Release 4 checks that still apply after release 5 (every procedure is a full pillar; the cost-only kind is gone).
// The 18 x 4 page matrix lives in e2e/release5.spec.ts.
test.describe("release 4 at 375px", () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test("a placeholder reviewer never shows a credential", async ({ page }) => {
    await page.goto("/gynecomastia-surgery");
    const text = (await page.locator("main").innerText()).toLowerCase();
    expect(text).not.toContain("[reviewer");
    expect(text).not.toContain("plastic surgeon,");
    expect(text).not.toContain("not reviewed yet,");
    expect(text).toContain("medical review is pending");
  });

  test("a former cost-only topic now has a hub", async ({ request }) => {
    expect((await request.get("/arm-lift")).status()).toBe(200);
  });
});
