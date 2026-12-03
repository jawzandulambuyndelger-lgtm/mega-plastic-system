import type { Localized } from "./i18n.ts";

// Transcribed from the user's brief. These are supplied values, not independently
// verified manufacturer declarations. Keep the Mongolian source strings intact.
const supplied = (mn: string[], en: string[]) => ({ items: { mn, en } as Localized<string[]>, verification: "requires-confirmation" as const });

export const productSpecifications = {
  "rehau-euro-design-60": supplied([
    "Профилийн өргөн 60 мм", "3 камер", "Дулаан тусгаарлалт (Uf = 1.6) Вт/м²К", "Дуу тусгаарлалт 41 дБ хүртэл", "Шилэн багц 32 мм хүртэл",
  ], ["Profile width 60 mm", "3 chambers", "Thermal insulation (Uf = 1.6) W/m²K", "Sound insulation up to 41 dB", "Glazing unit up to 32 mm"]),
  "rehau-euro-design-70": supplied([
    "Профилийн өргөн 70 мм", "5 камер", "Дулаан тусгаарлалт (Uf = 1.3) Вт/м²К", "Дуу тусгаарлалт 43 дБ хүртэл", "Шилэн багц 40 мм хүртэл",
  ], ["Profile width 70 mm", "5 chambers", "Thermal insulation (Uf = 1.3) W/m²K", "Sound insulation up to 43 dB", "Glazing unit up to 40 mm"]),
  "rehau-brillant-design": supplied([
    "Профилийн өргөн 70–80 мм", "5–6 камер", "Дулаан тусгаарлалт (Uf = 1.2) Вт/м²К", "Дуу тусгаарлалт 45 дБ хүртэл", "Шилэн багц 41 мм хүртэл",
  ], ["Profile width 70–80 mm", "5–6 chambers", "Thermal insulation (Uf = 1.2) W/m²K", "Sound insulation up to 45 dB", "Glazing unit up to 41 mm"]),
  "rehau-synego": supplied([
    "Профилийн өргөн 80 мм", "6–7 камер", "Дулаан тусгаарлалт (Uf = 0.94) Вт/м²К", "Дуу тусгаарлалт 46 дБ хүртэл", "Шилэн багц 51 мм хүртэл",
  ], ["Profile width 80 mm", "6–7 chambers", "Thermal insulation (Uf = 0.94) W/m²K", "Sound insulation up to 46 dB", "Glazing unit up to 51 mm"]),
  "rehau-sliding": supplied([
    "Профилийн өргөн 70–80 мм", "Нээгдэх хэлбэр: Гүйдэг (Sliding / Tilt-Slide)", "EPDM резин жийргэвч", "Шилэн багц 44 мм хүртэл",
  ], ["Profile width 70–80 mm", "Opening: Sliding / Tilt-Slide", "EPDM rubber seals", "Glazing unit up to 44 mm"]),
  "aluron-as-75": supplied([
    "Профилийн өргөн 75 мм", "Дулаан гүүр тусгаарлагчтай", "Гадаргуу: Qualicoat / Qualanod нунтаг будаг", "Шилэн багц 50 мм хүртэл",
  ], ["Profile width 75 mm", "Thermal break insulation", "Surface: Qualicoat / Qualanod powder coating", "Glazing unit up to 50 mm"]),
  "aluron-as-75p": supplied([
    "Профилийн өргөн 75 мм", "Дулаан тусгаарлагчтай", "Өндөр ачаалал даах нугас, цоожны систем", "Шилэн багц 50 мм хүртэл",
  ], ["Profile width 75 mm", "Thermally insulated", "Hinge and lock system for high loads", "Glazing unit up to 50 mm"]),
  "alutech-alt-w62-w72": supplied([
    "Профилийн өргөн 62 мм / 72 мм", "Полиамид дулаан тусгаарлагч 24–34 мм", "Агаар нэвтрүүлэлт A4 ангилал", "Шилэн багц 50 мм хүртэл",
  ], ["Profile width 62 mm / 72 mm", "Polyamide thermal insulation 24–34 mm", "Air permeability class A4", "Glazing unit up to 50 mm"]),
  "alutech-alt-c48": supplied([
    "Профилийн өргөн 48 мм", "Дотор зориулалттай (Дулаан гүүргүй)", "Шилэн багц 4–30 мм",
  ], ["Profile width 48 mm", "For indoor use (without a thermal break)", "Glazing unit 4–30 mm"]),
  "alutech-proplus": supplied([
    "Хавтангийн зузаан 45 мм (Полиуретан дүүргэгч)", "Ажиллах нөөц 25,000–100,000 мөчлөг", "Салхины даац EN 12424 (4-р ангилал)",
  ], ["Panel thickness 45 mm (polyurethane infill)", "Service life 25,000–100,000 cycles", "Wind resistance EN 12424 (class 4)"]),
  "alutech-prestige": supplied([
    "Хавтангийн зузаан 45 мм", "Давхар EPDM жийргэвч", "Алсын удирдлагатай автомат мотор", "Аюулгүйн мэдрэгчтэй",
  ], ["Panel thickness 45 mm", "Double EPDM seals", "Automatic motor with remote control", "Safety sensors"]),
  "fire-resistant-doors": supplied([
    "Галд тэсвэрлэх зэрэглэл E15, E30, EI30, EI60", "Материал: Галд тэсвэртэй ган, хөнгөн цагаан, галд тэсвэртэй шил",
  ], ["Fire resistance ratings E15, E30, EI30, EI60", "Materials: fire-resistant steel, aluminium and fire-resistant glass"]),
  "high-speed-doors": supplied([
    "Нээгдэх хурд 2.0 м/сек хүртэл", "Өндөр бат бөх PVC хулдаас", "Радар болон соронзон мэдрэгчтэй удирдлага",
  ], ["Opening speed up to 2.0 m/s", "High-strength PVC curtain", "Controls with radar and magnetic sensors"]),
  "alutech-alt-f50": supplied([
    "Харагдах өргөн 50 мм", "Шилний даац 700 кг хүртэл", "Ус нэвтрүүлэхгүй чанар R7 (600 Па)", "Салхины даац 2400 Па (EN 13830)",
  ], ["Visible width 50 mm", "Glazing load up to 700 kg", "Watertightness R7 (600 Pa)", "Wind resistance 2400 Pa (EN 13830)"]),
  "alutech-alt-f50-sg-ssg": supplied([
    "Дотор талын харагдах өргөн 50 мм", "Бэхэлгээ: Силикон наалт болон далд бэхэлгээ", "Шилэн багц 24–50 мм", "Агаар нэвтрүүлэлт A4 ангилал",
  ], ["Internal visible width 50 mm", "Fixing: silicone bonding and concealed fixings", "Glazing unit 24–50 mm", "Air permeability class A4"]),
  "alucobond": supplied([
    "Зузаан 4 мм", "Эрдэс дүүргэгчтэй (A2 / B1 галд тэсвэртэй)", "Гадаргуу: PVDF / FEVE олон давхар будаг", "CNC зүсэлт, 2D/3D кассет",
  ], ["Thickness 4 mm", "Mineral infill (A2 / B1 fire-resistant)", "Surface: multi-layer PVDF / FEVE coating", "CNC cutting, 2D/3D cassettes"]),
  "sibalux": supplied([
    "Зузаан 3 мм / 4 мм", "Галын ангилал Г1 / НГ (Шатдаггүй болон галд тэсвэртэй)", "Хөнгөн цагаан болон цайрдсан каркас",
  ], ["Thickness 3 mm / 4 mm", "Fire classification Г1 / НГ (non-combustible and fire-resistant)", "Aluminium and galvanised framework"]),
  "hpl-fiber-cement": supplied([
    "Зузаан 6–12 мм", "Хэт ягаан туяа, чийг, хүйтэнд тэсвэртэй", "CNC зүсэлт, далд болон ил бэхэлгээний систем",
  ], ["Thickness 6–12 mm", "Resistant to ultraviolet light, moisture and cold", "CNC cutting, concealed and exposed fixing systems"]),
};

export type SystemProductId = keyof typeof productSpecifications;

export const technicalVerification = [
  { group: "REHAU", fields: ["Uf values", "sound insulation dB", "profile/chamber/glazing configurations"] },
  { group: "ALURON / ALUTECH", fields: ["system configurations", "air/water/wind classifications", "loads", "door cycles and speed", "surface specifications"] },
  { group: "Fire doors", fields: ["E15, E30, EI30, EI60", "applicable standards and documentation"] },
  { group: "ALUCOBOND / SIBALUX", fields: ["A2 / B1", "Г1 / НГ", "infill and coating classifications"] },
  { group: "Production", fields: ["4,000 м² factory", "up to 500 м²/day", "13 years of experience"] },
] as const;
