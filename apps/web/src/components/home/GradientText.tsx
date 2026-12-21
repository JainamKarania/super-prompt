"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";

/** Headline text with a slowly shifting gradient. Static for reduced motion. */
export function GradientText({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <m.span
      className="text-gradient"
      style={{ backgroundSize: "200% auto" }}
      animate={
        reduce
          ? undefined
          : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
      }
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </m.span>
  );
}
