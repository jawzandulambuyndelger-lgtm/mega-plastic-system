import { test, expect, type Page } from "@playwright/test";
import { products, company } from "../src/lib/content";
import { getCopy } from "../src/lib/i18n";
import { projectsHero, showcaseProjects } from "../src/lib/project-showcase";
import {systemProducts,systemCategories} from "../src/lib/product-catalog";
import {productSpecifications} from "../src/lib/product-specifications";
import {technologyContent} from "../src/lib/technology-content";

async function noOverflow(page: Page) {
  // Browser media queries can settle a frame after the viewport resize event.
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
}
async function revealAll(page: Page) {
  await page.waitForFunction(() => document.querySelector(".reveal-ready"));
  // Observe each actual section instead of jumping past it during fast tests.
  for (const element of await page.locator(".reveal").elementHandles()) {
    await element.scrollIntoViewIfNeeded();
    await expect.poll(() => element.evaluate(node => node instanceof Element && node.classList.contains("revealed"))).toBe(true);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

test("Mongolian default, localized pages, animated heroes and no language switch", async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  await page.goto("/"); await expect(page).toHaveURL(/\/mn$/); await expect(page.locator("html")).toHaveAttribute("lang", "mn");
  await expect(page.locator("h1")).toContainText("Барилгын шийдлийг");
  for (const path of ["", "/about", "/products", "/projects", "/technology", "/contact"]) {
    const response = await page.goto(`/mn${path}`); expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1); await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", new RegExp(`/mn${path}$`));
    await expect(page.locator(".contact-cta, .cta-inner")).toHaveCount(0);
    await expect(page.locator("header")).toHaveCSS("background-color", "rgb(9, 24, 44)");
    await expect(page.locator(".language-switch")).toHaveCount(0);
    await expect(page.locator("h1")).toHaveCSS("animation-name", "fade-up");
    await expect(page.locator("h1")).toHaveCSS("animation-duration", "0.8s");
    if (path === "/products" || path === "/technology" || path === "/contact") {
      const expected = path === "/products" ? getCopy("mn").productsHeroPhoto : path === "/technology" ? getCopy("mn").technologyHeroPhoto : getCopy("mn").contactHeroPhoto;
      const image = page.getByAltText(expected, {exact:true});
      expect(new URL(await image.getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(`/images/heroes${path}.webp`);
      await expect(image).toHaveCSS("animation-name", "home-image-reveal");
      await expect.poll(() => image.evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }
    await noOverflow(page);
    const english = await page.goto(`/en${path}`); expect(english?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator(".language-switch")).toHaveCount(0);
    if (path === "/projects") await expect(page.locator("h1:visible")).toHaveText(projectsHero.title.en);
    else await expect(page.locator("h1")).toBeVisible();
    await noOverflow(page);
  }
  expect(errors).toEqual([]);
});

test("every product detail route works in both languages", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "All routes are crawled once; layouts are checked on all three devices.");
  test.setTimeout(180000);
  for (const locale of ["mn", "en"] as const) {
    for (const item of products) {
      const response = await page.goto(`/${locale}/products/${item.slug}`); expect(response?.status(), item.slug).toBe(200);
      await expect(page.locator("h1")).toHaveText(item.name[locale]); await noOverflow(page);
      await expect(page.locator(".contact-cta, .cta-inner")).toHaveCount(0);
    }
  }
});

test("product filters work on localized routes and preserve browser history", async ({ page }) => {
  await page.goto("/en/products"); await expect(page.locator("[data-catalog-category]")).toHaveCount(3);
  await expect(page.locator("[data-system-product]")).toHaveCount(0);
  await page.locator('[data-catalog-category="doors"]').click(); await expect(page.locator("[data-system-product]")).toHaveCount(7); await expect(page).toHaveURL(/category=doors/);
  await page.locator("[data-system-catalog] nav").getByRole("link",{name:"Facades",exact:true}).click(); await expect(page.locator("[data-system-product]")).toHaveCount(5);
  await page.goBack(); await expect(page).toHaveURL(/category=doors/); await expect(page.locator("[data-system-product]")).toHaveCount(7);
  await page.goto("/mn/products?category=windows"); await expect(page.locator("[data-system-product]")).toHaveCount(6);
  await page.locator("[data-system-catalog] nav").getByRole("link",{name:"Хаалга",exact:true}).click(); await expect(page.locator("[data-system-product]")).toHaveCount(7);
  await page.getByRole("link",{name:"Бүх ангилал руу буцах",exact:true}).click(); await expect(page.locator("[data-catalog-category]")).toHaveCount(3);
  await noOverflow(page);
});

test("product modal closes by Escape, backdrop and close button, then opens Technology", async ({ page }) => {
  await page.goto("/en/products?category=windows");
  const trigger=page.locator("[data-system-product]").first().getByRole("button");
  const dialog=page.locator("dialog[data-product-modal]");
  await trigger.scrollIntoViewIfNeeded();
  const before=await page.evaluate(()=>scrollY);
  await trigger.click(); await expect(dialog).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow","hidden");
  await expect(dialog.locator("[data-modal-product-photo] img")).toHaveCSS("object-fit","contain");
  await page.keyboard.press("Escape"); await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  expect(Math.abs(await page.evaluate(()=>scrollY)-before)).toBeLessThan(2);
  await trigger.click(); await page.mouse.click(5,5); await expect(dialog).not.toBeVisible();
  await trigger.click(); await dialog.getByRole("button",{name:"Close",exact:true}).click(); await expect(dialog).not.toBeVisible();
  await trigger.click(); await dialog.getByRole("link",{name:"Explore manufacturing technology",exact:true}).click(); await expect(page).toHaveURL(/\/en\/technology$/);
  expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");
  await noOverflow(page);
});

test("mobile navigation opens, closes, handles Escape and releases scroll", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop", "Mobile menu is for smaller viewports.");
  await page.goto("/en"); const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click(); await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".mobile-nav")).toBeVisible(); await page.keyboard.press("Escape"); await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click(); await page.locator(".mobile-nav").getByRole("link", { name: /Products/ }).click(); await expect(page).toHaveURL(/\/en\/products$/); await expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  await toggle.click(); await page.setViewportSize({ width: 1200, height: 900 }); await expect(page.locator(".mobile-menu")).not.toBeVisible(); expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});

