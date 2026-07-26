"use client";

import type { RefObject } from "react";

export function AmbientLight({ lightRef }: { lightRef: RefObject<HTMLDivElement | null> }) {
  return (
    <>
      <div aria-hidden="true" className="ambientLight" />
      <div aria-hidden="true" className="cursorLight" ref={lightRef} />
      <div aria-hidden="true" className="dust dustOne" />
      <div aria-hidden="true" className="dust dustTwo" />
      <div aria-hidden="true" className="dust dustThree" />
    </>
  );
}
