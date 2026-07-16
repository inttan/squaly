/**
 * Generates favicon.ico + PNG app icons from the Isonorm brand mark.
 * Run: node scripts/generate-favicon.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#C45D3A"/>
  <path
    d="M32 12.5L48.5 22v20L32 51.5 15.5 42V22L32 12.5z"
    stroke="#FFF8F4"
    stroke-width="3.5"
    stroke-linejoin="round"
    fill="none"
  />
  <path
    d="M32 24.5L40.5 29.4v9.8L32 44.1l-8.5-4.9v-9.8L32 24.5z"
    fill="#FFF8F4"
  />
</svg>`;

async function png(size) {
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

async function main() {
  const publicBrand = join(root, "public", "brand");
  const appDir = join(root, "src", "app");
  mkdirSync(publicBrand, { recursive: true });

  const sizes = {
    "icon-16.png": 16,
    "icon-32.png": 32,
    "icon-48.png": 48,
    "icon-180.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
  };

  const buffers = {};
  for (const [name, size] of Object.entries(sizes)) {
    const buf = await png(size);
    buffers[name] = buf;
    writeFileSync(join(publicBrand, name), buf);
  }

  // Full-size mark for general use
  writeFileSync(join(publicBrand, "logo.png"), await png(512));

  // favicon.ico (multi-resolution)
  const ico = await pngToIco([
    buffers["icon-16.png"],
    buffers["icon-32.png"],
    buffers["icon-48.png"],
  ]);
  writeFileSync(join(appDir, "favicon.ico"), ico);
  writeFileSync(join(publicBrand, "favicon.ico"), ico);

  // Next.js file conventions
  writeFileSync(join(appDir, "icon.png"), buffers["icon-32.png"]);
  writeFileSync(join(appDir, "apple-icon.png"), buffers["icon-180.png"]);

  console.log("Generated:");
  console.log("  src/app/favicon.ico");
  console.log("  src/app/icon.png");
  console.log("  src/app/apple-icon.png");
  console.log("  public/brand/*");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
