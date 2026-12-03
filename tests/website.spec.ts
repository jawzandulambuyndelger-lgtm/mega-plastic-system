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

async function setProjectProgress(page: Page, progress: number) {
  await page.evaluate(progress => {
    const section = document.querySelector<HTMLElement>("[data-projects-scroll]")!;
    const stage = section.querySelector<HTMLElement>("[data-project-stage]")!;
    const steps = section.querySelectorAll("[data-project-card]").length - 1;
    const start = section.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top);
    const step = (section.offsetHeight - stage.offsetHeight) / steps;
    window.scrollTo({ top: start + step * progress, behavior: "instant" });
  }, progress);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

test("Projects contains the selected hero, unique photos and only names below images", async ({ page, request }) => {
  const errors: string[] = []; page.on("pageerror", error => errors.push(error.message));
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/projects/");
  for (const locale of ["mn", "en"] as const) {
    await page.goto(`/${locale}/projects`);
    const cards = page.locator("[data-project-card]");
    await expect(cards).toHaveCount(16);
    await expect(page.locator("[data-project-photo] img")).toHaveCount(16);
    await expect(page.locator('[data-project="khadat-villa-ii"]')).toHaveCount(0);
    await expect(page.locator("[data-project-logo]")).toHaveCount(0);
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
    const expected = showcaseProjects.flatMap(project => project.photos.map(image => ({ image, name: project.name[locale] })));
    for (const [index, item] of expected.entries()) {
      const card = cards.nth(index);
      await expect(card.locator("h2")).toHaveText(item.name);
      await expect(card.locator("img")).toHaveCount(1);
      await expect(card.locator("a,button,p,svg,time,[data-project-logo]")).toHaveCount(0);
      expect((await card.innerText()).trim()).toBe(item.name);
      const image = card.locator("img");
      expect(new URL(await image.getAttribute("src") ?? "", "http://localhost").searchParams.get("url")).toBe(item.image);
      await expect(image).toHaveCSS("object-fit", "cover");
      if (page.viewportSize()!.width >= 768) await setProjectProgress(page, index);
      else await page.locator("[data-project-track]").evaluate((track, index) => {
        const cards = track.querySelectorAll<HTMLElement>("[data-project-card]");
        (track as HTMLElement).scrollLeft = cards[index].offsetLeft - 18;
      }, index);
      await expect.poll(() => image.evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }
    const sources = await page.locator("[data-project-photo] img").evaluateAll(images => images.map(image => new URL((image as HTMLImageElement).src).searchParams.get("url")));
    expect(new Set(sources).size).toBe(16);
    await noOverflow(page);
    const removed = await page.goto(`/${locale}/projects/khadat-townhouse-villa-2`); expect(removed?.status()).toBe(404);
  }
  expect(errors).toEqual([]);
});

test("Projects enter from the right, overlap, release scrolling and support reduced motion", async ({ page }) => {
  await page.goto("/mn/projects");
  const section = page.locator("[data-projects-scroll]");
  const cards = page.locator("[data-project-card]");
  const width = page.viewportSize()!.width;
  await expect(page.locator("[data-projects-hero]")).toHaveCSS("height", width >= 1200 ? "420px" : width >= 768 ? "360px" : "320px");
  if (width >= 768) {
    await expect(section).toHaveAttribute("data-stack-mode", "scroll");
    await setProjectProgress(page, 0);
    const first = (await cards.nth(0).boundingBox())!;
    const next = (await cards.nth(1).boundingBox())!;
    expect(next.x).toBeGreaterThanOrEqual(width);
    await setProjectProgress(page, .75);
    const firstMoving = (await cards.nth(0).boundingBox())!;
    const nextMoving = (await cards.nth(1).boundingBox())!;
    expect(nextMoving.x).toBeLessThan(next.x);
    expect(nextMoving.x).toBeLessThan(firstMoving.x + firstMoving.width);
    expect(firstMoving.x).toBeLessThan(first.x);
    expect(firstMoving.width).toBeCloseTo(first.width, 1);
    expect(firstMoving.height).toBeCloseTo(first.height, 1);
    const hit = await page.evaluate(({x,y}) => document.elementFromPoint(x,y)?.closest("[data-project-card]")?.getAttribute("data-project-card"), { x: nextMoving.x + 30, y: nextMoving.y + 30 });
    expect(hit).toBe(await cards.nth(1).getAttribute("data-project-card"));
    await setProjectProgress(page, 1);
    const firstBehind = (await cards.nth(0).boundingBox())!;
    const nextActive = (await cards.nth(1).boundingBox())!;
    expect(nextActive.x - firstBehind.x).toBeCloseTo(width >= 1200 ? 100 : 80, 0);
    await setProjectProgress(page, .25);
    expect((await cards.nth(1).boundingBox())!.x).toBeGreaterThan(nextMoving.x);
    await setProjectProgress(page, 15);
    const last = (await cards.last().boundingBox())!;
    expect(last.x).toBeGreaterThanOrEqual(0);
    expect(last.x + last.width).toBeLessThanOrEqual(width);
    await page.evaluate(() => window.scrollBy({top:300,behavior:"instant"}));
    await expect.poll(async () => (await cards.last().boundingBox())!.y).toBeLessThan(last.y - 100);
  } else {
    await expect(section).toHaveAttribute("data-stack-mode", "swipe");
    const track = page.locator("[data-project-track]");
    await expect(cards.first()).toHaveCSS("width", "320px");
    await expect(cards.first()).toHaveCSS("height", "350px");
    await track.focus(); await page.keyboard.press("ArrowRight");
    await expect.poll(() => track.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    await track.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    await expect.poll(async () => (await cards.last().boundingBox())!.x).toBeLessThan(width);
  }
  const placement = await cards.first().evaluate(card => ({ photo:card.querySelector("[data-project-photo]")!.getBoundingClientRect().bottom, name:card.querySelector("h2")!.getBoundingClientRect().top }));
  expect(placement.name).toBeGreaterThanOrEqual(placement.photo - 1);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(page.locator("footer")).toBeInViewport();
  await noOverflow(page);
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.reload();
  await expect(section).toHaveAttribute("data-stack-mode", "static");
  await expect(page.locator("[data-project-stage]")).toHaveCSS("position", "static");
  await expect(cards.last()).toHaveCSS("transform", "none");
  await cards.last().scrollIntoViewIfNeeded();
  await expect(cards.last()).toBeInViewport();
  await page.setViewportSize({ width: 320, height: 720 });
  await noOverflow(page);
  expect(await page.locator("[data-projects-hero]").evaluate(hero => hero.querySelector("[data-projects-intro]")!.getBoundingClientRect().bottom <= hero.getBoundingClientRect().bottom)).toBe(true);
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