test("Projects carousel preserves all approved projects, photographs and localized hero", async ({ page, request }) => {
  test.setTimeout(120000);
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/projects/");
  for (const locale of ["mn", "en"] as const) {
    await page.goto(`/${locale}/projects`);
    const carousel = page.locator("[data-project-carousel]");
    await expect(page.locator("[data-project-slide]")).toHaveCount(showcaseProjects.length);
    await expect(page.locator("[data-project-photo] img")).toHaveCount(showcaseProjects.flatMap(project => project.photos).length);
    await expect(page.locator('[data-project="khadat-villa-ii"], [data-project-logo], [data-project-metadata]')).toHaveCount(0);
    await expect(page.locator("h1")).toHaveText(projectsHero.title[locale]);
    await expect(page.locator("[data-projects-intro]")).toHaveText(projectsHero.intro[locale]);
    await expect(page.locator("[data-projects-hero] .eyebrow")).toHaveText(getCopy(locale).nav.projects);
    await expect(page.locator("[data-projects-intro]")).toHaveCSS("opacity", "1");
    const heroPlacement = await page.locator("[data-projects-hero]").evaluate(hero => ({
      labelBottom: hero.querySelector(".eyebrow")!.getBoundingClientRect().bottom,
      titleTop: hero.querySelector("h1")!.getBoundingClientRect().top,
      introBottom: hero.querySelector("[data-projects-intro]")!.getBoundingClientRect().bottom,
      heroBottom: hero.getBoundingClientRect().bottom,
    }));
    expect(heroPlacement.labelBottom).toBeLessThan(heroPlacement.titleTop);
    expect(heroPlacement.introBottom).toBeLessThanOrEqual(heroPlacement.heroBottom);
    expect(new URL(await page.locator("[data-projects-hero] img").getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(projectsHero.image);
    await expect(page.locator("[data-projects-hero] nav a")).toHaveAttribute("href", `/${locale}`);
    await expect(page.locator("[data-project-total]")).toHaveText(String(showcaseProjects.length).padStart(2,"0"));
    for (const [index, project] of showcaseProjects.entries()) {
      await expect(carousel).toHaveAttribute("data-active-index",String(index));
      await expect(page.locator("[data-project-name]")).toHaveText(project.name[locale]);
      await expect(page.locator("[data-project-current]")).toHaveText(String(index+1).padStart(2,"0"));
      const active = page.locator('[data-slide-position="active"]');
      await expect(active).toHaveAttribute("data-project-slide",project.id);
      await expect(active.locator("img")).toHaveCount(project.photos.length);
      for (const [photoIndex, path] of project.photos.entries()) {
        const image = active.locator("img").nth(photoIndex);
        expect(new URL(await image.getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(path);
        await expect(image).toHaveCSS("object-fit","contain");
        await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).complete && (node as HTMLImageElement).naturalWidth > 0)).toBe(true);
        if (project.photos.length>1) {
          await page.locator(`[data-project-photo-choice="${photoIndex}"]`).click();
          await expect(active.locator('[data-active-photo="true"] img')).toHaveAttribute("alt",project.name[locale]);
          expect(new URL(await active.locator('[data-active-photo="true"] img').getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(path);
          await expect(page.locator("[data-project-current]")).toHaveText(String(index+1).padStart(2,"0"));
        }
      }
      await page.locator("[data-project-next]").click();
    }
    await expect(carousel).toHaveAttribute("data-active-index","0");
    const sources = await page.locator("[data-project-photo] img").evaluateAll(images => images.map(image => new URL((image as HTMLImageElement).src).searchParams.get("url")));
    expect(new Set(sources).size).toBe(showcaseProjects.flatMap(project => project.photos).length);
    await noOverflow(page);
    const removed = await page.goto(`/${locale}/projects/khadat-townhouse-villa-2`); expect(removed?.status()).toBe(404);
  }
  expect(errors).toEqual([]);
});

async function swipeProject(page: Page, direction: "left"|"right", touch: boolean) {
  const viewport = page.locator("[data-project-viewport]");
  await viewport.scrollIntoViewIfNeeded();
  const box=(await viewport.boundingBox())!;
  const y=box.y+box.height/2;
  const active=(await page.locator('[data-slide-position="active"]').boundingBox())!;
  const next=(await page.locator('[data-slide-position="next"]').boundingBox())!;
  const step=Math.max(80,Math.abs(next.x+next.width/2-active.x-active.width/2));
  const sign=direction==="left"?-1:1;
  const start=box.x+box.width/2-sign*step*.4;
  const end=start+sign*step*.85;
  if(touch){
    const client=await page.context().newCDPSession(page);
    await client.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:start,y}]});
    for(let i=1;i<=8;i++)await client.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:start+(end-start)*i/8,y}]});
    await client.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
    await client.detach();
  }else{
    await page.mouse.move(start,y);await page.mouse.down();await page.mouse.move(end,y,{steps:10});await page.mouse.up();
  }
}

