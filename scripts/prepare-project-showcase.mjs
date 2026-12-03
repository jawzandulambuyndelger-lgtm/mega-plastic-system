import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const originalDirectory = 'source-assets/13_project_showcase';
const outputDirectory = 'public/images/projects/showcase';
const originals = JSON.parse(await readFile(`${originalDirectory}/originals.json`, 'utf8'));
await mkdir(`${outputDirectory}/logos`, { recursive: true });

// Every logo is extracted from the project's own mark in a current user image.
// No logo is redrawn, generated or substituted with the Megaplastic logo.
const logos = [
  { name: 'vitafit-group', source: 'vitafit-group', crop: [100,255,360,235] },
  { name: 'gachuurt-riverside', source: 'gachuurt-riverside', crop: [805,40,470,205] },
  { name: 'khan-tugul', source: 'khan-tugul-window', crop: [785,1050,340,115] },
  { name: 'chariot-residence', source: 'chariot-residence', crop: [178,42,180,118] },
  { name: 'khadat-villa-ii', source: 'khadat-villa-ii', crop: [416,3,106,65] },
  { name: 'shine-yarmag', source: 'shine-yarmag', crop: [388,0,96,109] },
  { name: 'grand-hill-hotel', source: 'grand-hill-hotel', crop: [350,44,154,90] },
  { name: 'naran-place', source: 'naran-place', crop: [30,20,150,118] },
  { name: 'encanto-town', source: 'encanto-town', crop: [371,22,126,108] },
  { name: 'anar', source: 'anar', crop: [40,94,119,100] },
  { name: 'nab-group', source: 'nab-group', crop: [45,38,243,79] },
  { name: 'pepsi', source: 'pepsi', crop: [49,49,115,117] },
  { name: 'urgoo-cinemas', source: 'urgoo-cinemas', crop: [48,30,125,124] },
  { name: 'khandgait-villa', source: 'khandgait-villa', crop: [30,65,112,89] },
  { name: 'global-residence', source: 'global-residence', crop: [116,790,316,120] },
  { name: 'active-garden', source: 'active-garden', crop: [24,15,267,72] },
];

const manifest = { originals: [], logos: [], note: 'Only the 17 images in the current user message are used for project rows. Original PNG files remain byte-for-byte unchanged. WebP photographs retain the full original image and embedded building logo. Logo PNGs are lossless rectangular extracts from the matching image, including their original background. No masking, redrawing, generated artwork or replacement logos are used.' };
for (const original of originals) {
  const source = `${originalDirectory}/${original.source}`;
  const bytes = await readFile(source);
  if (createHash('sha256').update(bytes).digest('hex') !== original.sha256) throw new Error(`Original changed: ${source}`);
  if (!process.argv.includes('--logos-only')) await sharp(bytes).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 92, effort: 6 }).toFile(`${outputDirectory}/${original.name}.webp`);
  manifest.originals.push({ ...original, asset: `${original.name}.webp` });
}
for (const logo of logos) {
  const [left,top,width,height] = logo.crop;
  const source = `${originalDirectory}/originals/${logo.source}.png`;
  // Keep the entire owner mark, including fine strokes and its source pixels.
  await sharp(source).extract({ left,top,width,height }).png().toFile(`${outputDirectory}/logos/${logo.name}.png`);
  manifest.logos.push({ ...logo, asset: `logos/${logo.name}.png` });
}
await writeFile(`${outputDirectory}/sources.json`, JSON.stringify(manifest, null, 2));
console.log(`Prepared ${originals.length} current project photos and ${logos.length} matching project logos.`);
