"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Curve() {
  const height = typeof window !== "undefined" ? window.innerHeight : 900;

  const initialPath = `M100 0 L100 ${height} Q-100 ${height / 2} 100 0`;
  const targetPath = `M100 0 L100 ${height} Q100 ${height / 2} 100 0`;

  const curveVariants = {
    initial: {
      d: initialPath,
    },
    enter: {
      d: targetPath,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] as const },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  return (
    <svg
      className="pointer-events-none absolute top-0 -left-[99px] h-full w-[100px] fill-[#1c1d20] stroke-none"
      aria-hidden="true"
    >
      <motion.path
        variants={curveVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      />
    </svg>
  );
}
