import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const paths = [
    ...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(
      /<loc>(.*?)<\/loc>/g,
    ),
  ].map((m) => new URL(m[1]).pathname);
  assert.equal(paths.length, 7);
  assert(paths.includes("/journal/"));
  for (const [width, height] of [
    [320, 640],
    [1440, 900],
    [820, 1100],
    [390, 844],
    [360, 667],
    [768, 1024],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    page.on("pageerror", (e) => console.error(e));
    page.setDefaultTimeout(5000);
    for (const path of paths) {
      const response = await page.goto("http://127.0.0.1:4387" + path);
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      const info = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        links: Array.from(document.links, (a) => a.getAttribute("href")),
      }));
      assert.equal(info.overflow, 0, width + " " + path);
      for (const href of info.links)
        if (href.startsWith("/") && !paths.includes(href.split("#")[0]))
          assert.fail("bad link " + href);
      const shot = (name) =>
        page.screenshot({ path: "/tmp/" + name + width + ".png" });
      if (["/", "/gallery/", "/hair/"].includes(path)) {
        const photos = page.locator("#clinical-photos img");
        assert.equal(await photos.count(), 3);
        for (const photo of await photos.all()) {
          assert(await photo.isVisible());
          await photo.scrollIntoViewIfNeeded();
          await photo.evaluate((img) => img.decode());
        }
        if (path === "/gallery/")
          await page
            .locator("#clinical-photos")
            .screenshot({ path: "/tmp/trio" + width + ".png" });
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: "instant" }),
        );
      }
      if (path === "/") {
        const journal = page.locator("#journal");
        assert.equal(await journal.locator("a, button").count(), 0);
        const guides = journal.locator(".guide");
        assert.equal(await guides.count(), 6);
        assert(
          await guides.evaluateAll((cards) =>
            cards.every(
              (card) =>
                card.innerText.trim().length >
                card.querySelector("strong").innerText.length,
            ),
          ),
        );
        await page.getByRole("button", { name: "Pause slideshow" }).click();
        await shot("cover");
        await page.screenshot({
          fullPage: true,
          path: "/tmp/long" + width + ".png",
        });
        await page.click("#open");
        await page.keyboard.press("Escape");
        assert(
          await page
            .locator("#open")
            .evaluate((b) => b === document.activeElement),
        );
        for (const [name, title] of [
          ["second", "The art of"],
          ["third", "A closer look"],
        ]) {
          await page.click('[aria-label="Next slide"]');
          await page.locator("h1 span").filter({ hasText: title }).waitFor();
          await shot(name);
        }
      }
      if (path === "/contact/") {
        await shot("contact");
        await page.check('input[value="Hair restoration"]');
        const day = new Date(Date.now() + 2 * 86400000);
        await page.fill("#when", day.toISOString().slice(0, 10));
        await page.check('input[name="slot"][value="4"]');
        await page.click('form button[type="submit"]');
        assert(
          decodeURIComponent(
            await page.getAttribute("#draft a", "href"),
          ).includes("4 PM (Pakistan time)"),
        );
      }
      if (path === "/gallery/") {
        await page.focus("input");
        await page.keyboard.press("ArrowRight");
        assert.equal(
          await page
            .locator(".compare")
            .evaluate((e) => e.style.getPropertyValue("--cut")),
          "51%",
        );
        await shot("gallery");
      }
      if (path === "/contact/") await page.locator("summary").first().click();
    }
    console.log(width, paths.length, "pages");
    await page.close();
  }
} finally {
  await browser.close();
}
