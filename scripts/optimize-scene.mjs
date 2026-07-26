import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const source = process.env.SCENE_SOURCE ?? path.resolve(root, "..", "Diseño sin título.svg");
const sceneDirectory = path.join(root, "public", "scene");

async function bytesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const sizes = await Promise.all(
    entries.map(async (entry) => {
      const item = path.join(directory, entry.name);
      return entry.isDirectory() ? bytesIn(item) : (await stat(item)).size;
    })
  );
  return sizes.reduce((total, size) => total + size, 0);
}

const sourceBytes = (await stat(source)).size;
const optimizedSvgBytes = (await stat(path.join(sceneDirectory, "optimized.svg"))).size;
const sceneBytes = await bytesIn(sceneDirectory);
const manifest = await readFile(path.join(root, "src", "data", "scene-manifest.ts"), "utf8");
const report = {
  originalBytes: sourceBytes,
  finalSceneBytes: sceneBytes,
  optimizedSvgBytes,
  layerRecords: (manifest.match(/sourceIndex: \d+/g) ?? []).length,
  decisions: [
    "Original SVG preserved outside the web project.",
    "Visible PNGs encoded as lossless WebP; masks kept as PNG.",
    "Masks, clipPaths, transforms and viewBox retained in the optimized SVG."
  ]
};
await writeFile(path.join(root, "SCENE-REPORT.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