async function expectCenteredProject(page: Page, index: number) {
  await expect(page.locator('[data-project-carousel]')).toHaveAttribute('data-active-index', String(index));
  await expect(page.locator('[data-project-name]')).toHaveText(showcaseProjects[index].name.mn);
  await expect(page.locator('[data-project-current]')).toHaveText(String(index + 1).padStart(2, '0'));
  const active = page.locator('[data-slide-position="active"]');
  await expect(active).toHaveAttribute('data-project-slide', showcaseProjects[index].id);
  await expect(active).toHaveCSS('opacity', '1');
  await expect.poll(async () => {
    const image = (await active.boundingBox())!;
    const frame = (await page.locator('[data-project-viewport]').boundingBox())!;
    return Math.abs(image.x + image.width / 2 - frame.x - frame.width / 2);
  }).toBeLessThan(2);
  await expect(page.locator('[data-project-viewport]')).toHaveAttribute('data-dragging', 'false');
}

async function prepareProjectPointer(page: Page) {
  await page.mouse.move(2, 2);
  await page.goto('/mn/projects');
  const viewport = page.locator('[data-project-viewport]');
  await viewport.scrollIntoViewIfNeeded();
  await expectCenteredProject(page, 0);
  await viewport.evaluate(element => element.addEventListener('pointerdown', event => {
    (element as HTMLElement).dataset.testPointerId = String((event as PointerEvent).pointerId);
  }));
  const frame = (await viewport.boundingBox())!;
  const active = (await page.locator('[data-slide-position="active"]').boundingBox())!;
  const next = (await page.locator('[data-slide-position="next"]').boundingBox())!;
  const step = Math.max(80, Math.abs(next.x + next.width / 2 - active.x - active.width / 2));
  return { viewport, frame, step };
}

test('Projects carousel keeps dragging beyond all four edges and the browser viewport', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Mobile uses the native touch swipe tests.');
  test.setTimeout(120000);
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  for (const edge of ['left', 'right', 'top', 'bottom'] as const) {
    const { viewport, frame, step } = await prepareProjectPointer(page);
    const x = edge === 'left' ? frame.x + 20 : edge === 'right' ? frame.x + frame.width - 20 : frame.x + frame.width / 2;
    const y = frame.y + frame.height / 2;
    const outsideY = edge === 'top' ? -24 : edge === 'bottom' ? page.viewportSize()!.height + 24 : y;
    const outsideX = (distance: number) => edge === 'left' ? frame.x - step * distance : edge === 'right' ? frame.x + frame.width + step * distance : x - step * distance;
    await page.mouse.move(x, y); await page.mouse.down();
    const pointerId = Number(await viewport.getAttribute('data-test-pointer-id'));
    expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(true);
    if (edge === 'top' || edge === 'bottom') await page.mouse.move(x, outsideY);
    await page.mouse.move(outsideX(1.1), outsideY);
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    const first = page.locator(`[data-project-slide="${showcaseProjects[0].id}"]`);
    const outsideTransform = await first.evaluate(element => getComputedStyle(element).transform);
    await page.mouse.move(outsideX(1.8), outsideY); // One fast move while already outside.
    await expect.poll(() => first.evaluate(element => getComputedStyle(element).transform)).not.toBe(outsideTransform);
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(true);
    const expected = edge === 'right' ? showcaseProjects.length - 2 : 2;
    await page.mouse.up();
    await expectCenteredProject(page, expected);
    await expect(page.locator('[data-project-carousel]')).toHaveAttribute('data-following', 'false');
    expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(false);
    const settled = await page.locator('[data-slide-position="active"]').evaluate(element => getComputedStyle(element).transform);
    await page.mouse.move(outsideX(2.1), outsideY);
    await page.waitForTimeout(100);
    expect(await page.locator('[data-slide-position="active"]').evaluate(element => getComputedStyle(element).transform)).toBe(settled);
    await expect(viewport).toHaveAttribute('data-dragging', 'false');
    await noOverflow(page);
  }
  expect(errors).toEqual([]);
});

test('Projects carousel survives unavailable/lost capture and cleans up on cancel or blur', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The fallback paths are checked once; mobile swipe runs separately.');
  test.setTimeout(120000);
  await page.setViewportSize({ width: 1920, height: 1200 });
  const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
  for (const mode of ['unavailable', 'lost'] as const) {
    const { viewport, frame } = await prepareProjectPointer(page);
    if (mode === 'unavailable') await viewport.evaluate(element => {
      element.setPointerCapture = () => { throw new DOMException('Capture unavailable', 'InvalidStateError'); };
    });
    const x = frame.x + 18, y = frame.y + frame.height / 2;
    await page.mouse.move(x, y); await page.mouse.down();
    const pointerId = Number(await viewport.getAttribute('data-test-pointer-id'));
    await page.mouse.move(x + 12, y);
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    if (mode === 'lost') {
      expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(true);
      await viewport.evaluate((element, id) => element.releasePointerCapture(id), pointerId);
    }
    expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(false);
    await page.mouse.move(frame.x - 30, y);
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    const first = page.locator(`[data-project-slide="${showcaseProjects[0].id}"]`);
    const outside = await first.evaluate(element => getComputedStyle(element).transform);
    await page.mouse.move(frame.x - 90, y);
    await expect.poll(() => first.evaluate(element => getComputedStyle(element).transform)).not.toBe(outside);
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    await page.mouse.up();
    await page.mouse.move(2, 2);
    await expectCenteredProject(page, 0);
    await expect(page.locator('[data-project-carousel]')).toHaveAttribute('data-following', 'false');
  }
  for (const ending of ['cancel', 'blur'] as const) {
    const { viewport, frame, step } = await prepareProjectPointer(page);
    const x = frame.x + frame.width / 2, y = frame.y + frame.height / 2;
    await page.mouse.move(x, y); await page.mouse.down();
    await page.mouse.move(x - step * .75, y, { steps: 4 });
    await expect(viewport).toHaveAttribute('data-dragging', 'true');
    const pointerId = Number(await viewport.getAttribute('data-test-pointer-id'));
    if (ending === 'cancel') await viewport.dispatchEvent('pointercancel', { pointerId, pointerType: 'mouse', isPrimary: true });
    else await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await expectCenteredProject(page, 1);
    expect(await viewport.evaluate((element, id) => element.hasPointerCapture(id), pointerId)).toBe(false);
    await page.mouse.move(2, 2); await page.mouse.up();
    await expectCenteredProject(page, 1);
    await expect(page.locator('[data-project-carousel]')).toHaveAttribute('data-following', 'false');
  }
  expect(errors).toEqual([]);
});

