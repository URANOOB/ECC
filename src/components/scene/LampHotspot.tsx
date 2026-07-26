"use client";

import { sceneRectToPercent } from "@/lib/sceneCoordinates";

type LampHotspotProps = {
  on: boolean;
  onToggle: () => void;
};

const lampShadeBounds = { x: 2747, y: 437, width: 332, height: 178 };

export function LampHotspot({ on, onToggle }: LampHotspotProps) {
  return (
    <button
      aria-label={on ? "Apagar lámpara" : "Encender lámpara"}
      aria-pressed={on}
      className={`lampHotspot ${on ? "isOn" : ""}`}
      onClick={onToggle}
      style={sceneRectToPercent(lampShadeBounds)}
      type="button"
    >
      <span className="srOnly">{on ? "Apagar lámpara" : "Encender lámpara"}</span>
    </button>
  );
}
