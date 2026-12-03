import sharp from "sharp";
import { existsSync } from "node:fs";
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("source-assets");
const dest = path.resolve("public/images");
for (const folder of ["brand", "products", "projects", "factory", "references", "home", "about"]) {
  await mkdir(path.join(dest, folder), { recursive: true });
}
const sources = {
  logo: "01_company_logo/megaplastic-logo-original.webp",
  khadat: "02_project_and_building_images/private-house-project.webp",
  technician: "03_factory_and_equipment/equipment-technician.webp",
  operation: "03_factory_and_equipment/factory-machine-operation.webp",
  profile: "07_other_company_visuals/window-profile-product-reference.webp",
  interior: "07_other_company_visuals/glass-window-interior-visual.webp",
  homepage: "08_homepage_visuals/glass-facade-hero.png",
  logoReference: "10_logo_reference/light-logo-reference.png",
  about: "11_about_visuals/glass-entrance.png",
  projectsHero: "12_projects_visuals/megaplastic-projects-poster.png",
};
if (existsSync(path.join(root, sources.homepage))) {
  await sharp(path.join(root, sources.homepage)).webp({ quality: 92, effort: 6 }).toFile(path.join(dest, "home/glass-facade-hero.webp"));
}
if (existsSync(path.join(root, sources.about))) {
  await sharp(path.join(root, sources.about)).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 91, effort: 6 }).toFile(path.join(dest, "about/glass-entrance-hero.webp"));
}
if (existsSync(path.join(root, sources.projectsHero))) {
  await sharp(path.join(root, sources.projectsHero)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 93, effort: 6 }).toFile(path.join(dest, "projects/projects-hero-poster.webp"));
}
await copyFile(path.join(root, sources.logo), path.join(dest, "brand/logo-original.webp"));
// Only surplus white margin is removed. Logo artwork and original file are preserved.
await sharp(path.join(root, sources.logo)).extract({ left: 30, top: 115, width: 495, height: 282 }).webp({ quality: 95 }).toFile(path.join(dest, "brand/logo.webp"));
await import("./prepare-logo-variants.mjs");
await sharp(path.join(root, sources.logo)).resize(180, 180).png().toFile("public/apple-icon.png");
await sharp(path.join(root, sources.logo)).resize(64, 64).png().toFile("public/favicon.png");
// Photograph inside the supplied KHADAT VILLA-2 poster; no content is generated.
await sharp(path.join(root, sources.khadat)).extract({ left: 338, top: 464, width: 785, height: 735 }).webp({ quality: 91 }).toFile(path.join(dest, "projects/khadat-villa-2.webp"));
await copyFile(path.join(root, sources.khadat), path.join(dest, "projects/khadat-villa-2-original.webp"));
await copyFile(path.join(root, sources.technician), path.join(dest, "factory/graf-technician.webp"));
await copyFile(path.join(root, sources.operation), path.join(dest, "factory/profile-processing.webp"));
await copyFile(path.join(root, sources.profile), path.join(dest, "products/pvc-profile.webp"));
await sharp(path.join(root, sources.interior)).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 88 }).toFile(path.join(dest, "references/window-interior.webp"));
const doorSlugs = ["exterior-doors", "fire-doors", "insulated-garage-doors", "high-speed-curtain-doors", "loading-dock-systems", "interior-doors"];
for (let i = 0; i < doorSlugs.length; i++) {
  const source = `06_door_product_cleaned_for_website/${String(i + 1).padStart(2, "0")}-megaplastic-door-${String(i + 1).padStart(2, "0")}.png`;
  await sharp(path.join(root, source)).webp({ quality: 93 }).toFile(path.join(dest, `products/${doorSlugs[i]}.webp`));
}
// Unmatched supplied visuals stay outside named project galleries.
for (const name of ["aerial-residential-project", "commercial-building-project", "highrise-building-project", "residential-towers"]) {
  await copyFile(path.join(root, `02_project_and_building_images/${name}.webp`), path.join(dest, `references/${name}.webp`));
}
await writeFile(path.join(dest, "asset-provenance.json"), JSON.stringify({
  archive: "MEGAPLASTIC_ALL_USER_IMAGES.zip",
  notes: "Original company assets were supplied in MEGAPLASTIC_ALL_USER_IMAGES.zip. The homepage facade, About entrance visual and white/cyan logo reference were supplied separately by the user on 2026-12-02. The hero visuals are not assigned to a named completed project. Company logo variants retain the original artwork and the requested colour treatment. Khadat Villa 2 remains matched to its supplied poster. Door posters remain independent and uncropped. Official brand artwork has a separate source manifest in images/brands; the partner/brand heading uses company-supplied wording.",
  sources,
  doorSlugs,
}, null, 2));
console.log("Prepared original-logo derivatives, six independent door posters, factory photographs, and documented company reference images.");
