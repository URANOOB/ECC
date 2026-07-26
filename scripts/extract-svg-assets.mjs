import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { optimize } from "svgo";

const root = process.cwd();
const source = process.env.SCENE_SOURCE ?? path.resolve(root, "..", "Diseño sin título.svg");
const outputDirectory = path.join(root, "public", "scene");
const layerDirectory = path.join(outputDirectory, "layers");
const maskDirectory = path.join(outputDirectory, "masks");
const manifestPath = path.join(root, "src", "data", "scene-manifest.ts");

const layerNames = [
  "background-room-wall",
  "sideboard-plant",
  "wall-print-right",
  "wall-print-center",
  "wall-shelves",
  "window",
  "right-plant",
  "foreground-rug",
  "floor-lamp",
  "character-reader",
  "cat-right",
  "sideboard",
  "camera",
  "bookcase-base",
  "bookcase-details",
  "coffee-table",
  "book-on-table",
  "framed-picture",
  "cabinet-plant",
  "bookcase-top-plant",
  "david-meowie-poster",
  "cat-center",
  "cat-tree-left",
  "fern-left",
  "cat-left"
];

const svgoConfig = {
  multipass: false,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          cleanupIds: false,
          collapseGroups: false,
          convertPathData: false
        }
      }
    },
    { name: "removeDimensions", active: false },
    { name: "removeXMLNS", active: false }
  ]
};

function imageMatches(svg) {
  return [
    ...svg.matchAll(
      /<(image)\b[^>]*\b(?:xlink:)?href="(data:image\/png;base64,[^"]+)"[^>]*\/?>(?:<\/image>)?/g
    )
  ];
}

function pngDimensions(buffer) {
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
}

function matrixForImage(markup, offset) {
  const before = markup.slice(0, offset);
  const group = before.lastIndexOf("<g transform=");
  const match = before.slice(group, offset).match(/matrix\(([^)]+)\)/);
  return match?.[1] ?? "";
}

function parseMatrix(matrix) {
  const [a, , , d, e, f] = matrix.split(",").map((entry) => Number(entry.trim()));
  return { a, d, e, f };
}

function createManifest(entries) {
  const serialized = JSON.stringify(entries, null, 2)
    .replace(/"([^\"]+)":/g, "$1:")
    .replace(/"([^\"]+)"/g, (_, value) => `"${value}"`);
  return `export type SceneLayer = {\n  id: string;\n  sourceIndex: number;\n  sourceMaskId: string;\n  sourceClipPathId: string;\n  asset: string;\n  depth: number;\n  bounds: { x: number; y: number; width: number; height: number };\n  interactions: string[];\n  ambientAnimation?: string;\n};\n\nexport const sceneViewBox = { width: 3750, height: 1609.499947 } as const;\n\nexport const sceneLayers = ${serialized} as const satisfies readonly SceneLayer[];\n\nexport const sceneLayerById = Object.fromEntries(\n  sceneLayers.map((layer) => [layer.id, layer])\n) as Record<(typeof sceneLayers)[number]["id"], (typeof sceneLayers)[number]>;\n`;
}

