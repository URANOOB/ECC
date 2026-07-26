import { access, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const canvas = { width: 856, height: 1838 };
const sourceDirectory = path.resolve(process.env.CAT_SOURCE_DIR ?? "public/assets/cat/source");
const legacyDirectory = path.resolve("public/scene/layers");
const outputDirectory = path.resolve("public/assets/cat");
const frameDelay = 83;

type Placement = { left: number; top: number };

async function exists(file: string) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function resolveSource(filename: string) {
  const preferred = path.join(sourceDirectory, filename);
  if (await exists(preferred)) return preferred;

  const legacy = path.join(legacyDirectory, filename);
  if (await exists(legacy)) return legacy;
  throw new Error(`No encontré el frame ${filename}.`);
}

async function sourcePlan() {
  const numbered = await Promise.all(
    Array.from({ length: 8 }, (_, index) => exists(path.join(sourceDirectory, `${index + 1}.png`)))
  );
  if (numbered.every(Boolean)) {
    return {
      frames: Array.from({ length: 8 }, (_, index) => `${index + 1}.png`),
      // Align the head and torso; no geometric motion is added afterwards.
      placements: {
        "1.png": { left: 0, top: 0 },
        "2.png": { left: 0, top: 0 },
        "3.png": { left: 0, top: -1 },
        "4.png": { left: 0, top: -1 },
        "5.png": { left: 0, top: -2 },
        "6.png": { left: 0, top: -2 },
        "7.png": { left: -5, top: -3 },
        "8.png": { left: 0, top: 1 }
      } satisfies Record<string, Placement>
    };
  }

  return {
    frames: ["01", "05", "08", "02", "06", "10", "03", "10"].map(
      (frame) => `cat-window-frame-${frame}.png`
    ),
    placements: {} satisfies Record<string, Placement>
  };
}

async function keyAndNormalize(file: string, placement: Placement) {
  const source = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = source;

  for (let offset = 0; offset < data.length; offset += info.channels) {
    const red = data[offset];
    const green = data[offset + 1];
    const blue = data[offset + 2];
    const alpha = data[offset + 3];
    const greenDominance = green - Math.max(red, blue);

    if (green > 72 && greenDominance > 28) {
      const keyStrength = Math.min(1, (greenDominance - 28) / 52);
      data[offset + 3] = Math.round(alpha * (1 - keyStrength));
    }
    if (data[offset + 3] < 250 && green > red && green > blue) {
      data[offset + 1] = Math.max(red, blue);
    }
  }

  const keyed = await sharp(data, { raw: info }).png().toBuffer();
  const cropLeft = Math.max(-placement.left, 0);
  const cropTop = Math.max(-placement.top, 0);
  const padded = await sharp(keyed)
    .extend({
      top: Math.max(placement.top, 0),
      bottom: Math.max(canvas.height - info.height - placement.top, 0),
      left: Math.max(placement.left, 0),
      right: Math.max(canvas.width + cropLeft - info.width - Math.max(placement.left, 0), 0),
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toBuffer();

  return sharp(padded)
    .extract({ left: cropLeft, top: cropTop, width: canvas.width, height: canvas.height })
    .png()
    .toBuffer();
}

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  await Promise.all(
    [
      "body.webp",
      "tail-01.webp",
      "tail-02.webp",
      "tail-03.webp",
      "tail-04.webp",
      "tail-05.webp",
      "eyes-open.webp",
      "eyes-closing.webp",
      "eyes-closed.webp",
      "eyes-opening.webp"
    ].map((filename) => rm(path.join(outputDirectory, filename), { force: true }))
  );
  const plan = await sourcePlan();
  const frames = await Promise.all(
    plan.frames.map(async (name) =>
      keyAndNormalize(await resolveSource(name), plan.placements[name] ?? { left: 0, top: 0 })
    )
  );

  const frameMetadata = await Promise.all(
    frames.map(async (frame, index) => {
      const filename = `frame-${String(index + 1).padStart(2, "0")}.webp`;
      await sharp(frame)
        .webp({ quality: 91, alphaQuality: 100, effort: 5 })
        .toFile(path.join(outputDirectory, filename));
      return { src: `/assets/cat/${filename}`, duration: frameDelay };
    })
  );

  await sharp(frames, {
    join: { animated: true, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .webp({ alphaQuality: 100, delay: frameMetadata.map(() => frameDelay), effort: 6, loop: 0, quality: 91 })
    .toFile(path.join(outputDirectory, "animation.webp"));

  await writeFile(
    path.join(outputDirectory, "animation.json"),
    `${JSON.stringify({ canvas, src: "/assets/cat/animation.webp", fps: 12, frames: frameMetadata }, null, 2)}\n`
  );
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