test("Projects carousel responds to horizontal wheel scrolling and ignores pointer movement", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "Touch swipe is covered by the native mobile gesture tests.");
  for (const locale of ["mn", "en"] as const) {
    await page.goto(`/${locale}/projects`);
    const carousel = page.locator("[data-project-carousel]");
    const viewport = page.locator("[data-project-viewport]");
    await page.mouse.move(2, 2);
    await viewport.scrollIntoViewIfNeeded();
    const stage = (await viewport.boundingBox())!;
    const x = stage.x + stage.width / 2, y = stage.y + stage.height / 2;
    const center = async (selector: string) => {
      const box = (await page.locator(selector).boundingBox())!;
      return box.x + box.width / 2;
    };
    const expectProject = async (index: number) => {
      await expect(carousel).toHaveAttribute("data-active-index", String(index));
      await expect(page.locator("[data-project-name]")).toHaveText(showcaseProjects[index].name[locale]);
      await expect(page.locator("[data-project-current]")).toHaveText(String(index + 1).padStart(2, "0"));
      const active = page.locator('[data-slide-position="active"]');
      await expect(active).toHaveAttribute("data-project-slide", showcaseProjects[index].id);
      await expect(active.locator('[data-active-photo="true"] img')).toHaveAttribute("alt", showcaseProjects[index].name[locale]);
      await expect(active).toHaveCSS("opacity", "1");
      await expect.poll(async () => Math.abs(await center('[data-slide-position="active"]') - x)).toBeLessThan(2);
      await expect.poll(async () => Math.abs(await center('[data-project-name]') - x)).toBeLessThan(3);
      await expect(viewport).toHaveAttribute("data-dragging", "false");
      await expect(carousel).toHaveAttribute("data-following", "false");
    };
    await expectProject(0);
    const first = page.locator(`[data-project-slide="${showcaseProjects[0].id}"]`);
    const caption = page.locator(`[data-project-caption="${showcaseProjects[0].id}"]`);
    const imageTransform = await first.evaluate(element => getComputedStyle(element).transform);
    const captionTransform = await caption.evaluate(element => getComputedStyle(element).transform);
    await page.mouse.move(x - 100, y, { steps: 6 });
    await page.mouse.move(x + 100, y, { steps: 6 });
    await page.mouse.move(x, y + 30, { steps: 6 });
    await expectProject(0);
    expect(await first.evaluate(element => getComputedStyle(element).transform)).toBe(imageTransform);
    expect(await caption.evaluate(element => getComputedStyle(element).transform)).toBe(captionTransform);
    const scrollBefore = await page.evaluate(() => ({ x: scrollX, y: scrollY }));
    for (const [delta, index] of [[240, 1], [-240, 0], [-240, showcaseProjects.length - 1], [240, 0]]) {
      await page.mouse.wheel(delta, 0);
      await expectProject(index);
      expect(await page.evaluate(() => scrollX)).toBe(scrollBefore.x);
      expect(await page.evaluate(() => scrollY)).toBe(scrollBefore.y);
    }
    await page.mouse.wheel(4, 0); await expectProject(0); // Ignore tiny accidental horizontal movement.
    await page.mouse.wheel(240, 0); await expectProject(1);
    await page.keyboard.down("Shift");
    try {
      await page.mouse.wheel(0, 240); await expectProject(2);
      await page.mouse.wheel(0, -240); await expectProject(1);
    } finally { await page.keyboard.up("Shift"); }
    expect(await page.evaluate(() => scrollY)).toBe(scrollBefore.y);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.mouse.wheel(240, 0); await expectProject(2);
    expect(await page.locator('[data-slide-position="active"]').evaluate(element => parseFloat(getComputedStyle(element).transitionDuration))).toBeLessThan(.02);
    const beforeVertical = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 180);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(beforeVertical + 40);
    await expectProject(2);
    await noOverflow(page);
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
});

