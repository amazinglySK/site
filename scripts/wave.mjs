// Turns the print into data/wave.json: a darkness level (1 lightest - 9 darkest) and an average colour per character.
// Usage: node scripts/wave.mjs great-wave.jpg   (the Met's 3859x2594 scan, not committed)
import assert from "node:assert";
import { writeFileSync } from "node:fs";
import sharp from "sharp"; // comes with next

const CROP = { left: 500, top: 150, width: 1850, height: 2444 };
const COLS = 132, ROWS = 87; // characters are twice as tall as wide, so this keeps the crop's shape
const TONE = [0.15, 0.35, 0.5]; // mostly the blue channel, which tells the yellow sky from the white foam
const BLUR = 3, SHARPEN = 0.6; // in characters; lifts the claws out of their surroundings

const image = sharp(process.argv[2]);
const { width, height } = await image.metadata();
assert(width === 3859 && height === 2594, `CROP is for the 3859x2594 scan, got ${width}x${height}`);
const px = await image.extract(CROP).toColourspace("srgb").removeAlpha().raw().toBuffer();
assert.equal(px.length, CROP.width * CROP.height * 3);

const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const at = (sorted, q) => sorted[Math.floor(q * (sorted.length - 1))];
const byRow = (f) => Array.from({ length: ROWS }, (_, y) => Array.from({ length: COLS }, (_, x) => f(x, y)));

// every pixel under one character: its mean colour, and a tone pulled towards its darkest pixels so thin outlines survive
const cells = byRow((col, row) => {
    const x0 = Math.round((col * CROP.width) / COLS), x1 = Math.round(((col + 1) * CROP.width) / COLS);
    const y0 = Math.round((row * CROP.height) / ROWS), y1 = Math.round(((row + 1) * CROP.height) / ROWS);
    const rgb = [[], [], []], tones = [];
    for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
            const p = (y * CROP.width + x) * 3;
            for (let c = 0; c < 3; c++) rgb[c].push(px[p + c]);
            tones.push(TONE[0] * px[p] + TONE[1] * px[p + 1] + TONE[2] * px[p + 2]);
        }
    tones.sort((a, b) => a - b);
    return { rgb: rgb.map(mean), tone: 0.65 * mean(tones) + 0.35 * at(tones, 0.2) };
});

const clamp = (v, max) => Math.min(max, Math.max(0, v));
const sharpened = byRow((x, y) => {
    let sum = 0, weight = 0;
    for (let dy = -2 * BLUR; dy <= 2 * BLUR; dy++)
        for (let dx = -2 * BLUR; dx <= 2 * BLUR; dx++) {
            const w = Math.exp(-(dx * dx + dy * dy) / (2 * BLUR * BLUR));
            sum += w * cells[clamp(y + dy, ROWS - 1)][clamp(x + dx, COLS - 1)].tone;
            weight += w;
        }
    const { tone } = cells[y][x];
    return tone + SHARPEN * (tone - sum / weight);
});

const sorted = sharpened.flat().sort((a, b) => a - b);
const dark = at(sorted, 0.02), light = at(sorted, 0.98);
const lv = sharpened.map((r) => r.map((t) => 9 - Math.round(8 * clamp((t - dark) / (light - dark), 1))).join(""));
const rgb = cells.map((r) => r.map((c) => c.rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")).join(""));

assert(lv.every((r) => /^[1-9]+$/.test(r) && r.length === COLS) && rgb.every((r) => r.length === COLS * 6));
writeFileSync(new URL("../data/wave.json", import.meta.url), JSON.stringify({ cols: COLS, rows: ROWS, lv, rgb }) + "\n");
console.log(`${COLS}x${ROWS} characters from a ${CROP.width}x${CROP.height} crop at (${CROP.left}, ${CROP.top})`);
