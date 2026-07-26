"use client";

import { useEffect, useState } from "react";

type LampLightProps = {
  on: boolean;
};

export function LampLight({ on }: LampLightProps) {
  const [focalPoint, setFocalPoint] = useState("xMidYMid meet");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 759px)");
    const update = () => setFocalPoint(media.matches ? "xMaxYMid slice" : "xMidYMid meet");
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <svg
      aria-hidden="true"
      className={`lampLight ${on ? "isOn" : ""}`}
      preserveAspectRatio={focalPoint}
      viewBox="0 0 3750 1609.5"
    >
      <defs>
        <linearGradient id="lamp-beam" x1="0" x2="0" y1="560" y2="1370" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff4bf" stopOpacity="0.52" />
          <stop offset="0.5" stopColor="#ffda7c" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffc75a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lamp-shade-glow" cx="50%" cy="46%" r="55%">
          <stop offset="0" stopColor="#fff9d4" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#ffdc7f" stopOpacity="0.6" />
          <stop offset="1" stopColor="#f8bd4e" stopOpacity="0" />
        </radialGradient>
        <filter id="lamp-pool-soften" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <path
        className="lampShadeGlow"
        d="M 2820 587 Q 2925 560 3032 587 L 3008 606 Q 2927 627 2841 606 Z"
        fill="url(#lamp-shade-glow)"
      />
      <path
        className="lampBeam"
        d="M 2841 605 Q 2927 623 3008 605 L 3360 1308 L 2690 1308 Z"
        fill="url(#lamp-beam)"
      />
      <ellipse
        className="lampPool"
        cx="3030"
        cy="1307"
        fill="#ffe29a"
        filter="url(#lamp-pool-soften)"
        rx="290"
        ry="38"
      />
    </svg>
  );
}
