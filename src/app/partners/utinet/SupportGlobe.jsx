"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";

const GlobePulses = dynamic(() => import("./GlobePulses"), { ssr: false });

export default function SupportGlobe() {
  const globe = useRef(null);
  const visible = useInView(globe);
  const reducedMotion = useReducedMotion();

  return (
    <div ref={globe} aria-hidden="true" className="relative w-full">
      <Image src="/utinet/planet-light.png" width={561} height={307} alt="" className="dark:hidden w-full h-auto" />
      <Image src="/utinet/planet.png" width={561} height={307} alt="" className="hidden dark:block w-full h-auto" />
      {visible && !reducedMotion && <GlobePulses />}
    </div>
  );
}
