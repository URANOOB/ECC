"use client";

export function SceneInstructions({ visible, touch }: { visible: boolean; touch: boolean }) {
  return (
    <p className={`sceneInstructions ${visible ? "isVisible" : ""}`}>
      {touch ? "Toca para explorar" : "Mueve el cursor para explorar"}
    </p>
  );
}
