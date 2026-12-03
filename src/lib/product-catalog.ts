import { bi, type Localized } from "./i18n.ts";
import type { SystemProductId } from "./product-specifications.ts";

export const systemCategories = [
  { id: "windows", name: bi("Цонх", "Windows"), description: bi("PVC болон хөнгөн цагаан профилийн систем, шилэн багцын төрөл бүрийн сонголт бүхий цонхны шийдэл.", "Window solutions with PVC and aluminium profile systems and a range of glazing unit options."), image: "/images/products/categories/windows.png", icon: "window" },
  { id: "doors", name: bi("Хаалга", "Doors"), description: bi("Орон сууц, оффис, үйлчилгээний төв, үйлдвэр болон агуулахын зориулалттай хаалганы системүүд.", "Door systems for homes, offices, service centres, factories and warehouses."), image: "/images/products/categories/doors.png", icon: "door" },
  { id: "facades", name: bi("Фасад", "Facades"), description: bi("Шилэн, металл, HPL болон Fiber Cement фасадны систем, хавтангийн боловсруулалтын шийдлүүд.", "Glass, metal, HPL and Fiber Cement facade systems and panel processing solutions."), image: "/images/products/categories/facades.png", icon: "layers" },
] as const;

export type SystemCategory = (typeof systemCategories)[number]["id"];
export type SystemProduct = {
  id: SystemProductId;
  category: SystemCategory;
  name: Localized;
  brand: string;
  system: string;
  description: Localized;
  image?: string;
  cardImage?: string;
  advantageIndices: number[];
};

const profile = { image: "/images/products/pvc-profile.webp" };

// Door system images follow the user-approved seven-file ZIP mapping.

