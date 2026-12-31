#!/usr/bin/env node
import { createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "media", "studio-redesign");
mkdirSync(out, { recursive: true });

const videoRows = [
  ["city-dusk", "modern-buildings-at-dusk", 4409],
  ["minimal-room", "minimalist-room-with-wooden-furniture", 3091],
  ["city-architecture", "modern-buildings-of-a-city", 4489],
  ["warm-living", "modern-living-room-with-wooden-furniture", 3090],
  ["boutique-room", "white-luxury-boutique-hotel-room", 4046],
  ["hotel-minimal", "hotel-room-with-modern-minimalist-style", 4488],
  ["beam-light", "beam-ceiling", 2945],
  ["night-terrace", "terrace-of-a-building-at-night", 3114],
];
const photoIds = [
  18260207, 6850606, 10761990, 7534220, 19439930, 34496701, 3747479,
  6850547, 26834971, 6235120, 8015474, 31844508, 4269264, 6388373,
  8926635, 4061560, 6389892, 9594426, 6077861,
];
const downloads = [
  ...videoRows.map(([name, slug, id]) => ({
    name: `${name}.mp4`,
    url: `https://assets.mixkit.co/videos/preview/mixkit-${slug}-${id}-large.mp4`,
    kind: "video",
  })),
  ...photoIds.map((id) => ({
    name: `pexels-${id}.jpg`,
    url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`,
    kind: "image",
  })),
];

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}
function createFallback(path, seed) {
  const width = 960;
  const height = 1200;
  const raw = Buffer.alloc((width * 3 + 1) * height);
  const palettes = [
    [[245, 242, 235], [201, 74, 41], [15, 16, 17]],
    [[234, 229, 218], [111, 98, 82], [15, 16, 17]],
    [[252, 251, 248], [164, 143, 112], [48, 47, 44]],
    [[207, 190, 164], [201, 74, 41], [31, 33, 34]],
  ];
  const p = palettes[seed % palettes.length];
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 3 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const wave = Math.sin((x + seed * 91) / 137) * 0.5 + Math.cos((y - seed * 57) / 173) * 0.5;
      const shaft = Math.max(0, 1 - Math.abs(x - width * (0.18 + seed * 0.085)) / (width * 0.28));
      const horizon = y / height;
      const grain = ((Math.floor(x / 7) * 17 + Math.floor(y / 7) * 29 + seed * 71) % 37) / 37 - 0.5;
      const mix = Math.min(1, Math.max(0, horizon * 0.64 + shaft * 0.2 + wave * 0.08));
      const accent = Math.max(0, shaft - 0.72) * (1 - horizon) * 1.8;
      const index = row + 1 + x * 3;
      for (let c = 0; c < 3; c += 1) {
        raw[index + c] = Math.max(0, Math.min(255, Math.round(
          p[0][c] * (1 - mix) + p[2][c] * mix + (p[1][c] - p[2][c]) * accent + grain * 8,
        )));
      }
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 7 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(path, png);
}

function validFallback(path) {
  if (!existsSync(path) || statSync(path).size <= 25 * 1024) return false;
  const head = readFileSync(path).subarray(0, 24);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return head.subarray(0, 8).equals(signature) && head.readUInt32BE(16) === 960 && head.readUInt32BE(20) === 1200;
}

const fallbacksOnly = process.argv.includes("--fallbacks-only");
for (let index = 0; index < 8; index += 1) {
  const path = join(out, `fallback-${String(index + 1).padStart(2, "0")}.png`);
  if (fallbacksOnly || !validFallback(path)) createFallback(path, index);
  if (!validFallback(path)) throw new Error(`Invalid raster fallback: ${path}`);
}
console.log(`${fallbacksOnly ? "Regenerated" : "Verified"} eight local raster fallbacks.`);

if (fallbacksOnly) process.exit(0);

function valid(path, kind) {
  if (!existsSync(path) || statSync(path).size <= 25 * 1024) return false;
  const head = readFileSync(path).subarray(0, 32);
  if (kind === "video") return head.includes(Buffer.from("ftyp"));
  return head[0] === 0xff && head[1] === 0xd8;
}
async function download(asset) {
  const path = join(out, asset.name);
  if (valid(path, asset.kind)) return `ok      ${asset.name}`;
  const temp = `${path}.part`;
  let completed = false;
  try {
    const response = await fetch(asset.url, { redirect: "follow" });
    if (!response.ok || !response.body) throw new Error(`${response.status} ${asset.url}`);
    await new Promise((resolve, reject) => {
      const stream = createWriteStream(temp);
      stream.on("finish", resolve);
      stream.on("error", reject);
      response.body.pipeTo(new WritableStream({
        write(chunk) { return new Promise((resolveWrite, rejectWrite) => stream.write(Buffer.from(chunk), (error) => error ? rejectWrite(error) : resolveWrite())); },
        close() { stream.end(); },
        abort(error) { stream.destroy(error); },
      })).catch(reject);
    });
    if (!valid(temp, asset.kind)) throw new Error(`Invalid or undersized ${asset.kind}: ${asset.name}`);
    renameSync(temp, path);
    completed = true;
    return `saved   ${asset.name}`;
  } finally {
    if (!completed && existsSync(temp)) unlinkSync(temp);
  }
}

let failures = 0;
for (const asset of downloads) {
  try { console.log(await download(asset)); }
  catch (error) { failures += 1; console.error(`blocked ${asset.name}: ${error.message}`); }
}
if (failures) {
  console.error(`\n${failures} source files were blocked. Local raster fallbacks remain active; retry this script from a network that can reach Pexels and Mixkit.`);
  process.exitCode = 1;
}
