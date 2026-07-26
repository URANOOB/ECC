export type SceneLayer = {
  id: string;
  sourceIndex: number;
  sourceMaskId: string;
  sourceClipPathId: string;
  asset: string;
  depth: number;
  bounds: { x: number; y: number; width: number; height: number };
  interactions: string[];
  ambientAnimation?: string;
};

export const sceneViewBox = { width: 3750, height: 1609.499947 } as const;

export const sceneLayers = [
  {
    id: "background-room-wall",
    sourceIndex: 1,
    sourceMaskId: "93af9e99b4",
    sourceClipPathId: "ac37f31a01",
    asset: "/scene/layers/background-room-wall.webp",
    depth: 0.1,
    bounds: {
      x: -21,
      y: 0,
      width: 3792,
      height: 1609
    },
    interactions: []
  },
  {
    id: "sideboard-plant",
    sourceIndex: 2,
    sourceMaskId: "41a4b4b07e",
    sourceClipPathId: "a93719cd83",
    asset: "/scene/layers/sideboard-plant.webp",
    depth: 0.25,
    bounds: {
      x: 2333,
      y: 582,
      width: 269,
      height: 345
    },
    interactions: [],
    ambientAnimation: "plant-sway"
  },
  {
    id: "wall-print-right",
    sourceIndex: 3,
    sourceMaskId: "aafe3016fb",
    sourceClipPathId: "616490623c",
    asset: "/scene/layers/wall-print-right.webp",
    depth: 0.25,
    bounds: {
      x: 2479,
      y: 212,
      width: 231,
      height: 307
    },
    interactions: []
  },
  {
    id: "wall-print-center",
    sourceIndex: 4,
    sourceMaskId: "a5d11e41d8",
    sourceClipPathId: "c5fbfa4d8e",
    asset: "/scene/layers/wall-print-center.webp",
    depth: 0.25,
    bounds: {
      x: 2107,
      y: 59,
      width: 243,
      height: 324
    },
    interactions: []
  },
  {
    id: "wall-shelves",
    sourceIndex: 5,
    sourceMaskId: "7717677657",
    sourceClipPathId: "cb3e1bbbac",
    asset: "/scene/layers/wall-shelves.webp",
    depth: 0.25,
    bounds: {
      x: 1690,
      y: 60,
      width: 370,
      height: 277
    },
    interactions: []
  },
  {
    id: "window",
    sourceIndex: 6,
    sourceMaskId: "3a92f6c9b2",
    sourceClipPathId: "95fedf2591",
    asset: "/scene/layers/window.webp",
    depth: 0.1,
    bounds: {
      x: 2724,
      y: 139,
      width: 1074,
      height: 954
    },
    interactions: []
  },
  {
    id: "right-plant",
    sourceIndex: 7,
    sourceMaskId: "0c2e711569",
    sourceClipPathId: "f927196b86",
    asset: "/scene/layers/right-plant.webp",
    depth: 0.25,
    bounds: {
      x: 2913,
      y: 39,
      width: 871,
      height: 1127
    },
    interactions: [],
    ambientAnimation: "plant-sway"
  },
  {
    id: "foreground-rug",
    sourceIndex: 8,
    sourceMaskId: "1ddb24811a",
    sourceClipPathId: "d7d411960d",
    asset: "/scene/layers/foreground-rug.webp",
    depth: 0.7,
    bounds: {
      x: 494,
      y: 946,
      width: 2685,
      height: 895
    },
    interactions: []
  },
  {
    id: "floor-lamp",
    sourceIndex: 9,
    sourceMaskId: "9feb6b2571",
    sourceClipPathId: "ecbb9a9a8d",
    asset: "/scene/layers/floor-lamp.webp",
    depth: 0.25,
    bounds: {
      x: 2731,
      y: 437,
      width: 364,
      height: 876
    },
    interactions: []
  },
  {
    id: "character-reader",
    sourceIndex: 10,
    sourceMaskId: "b08059f232",
    sourceClipPathId: "b713c94fcb",
    asset: "/scene/layers/character-reader.webp",
    depth: 0.45,
    bounds: {
      x: 2947,
      y: 561,
      width: 803,
      height: 803
    },
    interactions: ["hover", "focus", "click"],
    ambientAnimation: "reader-breathe"
  },
  {
    id: "cat-right",
    sourceIndex: 11,
    sourceMaskId: "20877bba1a",
    sourceClipPathId: "83051fc767",
    asset: "/scene/layers/cat-right.webp",
    depth: 0.45,
    bounds: {
      x: 3397,
      y: 317,
      width: 247,
      height: 530
    },
    interactions: ["hover", "focus", "click"],
    ambientAnimation: "cat-breathe"
  },
  {
    id: "sideboard",
    sourceIndex: 12,
    sourceMaskId: "0300e878fa",
    sourceClipPathId: "d791b3a99b",
    asset: "/scene/layers/sideboard.webp",
    depth: 0.25,
    bounds: {
      x: 2024,
      y: 886,
      width: 779,
      height: 469
    },
    interactions: []
  },
  {
    id: "camera",
    sourceIndex: 13,
    sourceMaskId: "5686e4f8b7",
    sourceClipPathId: "930818587b",
    asset: "/scene/layers/camera.webp",
    depth: 0.25,
    bounds: {
      x: 1194,
      y: 148,
      width: 290,
      height: 153
    },
    interactions: []
  },
  {
    id: "bookcase-base",
    sourceIndex: 14,
    sourceMaskId: "6bc58e034b",
    sourceClipPathId: "16b9132983",
    asset: "/scene/layers/bookcase-base.webp",
    depth: 0.25,
    bounds: {
      x: 874,
      y: 221,
      width: 1219,
      height: 1084
    },
    interactions: []
  },
  {
    id: "bookcase-details",
    sourceIndex: 15,
    sourceMaskId: "78851d6391",
    sourceClipPathId: "a85e24c20c",
    asset: "/scene/layers/bookcase-details.webp",
    depth: 0.25,
    bounds: {
      x: 848,
      y: 228,
      width: 1219,
      height: 1084
    },
    interactions: []
  },
  {
    id: "coffee-table",
    sourceIndex: 16,
    sourceMaskId: "f2b59f8453",
    sourceClipPathId: "848256639d",
    asset: "/scene/layers/coffee-table.webp",
    depth: 0.25,
    bounds: {
      x: 1349,
      y: 1146,
      width: 910,
      height: 476
    },
    interactions: []
  },
  {
    id: "book-on-table",
    sourceIndex: 17,
    sourceMaskId: "4931ac1a26",
    sourceClipPathId: "f3bc0a6d17",
    asset: "/scene/layers/book-on-table.webp",
    depth: 0.25,
    bounds: {
      x: 1836,
      y: 1166,
      width: 298,
      height: 198
    },
    interactions: []
  },
  {
    id: "framed-picture",
    sourceIndex: 18,
    sourceMaskId: "eab80efc79",
    sourceClipPathId: "626e04be19",
    asset: "/scene/layers/framed-picture.webp",
    depth: 0.25,
    bounds: {
      x: 2539,
      y: 707,
      width: 241,
      height: 250
    },
    interactions: []
  },
  {
    id: "cabinet-plant",
    sourceIndex: 19,
    sourceMaskId: "9ff05ac880",
    sourceClipPathId: "1af194a9f0",
    asset: "/scene/layers/cabinet-plant.webp",
    depth: 0.25,
    bounds: {
      x: 2045,
      y: 547,
      width: 305,
      height: 380
    },
    interactions: [],
    ambientAnimation: "plant-sway"
  },
  {
    id: "bookcase-top-plant",
    sourceIndex: 20,
    sourceMaskId: "3200338848",
    sourceClipPathId: "758756b524",
    asset: "/scene/layers/bookcase-top-plant.webp",
    depth: 0.25,
    bounds: {
      x: 967,
      y: 27,
      width: 217,
      height: 271
    },
    interactions: [],
    ambientAnimation: "plant-sway"
  },
  {
    id: "david-meowie-poster",
    sourceIndex: 21,
    sourceMaskId: "8f910bdc98",
    sourceClipPathId: "4aca794c1d",
    asset: "/scene/layers/david-meowie-poster.webp",
    depth: 0.25,
    bounds: {
      x: 75,
      y: 60,
      width: 568,
      height: 897
    },
    interactions: []
  },
  {
    id: "cat-center",
    sourceIndex: 22,
    sourceMaskId: "deb54ddda9",
    sourceClipPathId: "aa9502e519",
    asset: "/scene/layers/cat-center.webp",
    depth: 0.45,
    bounds: {
      x: 1549,
      y: 852,
      width: 231,
      height: 543
    },
    interactions: ["hover", "focus", "click"],
    ambientAnimation: "cat-breathe"
  },
  {
    id: "cat-tree-left",
    sourceIndex: 23,
    sourceMaskId: "ecbdf9ded1",
    sourceClipPathId: "757749de63",
    asset: "/scene/layers/cat-tree-left.webp",
    depth: 0.45,
    bounds: {
      x: 318,
      y: 363,
      width: 534,
      height: 967
    },
    interactions: ["hover", "focus", "click"],
    ambientAnimation: "cat-breathe"
  },
  {
    id: "fern-left",
    sourceIndex: 24,
    sourceMaskId: "3f8609e4cb",
    sourceClipPathId: "f7dc19c6dc",
    asset: "/scene/layers/fern-left.webp",
    depth: 0.25,
    bounds: {
      x: 516,
      y: 303,
      width: 451,
      height: 451
    },
    interactions: [],
    ambientAnimation: "plant-sway"
  },
  {
    id: "cat-left",
    sourceIndex: 25,
    sourceMaskId: "350b544010",
    sourceClipPathId: "1e6e48693b",
    asset: "/scene/layers/cat-left.webp",
    depth: 0.7,
    bounds: {
      x: 360,
      y: 1178,
      width: 500,
      height: 375
    },
    interactions: ["hover", "focus", "click"],
    ambientAnimation: "cat-breathe"
  }
] as const satisfies readonly SceneLayer[];

export const sceneLayerById = Object.fromEntries(
  sceneLayers.map((layer) => [layer.id, layer])
) as Record<(typeof sceneLayers)[number]["id"], (typeof sceneLayers)[number]>;
