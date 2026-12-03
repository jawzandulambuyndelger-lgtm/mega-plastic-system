import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync } from "node:fs";
import { products, projects, homeProductSlugs, referenceImages, company } from "../src/lib/content.ts";
import { copy, locales } from "../src/lib/i18n.ts";
import {systemCategories,systemProducts} from "../src/lib/product-catalog.ts";
import {productSpecifications} from "../src/lib/product-specifications.ts";
import {technologyContent} from "../src/lib/technology-content.ts";

test("catalogue contains unique bilingual products and project scopes", () => {
  assert.equal(products.length, 18); assert.equal(projects.length, 10); assert.equal(homeProductSlugs.length, 12);
  assert.equal(new Set(products.map(item => item.slug)).size, products.length);
  assert.equal(new Set(projects.map(item => item.slug)).size, projects.length);
  for (const item of [...products, ...projects]) for (const locale of locales) {
    assert.ok(item.name[locale].length); assert.ok(item.description[locale].length);
    if ("features" in item) for (const feature of item.features) assert.ok(feature[locale].length);
    if ("scope" in item) for (const scope of item.scope) assert.ok(scope[locale].length);
  }
});
test("all content images exist and six door posters remain independent", () => {
  for (const item of [...products, ...projects]) if (item.image) assert.ok(existsSync(`public${item.image}`), item.image);
  for (const item of referenceImages) assert.ok(existsSync(`public${item.src}`));
  const doors = products.filter(item => item.category === "doors");
  assert.equal(doors.length, 6); assert.equal(new Set(doors.map(item => item.image)).size, 6);
  assert.ok(doors.every(item => item.image && item.imageType === "poster"));
});
test("related products and homepage categories resolve to real products", () => {
  for (const project of projects) for (const slug of project.related) assert.ok(products.some(item => item.slug === slug), slug);
  for (const slug of homeProductSlugs) assert.ok(products.some(item => item.slug === slug), slug);
});
test("translation dictionaries have identical keys and no empty text", () => {
  function walk(mn: unknown, en: unknown, path = "") {
    if (typeof mn === "string") { assert.equal(typeof en, "string", path); assert.ok(mn.length && (en as string).length, path); return; }
    const a = mn as Record<string, unknown>; const b = en as Record<string, unknown>;
    assert.deepEqual(Object.keys(a), Object.keys(b), path);
    for (const key of Object.keys(a)) walk(a[key], b[key], `${path}.${key}`);
  }
  walk(copy.mn, copy.en);
  assert.equal(Object.keys(copy.mn.nav).length, 6);
});
test("company details preserve the supplied identity and contact information", () => {
  assert.equal(company.established, "2013"); assert.equal(company.email, "info@megaplastic.mn");
  assert.deepEqual(company.phones.map(item => item.href), ["tel:+97699091783", "tel:+97699214163"]);
});

test("the new catalogue contains exactly the three supplied categories and all 18 systems",()=>{
  assert.deepEqual(systemCategories.map(category=>category.id),["windows","doors","facades"]);
  assert.equal(systemProducts.length,18);
  assert.equal(new Set(systemProducts.map(product=>product.id)).size,18);
  assert.deepEqual(systemCategories.map(category=>systemProducts.filter(product=>product.category===category.id).length),[6,7,5]);
  assert.deepEqual(new Set(systemProducts.map(product=>product.id)),new Set(Object.keys(productSpecifications)));
  assert.equal(systemProducts.find(product=>product.id==="rehau-synego")!.description.mn,"80 мм өргөнтэй, 6–7 камертай, 3 эгнээ EPDM жийргэвчтэй, эрс тэс хүйтэн уур амьсгалд зориулсан өндөр дулаан тусгаарлагчтай систем.");
  assert.equal(systemProducts.find(product=>product.id==="alucobond")!.description.mn,"MURATORI CNC машинаар өдөрт 500 м² хүртэл зүсэж нугалсан, галд тэсвэртэй агаар сэлгэлттэй металл фасад.");
});

test("all supplied technical values and descriptions remain complete in both languages",()=>{
  const counts=[5,5,5,5,4,4,4,4,3,3,4,2,3,4,4,4,3,3];
  const numbers=(text:string)=>text.match(/\d+(?:[.,]\d+)*/g)??[];
  systemProducts.forEach((product,index)=>{
    const specification=productSpecifications[product.id];
    assert.equal(specification.verification,"requires-confirmation");
    assert.equal(specification.items.mn.length,counts[index]);
    assert.equal(specification.items.en.length,counts[index]);
    assert.ok(product.name.mn&&product.name.en&&product.description.mn&&product.description.en);
    assert.deepEqual(numbers(product.description.mn),numbers(product.description.en),product.id);
    specification.items.mn.forEach((item,i)=>assert.deepEqual(numbers(item),numbers(specification.items.en[i]),`${product.id}: ${item}`));
    for(const i of product.advantageIndices)assert.ok(specification.items.mn[i],`${product.id}: advantage must use a supplied fact`);
  });
  assert.ok(productSpecifications["rehau-synego"].items.mn.includes("Дулаан тусгаарлалт (Uf = 0.94) Вт/м²К"));
  assert.equal(productSpecifications["fire-resistant-doors"].items.mn[0],"Галд тэсвэрлэх зэрэглэл E15, E30, EI30, EI60");
  assert.ok(productSpecifications["alutech-alt-f50"].items.mn.includes("Салхины даац 2400 Па (EN 13830)"));
});

test("technology retains supplied capacity, source paragraphs and brands without removed sections",()=>{
  assert.deepEqual(technologyContent.capacity.map(item=>item.value),["13","4,000"]);
  assert.equal(technologyContent.metal.capacity.mn,"Өдөрт 500 м² хүртэл");
  assert.equal(technologyContent.cnc.graf.paragraphs.length,2);
  assert.deepEqual(technologyContent.brands.items.map(item=>item.name),["GRAF Synergy","FOM Group","REHAU","OXY","ALURON","ALUTECH"]);
  assert.ok(!("process" in technologyContent));
  assert.ok(!("glass" in technologyContent));
  assert.equal(technologyContent.cnc.fom.image,"/images/factory/fom-fmc-340.png");
  assert.ok(!("image" in technologyContent.metal));
  assert.ok(!JSON.stringify({systemCategories,systemProducts,technologyContent,copy}).includes("профайл"));
  assert.equal(copy.mn.contact.intro,"Төслөө ярилцъя. Манай багтай утас, имэйл эсвэл сошиал сувгаар холбогдоорой.");
  for(const image of [...systemCategories.map(item=>item.image),...systemProducts.flatMap(item=>item.image?[item.image]:[]),technologyContent.cnc.graf.image,technologyContent.cnc.fom.image])assert.ok(existsSync(`public${image}`),image);
});
