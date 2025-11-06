"use client";

import { AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import type { PropsWithChildren } from "react";

export function MotionRoot({ children }: PropsWithChildren) {
  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </LazyMotion>
  );
}
