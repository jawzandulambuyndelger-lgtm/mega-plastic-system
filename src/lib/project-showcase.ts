import { bi, type Localized } from "./i18n.ts";

export type ShowcaseProject = {
  id: string;
  name: Localized;
  photos: string[];
};

const directory = "/images/projects/preserved";
function project(id: string, mn: string, en: string, photos = [id]): ShowcaseProject {
  return { id, name: bi(mn,en), photos: photos.map(photo => `${directory}/${photo}.jpg`) };
}

export const projectsHero = {
  image: "/images/projects/architecture-hero.webp",
  title: bi("Бидний хамтын ажиллага.\nБодит бүтээн байгуулалт.", "Built Together.\nCreating Real Impact."),
  intro: bi(
    "Бидний оролцож, шийдэл нийлүүлсэн төсөл бүр бидний чанар, туршлагын илэрхийлэл.",
    "Every project we contribute to reflects our commitment to quality, experience, and reliable solutions.",
  ),
};

// Matches the 16 photographs in megaplastic_projects_original_preserved.zip.
export const showcaseProjects: ShowcaseProject[] = [
  project("vitafit-group", "Витафит Групп", "Vitafit Group"),
  project("gachuurt-riverside", "Гачуурт Риверсайд", "Gachuurt Riverside"),
  project("khan-tugul", "Хан Төгөл", "Khan Tugul", ["khan-tugul-window","khan-tugul-garden"]),
  project("chariot-residence", "Чариот Резиденс", "Chariot Residence"),
  project("shine-yarmag", "Шинэ Яармаг", "Shine Yarmag"),
  project("grand-hill-hotel", "Гранд Хилл", "The Grand Hill Hotel"),
  project("naran-place", "Наран Плейс", "Naran Place"),
  project("encanto-town", "Энканто Таун", "Encanto Town"),
  project("anar", "Анар хотхон", "Anar Residential"),
  project("nab-group", "НАБ Групп", "NAB Group"),
  project("pepsi", "Пепси", "Pepsi"),
  project("urgoo-cinemas", "Өргөө кино театр", "Urgoo Cinemas"),
  project("khandgait-villa", "Хандгайт Вилла", "Khandgait Villa"),
  project("global-residence", "Глобал Резиденс", "Global Residence"),
  project("active-garden", "Актив Гарден", "Active Garden Residence"),
];