// Mongolian names and descriptions below are the user's complete source text.
export const systemProducts: SystemProduct[] = [
  { id: "rehau-euro-design-60", category: "windows", name: bi("REHAU Euro-Design 60 (PVC Цонх, Хаалга)", "REHAU Euro-Design 60 (PVC Windows & Doors)"), brand: "REHAU", system: "Euro-Design 60", description: bi("3 камертай, 60 мм угсралтын гүнтэй, орон сууц болон олон нийтийн барилгад зориулсан стандарт вакум цонх, хаалганы систем.", "A standard vacuum window and door system with 3 chambers and a 60 mm installation depth, intended for residential and public buildings."), ...profile, cardImage: "/images/products/windows/rehau-euro-design-60.png", advantageIndices: [1,3,4] },
  { id: "rehau-euro-design-70", category: "windows", name: bi("REHAU Euro-Design 70 (PVC Цонх, Хаалга)", "REHAU Euro-Design 70 (PVC Windows & Doors)"), brand: "REHAU", system: "Euro-Design 70", description: bi("5 камертай, 70 мм угсралтын гүнтэй, дулаан хадгалалт болон дуу чимээ тусгаарлалтыг сайжруулсан вакум систем.", "A vacuum system with 5 chambers and a 70 mm installation depth, with improved heat retention and sound insulation."), ...profile, cardImage: "/images/products/windows/rehau-euro-design-70.png", advantageIndices: [1,3,4] },
  { id: "rehau-brillant-design", category: "windows", name: bi("REHAU Brillant-Design (PVC Цонх, Хаалга)", "REHAU Brillant-Design (PVC Windows & Doors)"), brand: "REHAU", system: "Brillant-Design", description: bi("5–6 камертай, 70/80 мм угсралтын гүнтэй, эрчим хүчний хэмнэлттэй барилгад зориулсан дээд зэрэглэлийн систем.", "A premium system with 5–6 chambers and a 70/80 mm installation depth, intended for energy-efficient buildings."), ...profile, cardImage: "/images/products/windows/rehau-brillant-design.png", advantageIndices: [1,3,4] },
  { id: "rehau-synego", category: "windows", name: bi("REHAU SYNEGO (PVC Цонх, Хаалга)", "REHAU SYNEGO (PVC Windows & Doors)"), brand: "REHAU", system: "SYNEGO", description: bi("80 мм өргөнтэй, 6–7 камертай, 3 эгнээ EPDM жийргэвчтэй, эрс тэс хүйтэн уур амьсгалд зориулсан өндөр дулаан тусгаарлагчтай систем.", "A highly thermally insulating system for extremely cold climates, with an 80 mm width, 6–7 chambers and 3 rows of EPDM seals."), ...profile, cardImage: "/images/products/windows/rehau-synego.png", advantageIndices: [1,2,3] },
  { id: "rehau-sliding", category: "windows", name: bi("REHAU Гүйдэг Систем (HST / Patio Sliding)", "REHAU Sliding System (HST / Patio Sliding)"), brand: "REHAU", system: "HST / Patio Sliding", description: bi("Тагт, террас болон өргөн цонхны орон зай хэмнэх зориулалттай, дулаан алдагдалгүй өргөж гулсуулдаг вакум хаалганы систем.", "A lift-and-slide vacuum door system without heat loss, designed to save space at balconies, terraces and wide window openings."), ...profile, cardImage: "/images/products/windows/rehau-sliding.png", advantageIndices: [1,2,3] },
  { id: "aluron-as-75", category: "windows", name: bi("ALURON AS 75 (Дулаан гүүртэй металл цонх)", "ALURON AS 75 (Thermally Broken Metal Window)"), brand: "ALURON", system: "AS 75", description: bi("75 мм угсралтын гүнтэй, полиамид дулаан тусгаарлагч гүүртэй, өндөр бат бөх хөнгөн цагаан цонхны систем.", "A high-strength aluminium window system with a 75 mm installation depth and a polyamide thermal break."), cardImage: "/images/products/windows/aluron-as-75.png", advantageIndices: [1,2,3] },
  { id: "aluron-as-75p", category: "doors", name: bi("ALURON AS 75P (Хөнгөн цагаан орцны хаалга)", "ALURON AS 75P (Aluminium Entrance Door)"), brand: "ALURON", system: "AS 75P", description: bi("Олон нийтийн барилга, оффис, үйлчилгээний төвийн өндөр ачаалал, элэгдэл даах зориулалттай дулаан гүүртэй металл хаалга.", "A thermally broken metal door designed for high traffic and wear in public buildings, offices and service centres."), image: "/images/products/doors/01_aluminium_entrance_door.png", advantageIndices: [1,2,3] },
  { id: "alutech-alt-w62-w72", category: "doors", name: bi("ALUTECH ALT W62 / W72 (Металл хаалга)", "ALUTECH ALT W62 / W72 (Metal Doors)"), brand: "ALUTECH", system: "ALT W62 / W72", description: bi("Дуу чимээ, дулаан тусгаарлалт өндөртэй, эрчим хүчний хэмнэлттэй барилгад зориулсан хөнгөн цагаан цонх, хаалганы систем.", "An aluminium window and door system with high sound and thermal insulation, intended for energy-efficient buildings."), image: "/images/products/doors/02_aluminium_tilt_turn_window.png", advantageIndices: [1,2,3] },
  { id: "alutech-alt-c48", category: "doors", name: bi("ALUTECH ALT C48 (Дотор металл хуваалт ба хаалга)", "ALUTECH ALT C48 (Interior Metal Partitions & Doors)"), brand: "ALUTECH", system: "ALT C48", description: bi("Оффис, худалдааны төвийн дотор орон зайг тусгаарлах дулаан гүүргүй хөнгөн цагаан хаалга, витрин болон хуваалтын хийц.", "Non-thermally-broken aluminium doors, display fronts and partitions for separating interior spaces in offices and shopping centres."), image: "/images/products/doors/03_glass_office_partition_door.png", advantageIndices: [1,2] },
  { id: "alutech-proplus", category: "doors", name: bi("ALUTECH ProPlus (Үйлдвэрийн огтлолтой хаалга)", "ALUTECH ProPlus (Industrial Sectional Door)"), brand: "ALUTECH", system: "ProPlus", description: bi("45 мм дулаан тусгаарлах сэндвич хавтантай, үйлдвэр, агуулах, авто засварын төвийн өндөр ачааллын автомат хаалга.", "A heavy-duty automatic door for factories, warehouses and vehicle service centres, with 45 mm thermally insulating sandwich panels."), image: "/images/products/doors/04_industrial_sectional_door.png", advantageIndices: [0,1,2] },
  { id: "alutech-prestige", category: "doors", name: bi("ALUTECH Prestige (Авто гражийн автомат хаалга)", "ALUTECH Prestige (Automatic Garage Door)"), brand: "ALUTECH", system: "Prestige", description: bi("Амины орон сууц болон хотхоны дулаан гражид зориулсан чимээгүй ажиллагаатай, дулаан алдагдалгүй автомат хаалга.", "A quiet automatic door without heat loss, intended for heated garages in private homes and residential developments."), image: "/images/products/doors/05_garage_sectional_door.png", advantageIndices: [1,2,3] },
  { id: "fire-resistant-doors", category: "doors", name: bi("Галд тэсвэртэй металл болон шилэн хаалга", "Fire-Resistant Metal & Glass Doors"), brand: "", system: "Fire-resistant doors", description: bi("Барилгын галын аюулгүй байдлын стандартад нийцсэн, гал болон утаа тусгаарлах зориулалттай тусгай хаалга.", "Special doors designed to separate fire and smoke in accordance with building fire safety standards."), image: "/images/products/doors/06_fire_rated_double_door.png", advantageIndices: [0,1] },
  { id: "high-speed-doors", category: "doors", name: bi("Хурдан онгойх хуйлдаг хаалга (High-Speed Doors)", "High-Speed Doors"), brand: "", system: "High-Speed Doors", description: bi("Логистик агуулах, хүнсний үйлдвэрийн дотоод дулааныг алдахгүй хурдан нээгдэж хаагдах автомат PVC хаалга.", "An automatic PVC door that opens and closes quickly without losing interior heat in logistics warehouses and food factories."), image: "/images/products/doors/07_high_speed_fabric_door.png", advantageIndices: [0,1,2] },
  { id: "alutech-alt-f50", category: "facades", name: bi("ALUTECH ALT F50 (Сонгодог шилэн фасад)", "ALUTECH ALT F50 (Classic Glass Facade)"), brand: "ALUTECH", system: "ALT F50", description: bi("50 мм харагдах өргөнтэй, өндөр барилгын гадна шилэн фасад, шилэн дээвэр, байгууламжийн хөнгөн цагаан каркас систем.", "An aluminium framework system with a 50 mm visible width for exterior glass facades, glass roofs and structures on high-rise buildings."), image: "/images/products/alutech-alt-f50.png", advantageIndices: [1,2,3] },
  { id: "alutech-alt-f50-sg-ssg", category: "facades", name: bi("ALUTECH ALT F50 SG / SSG (Бүтэн шилэн фасад)", "ALUTECH ALT F50 SG / SSG (Full-Glass Facade)"), brand: "ALUTECH", system: "ALT F50 SG / SSG", description: bi("Гадна талаасаа металл хүрээ харагдахгүй цул шилэн гадаргуу үүсгэх Structural болон Semi-structural шилэн фасад.", "Structural and semi-structural glass facades that create a continuous glass surface without visible exterior metal framing."), image: "/images/products/alutech-alt-f50-sg-ssg.png", advantageIndices: [1,2,3] },
  { id: "alucobond", category: "facades", name: bi("ALUCOBOND (Хөнгөн цагаан нийлмэл хавтан фасад)", "ALUCOBOND (Aluminium Composite Panel Facade)"), brand: "ALUCOBOND", system: "Composite panels", description: bi("MURATORI CNC машинаар өдөрт 500 м² хүртэл зүсэж нугалсан, галд тэсвэртэй агаар сэлгэлттэй металл фасад.", "A fire-resistant ventilated metal facade, cut and folded using a MURATORI CNC machine at up to 500 m² per day."), image: "/images/products/alucobond.png", advantageIndices: [1,2,3] },
  { id: "sibalux", category: "facades", name: bi("SIBALUX (Агаар сэлгэлттэй металл фасад)", "SIBALUX (Ventilated Metal Facade)"), brand: "SIBALUX", system: "Ventilated metal facade", description: bi("Эрс тэс уур амьсгалд тэсвэртэй, галын аюулгүйн шаардлага хангасан хөнгөн цагаан нийлмэл болон цул хавтан фасад.", "Aluminium composite and solid panel facades that withstand extreme climates and meet fire safety requirements."), image: "/images/products/sibalux.png", advantageIndices: [1,2] },
  { id: "hpl-fiber-cement", category: "facades", name: bi("HPL болон Fiber Cement Фасадны Систем", "HPL & Fiber Cement Facade Systems"), brand: "", system: "HPL / Fiber Cement", description: bi("Байгалийн чулуу, модны өнгө төрх бүхий өндөр нягтралтай HPL хавтан болон фиброцемент фасадны хавтангийн CNC боловсруулалт, угсралт.", "CNC processing and installation of high-density HPL and fibre cement facade panels with natural stone and wood appearances."), image: "/images/products/hpl-fiber-cement.png", advantageIndices: [1,2] },
];

export const systemBrandLogos: Record<string,string> = { REHAU: "/images/brands/rehau-window-solutions.svg", ALURON: "/images/brands/aluron.svg", ALUTECH: "/images/brands/alutech.svg" };

export const catalogueCopy = {
  label: bi("БҮТЭЭГДЭХҮҮНИЙ КАТАЛОГ", "PRODUCT CATALOGUE"),
  title: bi("Таны барилгад тохирох шийдэл.", "The right system for your building."),
  choose: bi("Бүтээгдэхүүний ангиллаа сонгоно уу.", "Choose a product category."),
  details: bi("Дэлгэрэнгүй үзэх", "View details"),
  categories: bi("Ангиллууд", "Categories"),
  allCategories: bi("Бүх ангилал руу буцах", "Back to categories"),
  specifications: bi("Техникийн үзүүлэлт", "Technical specifications"),
  description: bi("Тодорхойлолт", "Description"),
  advantages: bi("Давуу талууд", "Advantages"),
  brand: bi("Брэнд / систем", "Brand / system"),
  close: bi("Хаах", "Close"),
  technology: bi("Үйлдвэрлэлийн технологитой танилцах", "Explore manufacturing technology"),
};
