# Цонхны картын зураг шинэчилсэн тайлан

Цонхны 6 карт хэрэглэгчийн илгээсэн өөр өөр профилийн огтлолын зургуудтай холбогдсон. Зургийг тайрах, сунгах, дэвсгэр, бичиг, лого, өнгийг засварлахгүйгээр эх PNG файлуудаар нь хуулсан. Бүх картын одоо байгаа цайвар хүрээ, хэмжээ болон `object-fit: contain` тохиргоог хадгалсан.

## Өөрчилсөн кодын файлууд

- [src/lib/product-catalog.ts](C:/Users/jawzandulam/.t3/projects/megaplastic/src/lib/product-catalog.ts) — цонхны 6 бүтээгдэхүүнд зөвхөн картын зургийн `cardImage` холбоос нэмсэн.
- [src/components/catalog.tsx](C:/Users/jawzandulam/.t3/projects/megaplastic/src/components/catalog.tsx) — `cardImage` байвал карт дээр ашиглаж, бусад бүтээгдэхүүний одоогийн зураг оноолтыг хадгалсан.

## Шинээр нэмсэн 6 зураг

| Бүтээгдэхүүн | Эхээр нь хуулсан файл |
|---|---|
| REHAU Euro-Design 60 | [rehau-euro-design-60.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/rehau-euro-design-60.png) |
| REHAU Euro-Design 70 | [rehau-euro-design-70.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/rehau-euro-design-70.png) |
| REHAU Brillant-Design | [rehau-brillant-design.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/rehau-brillant-design.png) |
| REHAU SYNEGO | [rehau-synego.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/rehau-synego.png) |
| REHAU HST / Patio Sliding | [rehau-sliding.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/rehau-sliding.png) |
| ALURON AS 75 | [aluron-as-75.png](C:/Users/jawzandulam/.t3/projects/megaplastic/public/images/products/windows/aluron-as-75.png) |

Нэмж үүсгэсэн тайлан: [WINDOW_CARD_IMAGES_REPORT.md](C:/Users/jawzandulam/.t3/projects/megaplastic/WINDOW_CARD_IMAGES_REPORT.md).

## Шалгалт

- `npm run build`, `npm run lint`, `npm run typecheck` амжилттай.
- Өгөгдлийн тест 8/8 амжилттай.
- Монгол, Англи хэл тус бүрийн 1440 × 1000 desktop болон 390 × 844 mobile харагдацад 6 картын зураг зөв холбоостой, ачаалагдсан: нийт 24/24.
- Зургийн бүх хүрээ тухайн viewport дээр ижил хэмжээтэй. `contain` тохиргоотой, хөндлөн overflow үүсээгүй.
- Desktop-ийн хоёр мөр болон mobile харагдацыг зургаар шалгасан.
- Бүх 6 зургийн хуулбар эх attachment-тайгаа SHA-256 hash-аар ижил.
- Popup-ийн 6 бүтээгдэхүүний өмнөх зураг оноолт өөрчлөгдөөгүйг browser болон data шалгалтаар баталгаажуулсан.
- Бүтээгдэхүүний нэр, тодорхойлолт, техникийн үзүүлэлт, Хаалга/Фасадын бүх бүтээгдэхүүний өгөгдөл хэвээр.
- CSS, popup компонент, navigation, Header, Footer болон бусад хуудасны файлууд өөрчлөгдөөгүй.

## Дуусаагүй хэсэг: ангиллын 3 шинэ 3D зураг

Ангиллын Цонх, Хаалга, Фасад гэсэн 3 шинэ 3D зургийг үүсгээгүй. Одоогийн ангиллын зураг болон style-ийг хэвээр үлдээсэн.

API/CLI хувилбарыг ашиглах зөвшөөрөл авсан боловч `OPENAI_API_KEY` орчинд байгаагүй бөгөөд аюулгүй түлхүүр оруулах хүсэлт цуцлагдсан. Image API дуудлага хийгээгүй; шинэ AI зураг үүсгээгүй.

[imagegen SKILL.md](C:/Users/jawzandulam/.codex/skills/.system/imagegen/SKILL.md)-ийн fallback CLI заалт: “Requires `OPENAI_API_KEY`.”

Бэлтгэсэн 3 тусдаа зургийн prompt set: [category-prompts.jsonl](C:/Users/jawzandulam/.t3/projects/megaplastic/artifacts/window-category-update/category-prompts.jsonl). Эдгээр нь 2048 × 1152 хэмжээтэй, цайвар студийн дэвсгэртэй, текст, лого, watermark-гүй ерөнхий ангиллын дүрслэлд зориулагдсан; үйлдвэрлэгчийн баталгаатай системийн зураг гэж танилцуулахгүй.