function sourceReferences(markup, imageOffset) {
  const before = markup.slice(0, imageOffset);
  const wrapperStart = before.lastIndexOf("<g transform=");
  const maskStart = before.lastIndexOf("<g", wrapperStart - 1);
  const clipStart = before.lastIndexOf("<g", maskStart - 1);
  const maskGroup = before.slice(maskStart, before.indexOf(">", maskStart) + 1);
  const clipGroup = before.slice(clipStart, before.indexOf(">", clipStart) + 1);
  return {
    mask: maskGroup.match(/mask="url\(#([^)]+)\)"/)?.[1] ?? "",
    clipPath: clipGroup.match(/clip-path="url\(#([^)]+)\)"/)?.[1] ?? ""
  };
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(layerDirectory, { recursive: true });
await mkdir(maskDirectory, { recursive: true });

const original = await readFile(source, "utf8");
const matches = imageMatches(original);
if (matches.length !== 50) {
  throw new Error(`Expected 50 embedded PNGs; found ${matches.length}.`);
}

const replacements = [];
const manifestEntries = [];

for (const [index, match] of matches.entries()) {
  const encoded = match[2].slice("data:image/png;base64,".length);
  const buffer = Buffer.from(encoded, "base64");
  const dimensions = pngDimensions(buffer);
  const isMask = index < 25;
  const visibleIndex = index - 25;
  const id = isMask ? `mask-${String(index + 1).padStart(2, "0")}` : layerNames[visibleIndex];
  const relativePath = isMask ? `masks/${id}.png` : `layers/${id}.webp`;
  const publicPath = `/scene/${relativePath}`;
  const target = path.join(outputDirectory, relativePath);

  if (isMask) {
    await writeFile(target, buffer);
  } else {
    await sharp(buffer).webp({ lossless: true, effort: 6 }).toFile(target);
    const matrix = matrixForImage(original, match.index);
    const transform = parseMatrix(matrix);
    const references = sourceReferences(original, match.index);
    manifestEntries.push({
      id,
      sourceIndex: visibleIndex + 1,
      sourceMaskId: references.mask,
      sourceClipPathId: references.clipPath,
      asset: `/scene/${relativePath}`,
      depth:
        id.includes("background") || id === "window"
          ? 0.1
          : id.includes("rug") || id.includes("cat-left")
            ? 0.7
            : id.includes("character") || id.includes("cat")
              ? 0.45
              : 0.25,
      bounds: {
        x: Math.round(transform.e),
        y: Math.round(transform.f),
        width: Math.round(dimensions.width * transform.a),
        height: Math.round(dimensions.height * transform.d)
      },
      interactions: id.startsWith("cat-")
        ? ["hover", "focus", "click"]
        : id === "character-reader"
          ? ["hover", "focus", "click"]
          : [],
      ambientAnimation: id.startsWith("cat-")
        ? "cat-breathe"
        : id === "character-reader"
          ? "reader-breathe"
          : id.includes("plant") || id.includes("fern")
            ? "plant-sway"
            : undefined
    });
  }

  replacements.push({
    start: match.index,
    end: match.index + match[0].length,
    replacement: match[0].replace(match[2], publicPath)
  });
}

let externalized = original;
for (const replacement of [...replacements].reverse()) {
  externalized = `${externalized.slice(0, replacement.start)}${replacement.replacement}${externalized.slice(replacement.end)}`;
}

let layerIndex = 0;
externalized = externalized.replace(
  /<g(\s+transform="matrix\([^"]+\)")\s*>\s*<image\b([^>]*\bhref="\/scene\/layers\/[^\"]+"[^>]*)\/?>(?:<\/image>)?/g,
  (whole, transform, imageAttributes) => {
    const name = layerNames[layerIndex++];
    const attributes = imageAttributes.replace(/\/\s*$/, "");
    return `<g id="scene-layer-${name}" data-scene-layer="${name}"${transform}>\n      <image${attributes}/>`;
  }
);

if (layerIndex !== layerNames.length) {
  throw new Error(
    `Could not name every visible scene layer; named ${layerIndex} of ${layerNames.length}.`
  );
}

const optimized = optimize(externalized, svgoConfig).data;
await writeFile(path.join(outputDirectory, "optimized.svg"), optimized);
await mkdir(path.dirname(manifestPath), { recursive: true });
await writeFile(manifestPath, createManifest(manifestEntries));

const originalSize = (await stat(source)).size;
const optimizedSize = (await stat(path.join(outputDirectory, "optimized.svg"))).size;
const report = {
  originalBytes: originalSize,
  optimizedSvgBytes: optimizedSize,
  visibleLayers: 25,
  masks: 25,
  output: "/scene/optimized.svg",
  note: "Lossless WebP is used for visible layers; masks remain PNG to preserve alpha behavior."
};
await writeFile(
  path.join(outputDirectory, "optimization-report.json"),
  `${JSON.stringify(report, null, 2)}\n`
);
console.log(JSON.stringify(report, null, 2));
