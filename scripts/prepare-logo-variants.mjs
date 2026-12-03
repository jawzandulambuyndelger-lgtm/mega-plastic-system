import sharp from "sharp";

// Approved light-on-navy treatment, derived from the unchanged company artwork.
// The supplied logo reference guides colours; no replacement logo is generated.
const { data, info } = await sharp("public/images/brand/logo.webp").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const transparent = Buffer.from(data);
const light = Buffer.from(data);
for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const index = (y * info.width + x) * 4;
    const rgb = [data[index], data[index + 1], data[index + 2]];
    const minimum = Math.min(...rgb);
    const opacity = minimum > 248 ? 0 : Math.min(1, (255 - minimum) / 90);
    const alpha = Math.round(opacity * 255);
    transparent[index + 3] = light[index + 3] = alpha;
    for (let channel = 0; channel < 3; channel++) {
      const recovered = opacity ? Math.max(0, Math.min(255, (rgb[channel] - (1 - opacity) * 255) / opacity)) : 0;
      transparent[index + channel] = Math.round(recovered);
      const cyanBars = y < 165 && x < 225;
      const cyanRules = y >= 230 && (x < 150 || x > 345);
      light[index + channel] = cyanBars || cyanRules ? Math.round(recovered) : y >= 230 ? [224, 234, 245][channel] : 255;
    }
  }
}
const raw = { width: info.width, height: info.height, channels: 4 };
await sharp(transparent, { raw }).png({ compressionLevel: 9 }).toFile("public/images/brand/logo-transparent.png");
await sharp(light, { raw }).png({ compressionLevel: 9 }).toFile("public/images/brand/logo-light.png");
console.log("Prepared transparent blue and approved white/cyan company logo variants.");