test("Projects carousel follows mouse/touch dragging, snaps to the nearest project and preserves clicks", async ({ page }, testInfo) => {
  await page.goto("/mn/projects");
  const carousel = page.locator("[data-project-carousel]");
  const viewport = page.locator("[data-project-viewport]");
  const touch = testInfo.project.name === "mobile";
  const client = touch ? await page.context().newCDPSession(page) : null;
  const down = async (x: number, y: number) => {
    if (client) await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    else { await page.mouse.move(x, y); await page.mouse.down(); }
  };
  const move = async (x: number, y: number) => {
    if (client) await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] });
    else await page.mouse.move(x, y, { steps: 6 });
  };
  const up = async () => {
    if (client) await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    else await page.mouse.up();
  };
  const expectProject = async (index: number, photo = 0) => {
    const project = showcaseProjects[index];
    await expect(carousel).toHaveAttribute("data-active-index", String(index));
    await expect(page.locator("[data-project-name]")).toHaveText(project.name.mn);
    await expect(page.locator("[data-project-current]")).toHaveText(String(index + 1).padStart(2, "0"));
    const active = page.locator('[data-slide-position="active"]');
    await expect(active).toHaveAttribute("data-project-slide", project.id);
    const image = active.locator('[data-active-photo="true"] img');
    await expect(image).toHaveAttribute("alt", project.name.mn);
    expect(new URL(await image.getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(project.photos[photo]);
    await expect(active).toHaveCSS("opacity", "1");
    await expect.poll(async () => {
      const box = (await active.boundingBox())!;
      const stage = (await viewport.boundingBox())!;
      return Math.abs(box.x + box.width / 2 - stage.x - stage.width / 2);
    }).toBeLessThan(2);
    await expect(viewport).toHaveAttribute("data-dragging", "false");
  };
  const beginDrag = async (progress: number) => {
    await viewport.scrollIntoViewIfNeeded();
    const stage = (await viewport.boundingBox())!;
    const active = page.locator('[data-slide-position="active"]');
    const center = (await active.boundingBox())!;
    const caption = (await page.locator('[data-project-name]').boundingBox())!;
    const next = (await page.locator('[data-slide-position="next"]').boundingBox())!;
    const step = Math.max(80, Math.abs(next.x + next.width / 2 - center.x - center.width / 2));
    const transform = await active.evaluate(element => getComputedStyle(element).transform);
    const x = stage.x + stage.width / 2;
    const y = stage.y + stage.height / 2;
    await down(x, y);
    await move(x - step * progress, y);
    return { center, caption, next, transform };
  };

  try {
    await viewport.scrollIntoViewIfNeeded();
    await expectProject(0);
    // Observe normal click delivery rather than inventing a project detail action.
    await viewport.evaluate(element => {
      const target = element as HTMLElement;
      target.dataset.testClicks = "0";
      target.addEventListener("click", () => { target.dataset.testClicks = String(Number(target.dataset.testClicks) + 1); });
    });
    const stage = (await viewport.boundingBox())!;
    const x = stage.x + stage.width / 2, y = stage.y + stage.height / 2;
    if (touch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await expect(viewport).toHaveAttribute("data-test-clicks", "1");
    await down(x, y); await move(x + 3, y); // Ordinary hand jitter remains a click.
    await expect(viewport).toHaveAttribute("data-dragging", "false");
    await up();
    await expect(viewport).toHaveAttribute("data-test-clicks", "2");
    await expectProject(0);

    const held = await beginDrag(.35);
    await expect(viewport).toHaveAttribute("data-dragging", "true");
    const oldCenter = page.locator('[data-slide-position="active"]');
    await expect.poll(() => oldCenter.evaluate(element => getComputedStyle(element).transform)).not.toBe(held.transform);
    const movingCenter = (await oldCenter.boundingBox())!;
    const movingCaption = (await page.locator('[data-project-name]').boundingBox())!;
    const movingNext = (await page.locator('[data-slide-position="next"]').boundingBox())!;
    expect(movingCenter.x + movingCenter.width / 2).toBeLessThan(held.center.x + held.center.width / 2 - 8);
    expect(movingCaption.x + movingCaption.width / 2).toBeLessThan(held.caption.x + held.caption.width / 2 - 8);
    expect(Math.abs((movingCaption.x + movingCaption.width / 2 - held.caption.x - held.caption.width / 2) - (movingCenter.x + movingCenter.width / 2 - held.center.x - held.center.width / 2))).toBeLessThan(8);
    expect(movingNext.x + movingNext.width / 2).toBeLessThan(held.next.x + held.next.width / 2 - 8);
    await expect(oldCenter).toHaveCSS("transition-duration", "0s");
    await up();
    await expectProject(0); // Less than half a step returns to the current project.
    await expect(viewport).toHaveAttribute("data-test-clicks", "2");
    expect(parseFloat(await oldCenter.evaluate(element => getComputedStyle(element).transitionDuration))).toBeGreaterThan(0);

    for (const [progress, index] of [[.75, 1], [-.75, 0], [-.75, showcaseProjects.length - 1], [.75, 0]]) {
      await beginDrag(progress); await up(); await expectProject(index);
    }
    await page.locator("[data-project-next]").click(); await expectProject(1);
    await page.locator("[data-project-prev]").click(); await expectProject(0);
    await viewport.focus();
    await page.keyboard.press("ArrowLeft"); await expectProject(showcaseProjects.length - 1);
    await page.keyboard.press("ArrowRight"); await expectProject(0);

    await page.locator("[data-project-next]").click(); await expectProject(1);
    await beginDrag(.75); await up(); await expectProject(2);
    await page.locator('[data-project-photo-choice="1"]').click(); await expectProject(2, 1);
    await beginDrag(.35); await up(); await expectProject(2, 1);
    await page.locator("[data-project-next]").click(); await expectProject(3);
    await page.locator("[data-project-prev]").click(); await expectProject(2);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await beginDrag(.75); await up(); await expectProject(3);
    await noOverflow(page);
  } finally {
    await client?.detach();
  }
});

test("Projects carousel centers the active project, wraps, supports keyboard/swipe and reduced motion", async ({ page },testInfo) => {
  await page.goto("/mn/projects");
  const carousel=page.locator("[data-project-carousel]");
  const viewport=page.locator("[data-project-viewport]");
  const active=page.locator('[data-slide-position="active"]');
  const width=page.viewportSize()!.width;
  await expect(page.locator("[data-projects-hero]")).toHaveCSS("height",width>=1200?"420px":width>=768?"360px":"320px");
  await viewport.scrollIntoViewIfNeeded();
  await expect(active).toHaveCSS("opacity","1");
  const center=(await active.boundingBox())!;
  const stage=(await viewport.boundingBox())!;
  expect(Math.abs(center.x+center.width/2-stage.x-stage.width/2)).toBeLessThan(2);
  expect(center.x).toBeGreaterThanOrEqual(0);
  expect(center.x+center.width).toBeLessThanOrEqual(width);
  const previous=page.locator('[data-slide-position="previous"]');
  const next=page.locator('[data-slide-position="next"]');
  expect((await previous.boundingBox())!.width).toBeLessThan(center.width);
  expect((await next.boundingBox())!.width).toBeLessThan(center.width);
  expect((await previous.boundingBox())!.x).toBeLessThan(center.x);
  expect((await next.boundingBox())!.x).toBeGreaterThan(center.x);
  expect(Number(await previous.evaluate(element=>getComputedStyle(element).opacity))).toBeLessThan(1);
  expect(await viewport.evaluate(element=>getComputedStyle(element).perspective)).not.toBe("none");
  await page.locator("[data-project-next]").click();await expect(carousel).toHaveAttribute("data-active-index","1");
  await page.locator("[data-project-prev]").click();await expect(carousel).toHaveAttribute("data-active-index","0");
  await page.locator("[data-project-prev]").click();await expect(carousel).toHaveAttribute("data-active-index",String(showcaseProjects.length-1));
  await page.locator("[data-project-next]").click();await expect(carousel).toHaveAttribute("data-active-index","0");
  await viewport.focus();await page.keyboard.press("ArrowRight");await expect(carousel).toHaveAttribute("data-active-index","1");
  await page.keyboard.press("ArrowLeft");await expect(carousel).toHaveAttribute("data-active-index","0");
  await swipeProject(page,"left",testInfo.project.name==="mobile");await expect(carousel).toHaveAttribute("data-active-index","1");
  await swipeProject(page,"right",testInfo.project.name==="mobile");await expect(carousel).toHaveAttribute("data-active-index","0");
  if(testInfo.project.name==="mobile"){
    await viewport.scrollIntoViewIfNeeded();const box=(await viewport.boundingBox())!;const before=await page.evaluate(()=>scrollY);
    const client=await page.context().newCDPSession(page);const x=box.x+box.width/2,y=box.y+box.height*.7;
    await client.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
    for(let i=1;i<=8;i++)await client.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y-i*18}]});
    await client.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await client.detach();
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(before+20);
    await expect(carousel).toHaveAttribute("data-active-index","0");
  }
  await page.locator("footer").scrollIntoViewIfNeeded();await expect(page.locator("footer")).toBeInViewport();
  expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");await noOverflow(page);
  await page.emulateMedia({reducedMotion:"reduce"});
  expect(await active.evaluate(element=>parseFloat(getComputedStyle(element).transitionDuration))).toBeLessThan(.02);
  await page.locator("[data-project-next]").click();await expect(carousel).toHaveAttribute("data-active-index","1");
  await page.setViewportSize({width:320,height:720});await noOverflow(page);
  expect(await page.locator("[data-projects-hero]").evaluate(hero=>hero.querySelector("[data-projects-intro]")!.getBoundingClientRect().bottom<=hero.getBoundingClientRect().bottom)).toBe(true);
});

