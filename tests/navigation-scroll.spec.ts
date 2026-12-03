import {test, expect, type Page} from "@playwright/test";

const pages = ["about", "projects", "products", "technology", "contact", "home"];
const route = (locale: string, key: string) => `/${locale}${key === "home" ? "" : `/${key}`}`;

async function scrollDown(page: Page, top = 900) {
  const y = await page.evaluate(top => {
    window.scrollTo({top:Math.min(top, document.documentElement.scrollHeight - innerHeight - 16),behavior:"instant"});
    return scrollY;
  }, top);
  expect(y).toBeGreaterThan(0);
  return y;
}

async function atPageStart(page: Page, path: string) {
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.locator("main h1:visible")).toHaveCount(1);
  // Catch a route that eventually reaches zero by slowly scrolling through the hero.
  await expect.poll(() => page.evaluate(() => scrollY), {timeout:350}).toBe(0);
  const positions = await page.evaluate(() => new Promise<number[]>(resolve => {
    const values: number[] = [];
    const sample = () => {
      values.push(scrollY);
      if (values.length === 8) resolve(values);
      else requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  }));
  expect(positions.every(y => Math.abs(y) < 1)).toBe(true);
}

async function headerNavigate(page: Page, path: string) {
  if (page.viewportSize()!.width <= 1090) {
    await page.locator(".menu-toggle").click();
    await page.locator(`.mobile-nav a[href="${path}"]`).click();
    await expect(page.locator(".menu-toggle")).toHaveAttribute("aria-expanded","false");
  } else {
    await page.locator(`.desktop-nav a[href="${path}"]`).click();
  }
  await atPageStart(page,path);
}

test("all header destinations, active links and logos open at the hero start", async ({page}) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror",error=>errors.push(error.message));
  for (const locale of ["mn","en"]) {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("data-scroll-behavior","smooth");
    for (const key of pages) {
      await scrollDown(page);
      await headerNavigate(page,route(locale,key));
      await scrollDown(page);
      await headerNavigate(page,route(locale,key));
    }
    await headerNavigate(page,route(locale,"products"));
    await scrollDown(page);
    await page.locator("header .brand").click();
    await atPageStart(page,`/${locale}`);
    await scrollDown(page);
    await page.locator("header .brand").click();
    await atPageStart(page,`/${locale}`);
    // Default Next.js links outside Header also respect the smooth-scroll flag.
    await page.locator(".home-hero-buttons a").first().click();
    await atPageStart(page,`/${locale}/products`);
  }
  expect(errors).toEqual([]);
});

test("Back and Forward consistently reopen the hero without restoring partial page positions", async ({page}) => {
  test.setTimeout(90000);
  for (const locale of ["mn","en"]) {
    await page.goto(`/${locale}/about`);
    await expect(page.locator("main h1:visible")).toHaveCount(1);
    await scrollDown(page,380);
    await headerNavigate(page,`/${locale}/technology`);
    await scrollDown(page,640);
    await headerNavigate(page,`/${locale}/products`);
    await page.goBack();
    await atPageStart(page,`/${locale}/technology`);
    await page.goBack();
    await atPageStart(page,`/${locale}/about`);
    await page.goForward();
    await atPageStart(page,`/${locale}/technology`);
    await headerNavigate(page,`/${locale}/about`);
    await atPageStart(page,`/${locale}/about`);
  }
});
