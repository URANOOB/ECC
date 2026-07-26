"use client";
/* eslint-disable @next/next/no-img-element -- this is a preprocessed animated WebP asset. */

import { useMemo } from "react";
import animation from "../../../public/assets/cat/animation.json";
import styles from "./AnimatedCat.module.css";

export type AnimatedCatProps = {
  className?: string;
  width?: number | string;
  animationSpeed?: number;
  enableTail?: boolean;
  enableBlink?: boolean;
  paused?: boolean;
};

export function AnimatedCat({ className, width = "100%", paused = false }: AnimatedCatProps) {
  const containerStyle = useMemo(
    () => ({ width: typeof width === "number" ? `${width}px` : width }),
    [width]
  );

  return (
    <img
      alt=""
      aria-hidden="true"
      className={[styles.cat, className].filter(Boolean).join(" ")}
      draggable={false}
      src={paused ? animation.frames[0].src : animation.src}
      style={containerStyle}
    />
  );
}