test("contact map replaces the inquiry form in both languages", async ({ page }) => {
  for (const locale of ["mn", "en"] as const) {
    await page.goto(`/${locale}/contact`);
    await expect(page.locator("main form, main input, main select, main textarea")).toHaveCount(0);
    await expect(page.locator('[data-hero-intro]')).toHaveText(getCopy(locale).contact.intro);
    await expect(page.locator('.contact-social h2')).toHaveCount(0);
    await expect(page.locator(".contact-grid iframe")).toHaveCount(1);
    await expect(page.getByTitle(getCopy(locale).mapTitle)).toHaveAttribute("src", `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&hl=${locale}&output=embed`);
    await expect(page.locator('a[href="tel:+97699091783"]').first()).toBeVisible();
    await expect(page.locator('a[href="tel:+97699214163"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:info@megaplastic.mn"]').first()).toBeVisible();
    expect(await page.locator('a[href*="instagram.com/mp_systems_llc"]').count()).toBeGreaterThan(0);
    expect(await page.locator('a[href*="facebook.com/profile.php?id=100069694122144"]').count()).toBeGreaterThan(0);
    await noOverflow(page);
  }
});

test("technology figures count up without changing width and respect reduced motion",async({page})=>{
  await page.addInitScript(()=>{
    const observed=window as typeof window&{countChanges:Record<string,string[]>};
    observed.countChanges={};
    new MutationObserver(records=>{
      for(const record of records){
        const node=record.target instanceof Element?record.target:record.target.parentElement;
        const counter=node?.closest<HTMLElement>('[data-count-up]');
        const value=counter?.querySelector('[data-count-visual]')?.textContent;
        const key=counter?.dataset.countUp;
        if(key&&value)(observed.countChanges[key]??=[]).push(value);
      }
    }).observe(document,{subtree:true,characterData:true,childList:true});
  });
  await page.goto('/mn/technology');
  const capacity=page.locator('[data-technology-section="capacity"]');
  const counters=capacity.locator('[data-count-up]');
  await capacity.scrollIntoViewIfNeeded();
  const widths=await counters.evaluateAll(elements=>elements.map(element=>element.getBoundingClientRect().width));
  for(const [index,value] of ['13','4,000'].entries()){
    await expect(counters.nth(index)).toHaveAttribute('data-count-state','complete');
    await expect(counters.nth(index).locator('[data-count-visual]')).toHaveText(value);
  }
  const changes=await page.evaluate(()=>(window as typeof window&{countChanges:Record<string,string[]>}).countChanges);
  expect(changes['4,000'].some(value=>Number(value.replaceAll(',',''))>0&&Number(value.replaceAll(',',''))<4000)).toBe(true);
  expect(await counters.evaluateAll(elements=>elements.map(element=>element.getBoundingClientRect().width))).toEqual(widths);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload();
  for(const [index,value] of ['13','4,000'].entries()){
    await expect(counters.nth(index)).toHaveAttribute('data-count-state','complete');
    await expect(counters.nth(index).locator('[data-count-visual]')).toHaveText(value);
  }
  await noOverflow(page);
});

