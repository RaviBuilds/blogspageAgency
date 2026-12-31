#!/usr/bin/env node
/**
 * Rebuilds every file in public/media/studio-redesign/ from its Pexels source.
 * The list below matches ASSET_MANIFEST.md and src/lib/studio-media.ts 1:1.
 *
 *   node scripts/download-studio-media.mjs            # fetch missing/invalid files
 *   node scripts/download-studio-media.mjs --force    # re-fetch everything
 *   node scripts/download-studio-media.mjs --check    # validate only, no network
 *
 * Photos: JPEG, > 25 KB, from images.pexels.com at 1800 px wide.
 * Hero videos: a Pexels rendition is trimmed to 6 s, played forward then in
 * reverse for a seamless 12 s loop, scaled (portrait 540 px / landscape
 * 960 px wide), encoded H.264 without audio, and its first frame is saved as
 * the matching `.jpg` still. Encoding needs ffmpeg on PATH or FFMPEG_PATH.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "media", "studio-redesign");
mkdirSync(out, { recursive: true });

const force = process.argv.includes("--force");
const checkOnly = process.argv.includes("--check");
const MIN_BYTES = 25 * 1024;
const MAX_VIDEO_BYTES = 4 * 1024 * 1024;
const UA = { "user-agent": "Mozilla/5.0 (compatible; blogspage-media-sync)" };

// [local name, Pexels video id, source rendition, orientation]
const heroVideos = [
  ["hero-ribbed-arcade", 7076540, "7076540-hd_720_1280_24fps.mp4", "portrait"],
  ["hero-amber-glass", 7066733, "7066733-hd_720_1280_24fps.mp4", "portrait"],
  ["hero-stone-wall", 9245557, "9245557-sd_506_960_25fps.mp4", "portrait"],
  ["hero-window-light", 5712539, "5712539-sd_540_960_25fps.mp4", "portrait"],
  ["hero-brick-window", 4099278, "4099278-hd_1280_720_25fps.mp4", "landscape"],
  ["hero-still-life-shadow", 6963729, "6963729-hd_1280_720_50fps.mp4", "landscape"],
  ["hero-glass-tower", 7317314, "7317314-hd_1280_720_25fps.mp4", "landscape"],
  ["hero-sunlit-wall", 5250811, "5250811-hd_1280_720_30fps.mp4", "landscape"],
];

const photoIds = [
  // Pathways, starting from zero, brand touchpoints
  28539226, 7534232, 10761990, 5849392, 5511103, 6235120, 6612654, 30059613, 8015474, 4884110,
  // Digital office diptych and space cards
  36631639, 3747070, 4269264, 6388373, 8926635, 33827310,
  // Capabilities
  4087402, 31771712, 16018144,
  // Industries
  4061560, 34496701, 34549311, 6389892, 9594426, 7988080, 3747479, 6077861,
  // Process phases
  34147402, 7046172, 7534220, 36286295,
];

function isJpeg(path) {
  if (!existsSync(path) || statSync(path).size <= MIN_BYTES) return false;
  const head = readFileSync(path).subarray(0, 3);
  return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
}
function isMp4(path) {
  if (!existsSync(path)) return false;
  const size = statSync(path).size;
  if (size <= MIN_BYTES || size > MAX_VIDEO_BYTES) return false;
  return readFileSync(path).subarray(4, 8).toString("latin1") === "ftyp";
}

async function fetchTo(url, path) {
  const response = await fetch(url, { headers: UA, redirect: "follow" });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`);
  writeFileSync(path, Buffer.from(await response.arrayBuffer()));
}

function ffmpegBinary() {
  const candidate = process.env.FFMPEG_PATH || "ffmpeg";
  try {
    execFileSync(candidate, ["-version"], { stdio: "ignore" });
    return candidate;
  } catch {
    return null;
  }
}

async function syncPhoto(id) {
  const name = `pexels-${id}.jpg`;
  const path = join(out, name);
  if (!force && isJpeg(path)) return `ok      ${name}`;
  if (checkOnly) throw new Error(`missing or invalid ${name}`);
  const temp = `${path}.part`;
  try {
    await fetchTo(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`, temp);
    if (!isJpeg(temp)) throw new Error(`invalid or undersized JPEG ${name}`);
    renameSync(temp, path);
    return `saved   ${name}`;
  } finally {
    if (existsSync(temp)) unlinkSync(temp);
  }
}

async function syncVideo([name, id, rendition, orientation], ffmpeg) {
  const mp4 = join(out, `${name}.mp4`);
  const jpg = join(out, `${name}.jpg`);
  if (!force && isMp4(mp4) && isJpeg(jpg)) return `ok      ${name}.mp4 + .jpg`;
  if (checkOnly) throw new Error(`missing or invalid ${name}.mp4/.jpg`);
  if (!ffmpeg) throw new Error(`ffmpeg not found (set FFMPEG_PATH) to encode ${name}.mp4`);
  const source = join(tmpdir(), `pexels-video-${rendition}`);
  try {
    await fetchTo(`https://videos.pexels.com/video-files/${id}/${rendition}`, source);
    const scale = orientation === "portrait" ? "scale=540:-2" : "scale=960:-2";
    const filter = `[0:v]trim=0:6,setpts=PTS-STARTPTS,fps=25,${scale},format=yuv420p,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0[v]`;
    execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", source, "-filter_complex", filter, "-map", "[v]", "-an",
      "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-profile:v", "main", "-movflags", "+faststart", mp4]);
    execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", mp4, "-frames:v", "1", "-q:v", "1", "-qmin", "1", jpg]);
    if (!isMp4(mp4)) throw new Error(`invalid or oversized MP4 ${name}.mp4`);
    if (!isJpeg(jpg)) throw new Error(`invalid or undersized still ${name}.jpg`);
    return `saved   ${name}.mp4 + .jpg`;
  } finally {
    if (existsSync(source)) unlinkSync(source);
  }
}

const ffmpeg = checkOnly ? null : ffmpegBinary();
let failures = 0;
for (const task of [...heroVideos.map((row) => () => syncVideo(row, ffmpeg)), ...photoIds.map((id) => () => syncPhoto(id))]) {
  try {
    console.log(await task());
  } catch (error) {
    failures += 1;
    console.error(`failed  ${error.message}`);
  }
}
console.log(`\n${heroVideos.length} hero loops, ${photoIds.length} photographs.`);
if (failures) {
  console.error(`${failures} file(s) failed validation or download.`);
  process.exitCode = 1;
}
