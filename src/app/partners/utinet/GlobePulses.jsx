import { motion } from "framer-motion";
import routes from "./globeRoutes.json";

// Visible segments from Figma 4038:33878. Each segment has its own opacity
// keyframes on the same looping timeline. Only fade-outs use easeOut.
const segments = routes.flat().map(({ d, opacity, times, easeOut }) => ({
  d,
  animate: { opacity },
  transition: {
    duration: 20.664,
    repeat: Infinity,
    times,
    ease: times.slice(1).map((_, i) => easeOut.includes(i) ? "easeOut" : "linear"),
  },
}));

// Keep the seven location markers above the light trails in both themes.
const markers = [
  [280.5, 71.731], [82.42, 141.321], [206.346, 141.321], [422.352, 141.321],
  [363.451, 210.91], [194.821, 280.5], [509.255, 280.5],
];

export default function GlobePulses() {
  return (
    <svg viewBox="0 0 561 307" className="absolute inset-0 w-full pointer-events-none">
      <defs>
        <mask id="utinet-globe-grid">
          <rect width="561" height="280.5" fill="white" />
          {markers.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="12.3" fill="black" />
          ))}
        </mask>
      </defs>
      <g mask="url(#utinet-globe-grid)" stroke="#80efff" strokeWidth="3">
        {segments.map(({ d, animate, transition }, index) => (
          <motion.path
            key={index}
            d={d}
            initial={{ opacity: 0 }}
            animate={animate}
            transition={transition}
          />
        ))}
      </g>
    </svg>
  );
}