test("responsive home, scroll reveals, hover and reduced motion", async ({ page }, testInfo) => {
  await page.goto("/mn"); await revealAll(page); await expect(page.locator(".reveal-ready:not(.revealed)")).toHaveCount(0); await noOverflow(page);
  await expect(page.locator(".intro-section, .home-product-grid, .technology-feature, .selected-project-grid, .contact-cta")).toHaveCount(0);
  const projectLink = page.locator(".home-hero-buttons").getByRole("link", { name: getCopy("mn").viewProjects });
  await projectLink.click(); await expect(page).toHaveURL(/\/mn\/projects$/); await page.goBack();
  await expect(page.locator(".why-section, .advantage-card")).toHaveCount(0);
  await page.goto("/mn/about"); await revealAll(page);
  await expect(page.locator(".advantage-card")).toHaveCount(6);
  await expect(page.getByText(getCopy("mn").why.body, { exact: true })).toBeVisible();
  await expect(page.locator(".mission-grid, .values-grid, .capability-grid, .brand-groups, .contact-cta")).toHaveCount(0);
  await expect(page.getByAltText(getCopy("mn").aboutHeroPhoto)).toBeVisible();
  if (testInfo.project.name === "desktop") { await page.goto("/mn/products"); const card = page.locator("[data-catalog-category]").first(); await card.scrollIntoViewIfNeeded(); await card.hover(); await expect.poll(async () => card.evaluate(element => getComputedStyle(element).transform)).not.toBe("none"); }
  await page.goto("/mn");
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.reload();
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto"); await expect(page.locator("h1")).toHaveCSS("opacity", "1");
  expect(await page.locator(".hero-glow").evaluate(element => parseFloat(getComputedStyle(element).animationDuration))).toBeLessThan(.02);
  await page.setViewportSize({ width: 320, height: 720 }); await noOverflow(page); await page.goto("/mn/products?category=doors"); await noOverflow(page); await page.goto("/mn/contact"); await noOverflow(page);
});

test("five brand logos scroll evenly, pause and respect reduced motion", async ({ page }, testInfo) => {
  await page.goto("/en");
  const strip = page.locator(".brand-strip"); const track = strip.locator(".brand-track");
  await strip.scrollIntoViewIfNeeded(); await page.mouse.move(0, 0);
  await expect(strip.getByRole("img")).toHaveCount(5);
  await expect(strip.getByRole("img", { name: "GRAF Synergy", exact: true })).toBeVisible();
  await expect(strip.getByRole("img", { name: "FOM Group", exact: true })).toBeVisible();
  await expect.poll(() => strip.locator("img").evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  const slots = await strip.locator(".brand-logo-group:not(.brand-logo-group-copy) > li").evaluateAll(items => items.map(item => { const rect = item.getBoundingClientRect(); return { top: rect.top, width: rect.width }; }));
  expect(new Set(slots.map(slot => Math.round(slot.top))).size).toBe(1);
  expect(Math.max(...slots.map(slot => slot.width)) - Math.min(...slots.map(slot => slot.width))).toBeLessThan(1);
  await expect(track).toHaveCSS("animation-play-state", "running");
  const initialTransform = await track.evaluate(element => getComputedStyle(element).transform);
  await expect.poll(() => track.evaluate(element => getComputedStyle(element).transform)).not.toBe(initialTransform);
  await expect(strip.locator("button")).toHaveCount(0);
  await strip.locator(".brand-marquee").focus(); await expect(track).toHaveCSS("animation-play-state", "paused");
  await expect.poll(() => track.evaluate(element => element.getAnimations().every(animation => animation.playState === "paused" && !animation.pending))).toBe(true);
  const frozenTransform = await track.evaluate(element => getComputedStyle(element).transform);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  expect(await track.evaluate(element => getComputedStyle(element).transform)).toBe(frozenTransform);
  await strip.locator(".brand-marquee").evaluate(element => (element as HTMLElement).blur());
  await expect(track).toHaveCSS("animation-play-state", "running");
  if (testInfo.project.name === "desktop") {
    await strip.locator(".brand-marquee").hover(); await expect(track).toHaveCSS("animation-play-state", "paused");
    await page.mouse.move(0, 0); await expect(track).toHaveCSS("animation-play-state", "running");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(track).toHaveCSS("animation-name", "none");
  await expect(strip.locator(".brand-logo-group-copy")).toBeHidden();
  await strip.getByRole("img", { name: "FOM Group", exact: true }).scrollIntoViewIfNeeded();
  await noOverflow(page);
  await page.goto("/mn"); await page.locator(".brand-strip").scrollIntoViewIfNeeded();
  await expect(page.getByRole("group", { name: getCopy("mn").brandStrip.logos })).toBeVisible();
  await expect(page.locator(".brand-strip button")).toHaveCount(0);
});

test("localized missing pages return a real 404", async ({ page }) => {
  const response = await page.goto("/en/unknown-page"); expect(response?.status()).toBe(404); await expect(page.locator("h1")).toHaveText("This page couldn't be found."); await noOverflow(page);
});

test("inner-page hero motion is disabled when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  for (const path of ["about","projects","products","technology","contact","products/pvc-windows"]) {
    await page.goto(`/mn/${path}`);
    await expect(page.locator("h1")).toHaveCSS("animation-name","none");
    await expect(page.locator("h1")).toHaveCSS("opacity","1");
    await expect(page.locator("h1")).toHaveCSS("transform","none");
    await expect(page.locator(".hero-ambient-glow")).toHaveCSS("animation-name","none");
    for (const image of await page.locator(".hero-image-reveal").all()) {
      await expect(image).toHaveCSS("animation-name","none");
      await expect(image).toHaveCSS("transform","none");
    }
    await noOverflow(page);
  }
});

