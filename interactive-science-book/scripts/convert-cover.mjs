/**
 * One-time script: render templates/cover.pdf page 1 to public/assets/pages/cover.png
 * Run: npm run convert-cover
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const pdfPath = join(root, "templates", "cover.pdf");
const outDir = join(root, "public", "assets", "pages");
const outPath = join(outDir, "cover.png");
const scale = 2;

mkdirSync(outDir, { recursive: true });

const pdfData = new Uint8Array(readFileSync(pdfPath));
const doc = await getDocument({ data: pdfData }).promise;
const page = await doc.getPage(1);
const viewport = page.getViewport({ scale });
const canvas = createCanvas(viewport.width, viewport.height);
const ctx = canvas.getContext("2d");

await page.render({ canvasContext: ctx, viewport }).promise;

writeFileSync(outPath, canvas.toBuffer("image/png"));

const width = Math.round(viewport.width / scale);
const height = Math.round(viewport.height / scale);
console.log(`Wrote ${outPath}`);
console.log(`Dimensions: ${width} x ${height} (aspect ${width}/${height})`);
