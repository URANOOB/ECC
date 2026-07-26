import { sceneViewBox } from "@/data/scene-manifest";

export type SceneBounds = { x: number; y: number; width: number; height: number };

export function sceneRectToPercent(bounds: SceneBounds) {
  return {
    left: `${(bounds.x / sceneViewBox.width) * 100}%`,
    top: `${(bounds.y / sceneViewBox.height) * 100}%`,
    width: `${(bounds.width / sceneViewBox.width) * 100}%`,
    height: `${(bounds.height / sceneViewBox.height) * 100}%`
  };
}

export function scenePointToPercent(x: number, y: number) {
  return { x: (x / sceneViewBox.width) * 100, y: (y / sceneViewBox.height) * 100 };
}