test("every supplied system opens its complete bilingual product modal",async({page},testInfo)=>{
  test.skip(testInfo.project.name!=="desktop","All 18 systems are checked once; modal layouts and controls run on every viewport.");
  test.setTimeout(180000);
  const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));
  for(const locale of ["mn","en"] as const)for(const category of systemCategories){
    await page.goto(`/${locale}/products?category=${category.id}`);
    const products=systemProducts.filter(product=>product.category===category.id);
    await expect(page.locator("[data-system-product]")).toHaveCount(products.length);
    for(const product of products){
      const trigger=page.locator(`[data-system-product="${product.id}"]`).getByRole("button");
      await trigger.click();
      const modal=page.locator("dialog[data-product-modal]");
      await expect(modal).toBeVisible();
      await expect(modal.locator("h2")).toHaveText(product.name[locale]);
      await expect(modal.locator("#system-product-description")).toHaveText(product.description[locale]);
      await expect(modal.locator("[data-product-specifications] li")).toHaveText(productSpecifications[product.id].items[locale]);
      await expect(modal.locator("[data-product-advantages] li")).toHaveCount(product.advantageIndices.length);
      await expect(modal.getByRole("link",{name:locale==="mn"?"Үнийн санал авах":"Request a quote",exact:true})).toHaveCount(0);
      await expect(modal).not.toContainText(locale==="mn"?"Техникийн үзүүлэлтүүдийг захиалгын өмнө баталгаажуулна.":"Technical specifications are to be confirmed before ordering.");
      await expect(modal.locator('[class*="imageNote"]')).toHaveCount(0);
      await modal.getByRole("button",{name:locale==="mn"?"Хаах":"Close",exact:true}).click();
      await expect(modal).not.toBeVisible();
    }
  }
  expect(errors).toEqual([]);
});

test("technology retains requested sections and removes retired cards, diagrams and CTAs",async({page})=>{
  for(const locale of ["mn","en"] as const){
    await page.goto(`/${locale}/technology`);
    await expect(page.locator("h1")).toHaveText(technologyContent.hero.title[locale]);
    const order=await page.locator("[data-technology-section]").evaluateAll(sections=>sections.map(section=>section.getAttribute("data-technology-section")));
    expect(order).toEqual(["capacity","cnc","metal","brands"]);
    await expect(page.locator('[data-technology-section="capacity"]')).toContainText("13");
    await expect(page.locator('[data-technology-section="capacity"]')).toContainText("4,000");
    for(const paragraph of [...technologyContent.cnc.graf.paragraphs,...technologyContent.cnc.fom.paragraphs,technologyContent.metal.body])await expect(page.getByText(paragraph[locale],{exact:true})).toHaveCount(1);
    await expect(page.getByText(technologyContent.metal.capacity[locale],{exact:true})).toHaveCount(1);
    await expect(page.locator("[data-technology-brand]")).toHaveCount(6);
    await expect(page.locator('[data-technology-section="glass"], [data-technology-section="process"], #manufacturing-process, [class*="glassTopics"], [class*="factoryReference"]')).toHaveCount(0);
    await expect(page.locator('main img[src*="%2Fimages%2Ftechnology%2F"], main img[src*="profile-processing"]')).toHaveCount(0);
    await expect(page.locator('[class*="caption"], .image-caption, [data-solution-contact]')).toHaveCount(0);
    await revealAll(page);
    const fomCopy=page.locator('[data-technology-section="cnc"]').getByRole('heading',{name:'FOM Group',exact:true}).locator('..');
    const fomPhoto=fomCopy.locator('..').locator('img');
    expect(new URL(await fomPhoto.getAttribute('src')??'', 'http://localhost').searchParams.get('url')).toBe(technologyContent.cnc.fom.image);
    const copyBox=(await fomCopy.boundingBox())!;
    const photoBox=(await fomPhoto.boundingBox())!;
    if(page.viewportSize()!.width>760)expect(photoBox.x).toBeGreaterThanOrEqual(copyBox.x+copyBox.width);
    else expect(photoBox.y).toBeGreaterThanOrEqual(copyBox.y+copyBox.height);
    await expect.poll(()=>page.locator("main img").evaluateAll(images=>images.every(image=>(image as HTMLImageElement).complete&&(image as HTMLImageElement).naturalWidth>0))).toBe(true);
    await noOverflow(page);
    for(const from of ["technology","products"]){
      await page.goto(`/${locale}/${from}`);
      await expect(page.locator('[data-solution-contact]')).toHaveCount(0);
      await expect(page.getByRole('link',{name:locale==="mn"?"Үнийн санал авах":"Request a quote",exact:true})).toHaveCount(0);
      await expect(page.locator('[data-category-grid] [class*="categoryPhoto"] > span')).toHaveCount(0);
    }
  }
});
