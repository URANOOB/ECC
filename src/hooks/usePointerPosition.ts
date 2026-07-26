"use client";

import { useEffect, useRef } from "react";

export type PointerPosition = { x: number; y: number };

export function usePointerPosition(
  target: React.RefObject<HTMLElement | null>,
  onMove: (position: PointerPosition) => void,
  onLeave: () => void,
  disabled = false
) {
  const frame = useRef<number | null>(null);
  const latest = useRef<PointerPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const element = target.current;
    if (!element || disabled) return;

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      latest.current = {
        x: Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
        y: Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1))
      };
      if (frame.current === null) {
        frame.current = requestAnimationFrame(() => {
          frame.current = null;
          onMove(latest.current);
        });
      }
    };

    element.addEventListener("pointermove", handleMove, { passive: true });
    element.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", onLeave);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [disabled, onLeave, onMove, target]);
}
