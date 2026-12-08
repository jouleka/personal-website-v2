"use client";

import { motion } from "framer-motion";
import type { DoodleKey } from "@/lib/projects";

import { DOODLES } from "@/lib/doodle-strokes";

const INK = "var(--ink)";

export function Doodle({
  name,
  draw = false,
  className,
}: {
  name: DoodleKey;
  draw?: boolean;
  className?: string;
}) {
  const strokes = DOODLES[name];
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g filter="url(#rough)">
        {strokes.map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            fill={s.fill ?? "none"}
            stroke={s.stroke ?? INK}
            strokeWidth={s.w ?? 3.5}
            initial={draw ? { pathLength: 0, fillOpacity: 0 } : false}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
              pathLength: { duration: 0.5, delay: i * 0.12, ease: "easeInOut" },
              fillOpacity: { duration: 0.3, delay: i * 0.12 + 0.35 },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
