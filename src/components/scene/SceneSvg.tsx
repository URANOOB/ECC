"use client";

import { useEffect, useRef, useState } from "react";

type SceneSvgProps = {
  onReady: (layers: Map<string, SVGGElement>) => void;
};

const readerForegroundMarkup = `
  <g id="scene-layer-character-reader-parallax">
    <g transform="matrix(.61985 0 0 .61345 3001.2 485.8)">
      <g id="scene-layer-character-reader-foreground">
        <g id="scene-layer-reader-motion">
          <image xlink:href="/scene/layers/character-reader-cutout.png" width="1254" height="1254" />
        </g>
      </g>
    </g>
  </g>`;

export function SceneSvg({ onReady }: SceneSvgProps) {
  const host = useRef<HTMLDivElement>(null);
  const [markup, setMarkup] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/scene/optimized.svg")
      .then((response) => {
        if (!response.ok) throw new Error("No se pudo cargar la escena optimizada.");
        return response.text();
      })
      .then((svg) => {
        const focalPoint = window.innerWidth < 760 ? "xMaxYMid slice" : "xMidYMid meet";
        const sceneWithSeparatedReader = svg
          .replace(
            "/scene/layers/character-reader.webp",
            "/scene/layers/character-reader-chair.png"
          )
          .replace(
            '<image xlink:href="/scene/layers/cat-right.webp" width="856" height="1838"/>',
            '<image xlink:href="/scene/layers/cat-right.webp" width="856" height="1838"/><image class="catRightBlink" xlink:href="/scene/layers/cat-window-eyes-closed.png" width="856" height="1838"/>'
          )
          .replace(
            '<image xlink:href="/scene/layers/cat-center.webp" width="817" height="1923"/>',
            '<image xlink:href="/scene/layers/cat-center.webp" width="817" height="1923"/><image class="catCenterBlink" xlink:href="/scene/layers/cat-center-eyes-closed.webp" width="817" height="1923"/>'
          )
          .replace(
            '<image xlink:href="/scene/layers/cat-left.webp" width="1448" height="1086"/>',
            '<image xlink:href="/scene/layers/cat-left.webp" width="1448" height="1086"/><image class="catLeftBlink" xlink:href="/scene/layers/cat-left-eyes-closed.webp" width="1448" height="1086"/>'
          )
          .replace("</svg>", `${readerForegroundMarkup}\n</svg>`)
          .replace("<svg ", `<svg preserveAspectRatio="${focalPoint}" `);
        if (live) setMarkup(sceneWithSeparatedReader);
      })
      .catch((error: unknown) => console.error(error));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!markup || !host.current) return;
    const svg = host.current.querySelector("svg");
    if (!svg) return;
    const layers = new Map<string, SVGGElement>();
    svg.querySelectorAll<SVGGElement>("[data-scene-layer]").forEach((element) => {
      const id = element.dataset.sceneLayer;
      if (!id) return;
      layers.set(id, element);
    });
    const readerParallax = svg.querySelector<SVGGElement>("#scene-layer-character-reader-parallax");
    if (readerParallax) layers.set("character-reader-foreground", readerParallax);
    onReady(layers);
  }, [markup, onReady]);

  return (
    <div
      aria-hidden="true"
      className="sceneSvg"
      ref={host}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
