/**
 * Generates favicon.ico + PNG app icons from the Squaly brand mark.
 * Run: node scripts/generate-favicon.mjs
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

/** Squaly mark: indigo tile + S monogram + quality pulse arc */
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
      <stop stop-color="#5B4DFF"/>
      <stop offset="1" stop-color="#3D2FD9"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#bg)"/>
  <!-- soft glow disk -->
  <circle cx="32" cy="32" r="22" fill="#FFFFFF" fill-opacity="0.08"/>
  <!-- quality arc (radar / score) -->
  <path
    d="M18 38c2.8-8.5 10-14 14-14s11.2 5.5 14 14"
    stroke="#A5B4FF"
    stroke-width="2.5"
    stroke-linecap="round"
    fill="none"
    opacity="0.9"
  />
  <!-- S monogram -->
  <path
    d="M39.5 24.2c-1.1-1.6-3.1-2.7-5.6-2.7-3.8 0-6.4 2-6.4 4.9 0 2.5 1.7 3.9 5.3 4.8l1.7.4c2.5.6 3.5 1.2 3.5 2.5 0 1.5-1.5 2.5-3.7 2.5-2.1 0-3.7-.8-4.7-2.3l-2.6 1.7c1.5 2.5 4.2 3.9 7.4 3.9 4.3 0 7.1-2.3 7.1-5.5 0-2.7-1.8-4.2-5.5-5.1l-1.7-.4c-2.2-.5-3.2-1.1-3.2-2.3 0-1.3 1.3-2.2 3.2-2.2 1.7 0 3 .7 3.8 1.9l2.4-1.6z"
    fill="#FFFFFF"
  />
  <!-- check tip -->
  <path
    d="M27.5 43.5l2.6 2.6 5.8-6.2"
    stroke="#C4F0D5"
    stroke-width="2.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  />
</svg>`;

const logoSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 64" fill="none">
  <defs>
    <linearGradient id="bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
      <stop stop-color="#5B4DFF"/>
      <stop offset="1" stop-color="#3D2FD9"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="64" height="64" rx="16" fill="url(#bg)"/>
  <circle cx="32" cy="32" r="22" fill="#FFFFFF" fill-opacity="0.08"/>
  <path d="M18 38c2.8-8.5 10-14 14-14s11.2 5.5 14 14" stroke="#A5B4FF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.9"/>
  <path d="M39.5 24.2c-1.1-1.6-3.1-2.7-5.6-2.7-3.8 0-6.4 2-6.4 4.9 0 2.5 1.7 3.9 5.3 4.8l1.7.4c2.5.6 3.5 1.2 3.5 2.5 0 1.5-1.5 2.5-3.7 2.5-2.1 0-3.7-.8-4.7-2.3l-2.6 1.7c1.5 2.5 4.2 3.9 7.4 3.9 4.3 0 7.1-2.3 7.1-5.5 0-2.7-1.8-4.2-5.5-5.1l-1.7-.4c-2.2-.5-3.2-1.1-3.2-2.3 0-1.3 1.3-2.2 3.2-2.2 1.7 0 3 .7 3.8 1.9l2.4-1.6z" fill="#FFFFFF"/>
  <path d="M27.5 43.5l2.6 2.6 5.8-6.2" stroke="#C4F0D5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <text x="78" y="42" font-family="Segoe UI, system-ui, sans-serif" font-size="28" font-weight="800" fill="#2A2466" letter-spacing="-0.04em">Squaly</text>
</svg>`;

async function png(size) {
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

async function main() {
  const publicBrand = join(root, "public", "brand");
  const appDir = join(root, "src", "app");
  mkdirSync(publicBrand, { recursive: true });

  writeFileSync(join(publicBrand, "logo.svg"), svg);
  writeFileSync(join(publicBrand, "logo-wordmark.svg"), logoSvg);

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

  writeFileSync(join(publicBrand, "logo.png"), await png(512));

  const ico = await pngToIco([
    buffers["icon-16.png"],
    buffers["icon-32.png"],
    buffers["icon-48.png"],
  ]);
  writeFileSync(join(appDir, "favicon.ico"), ico);
  writeFileSync(join(publicBrand, "favicon.ico"), ico);
  writeFileSync(join(root, "public", "favicon.ico"), ico);

  writeFileSync(join(appDir, "icon.png"), buffers["icon-32.png"]);
  writeFileSync(join(appDir, "apple-icon.png"), buffers["icon-180.png"]);

  console.log("Generated Squaly brand icons");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
