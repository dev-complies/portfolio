"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import Curve from "./Curve";
import Magnetic from "./Magnetic";

interface NavDrawerProps {
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const menuSlide = {
  initial: { x: "calc(100% + 100px)" },
  enter: {
    x: "0%",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
  },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
  },
};

const slide = {
  initial: { x: 80 },
  enter: (i: number) => ({
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1] as const,
      delay: 0.05 * i,
    },
  }),
  exit: (i: number) => ({
    x: 80,
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1] as const,
      delay: 0.05 * i,
    },
  }),
};

const scaleDot = {
  open: { scale: 1, transition: { duration: 0.3 } },
  closed: { scale: 0, transition: { duration: 0.4 } },
};

export default function NavDrawer({ onClose, onNavigate }: NavDrawerProps) {
  const [selectedIndicator, setSelectedIndicator] = useState("#work");

  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed top-0 right-0 z-40 h-screen w-full bg-[#1c1d20] text-white sm:w-[460px]"
    >
      <Curve />

      <div className="flex h-full flex-col justify-between px-12 pt-28 pb-12 sm:px-16">
        <div
          onMouseLeave={() => setSelectedIndicator("#work")}
          className="flex flex-col gap-3"
        >
          <div className="mb-8 border-b border-neutral-600 pb-4 text-xs tracking-widest text-neutral-400 uppercase">
            Navigation
          </div>

          {portfolioData.navItems.map((item, idx) => {
            const isActive = selectedIndicator === item.href;
            return (
              <motion.div
                key={item.href}
                custom={idx}
                variants={slide}
                initial="initial"
                animate="enter"
                exit="exit"
                onMouseEnter={() => setSelectedIndicator(item.href)}
                className="relative flex items-center"
              >
                <motion.div
                  variants={scaleDot}
                  animate={isActive ? "open" : "closed"}
                  className="absolute -left-6 h-2.5 w-2.5 rounded-full bg-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(item.href);
                    onClose();
                  }}
                  className="cursor-pointer py-1 text-left text-4xl font-light tracking-tight text-white transition-opacity hover:opacity-80 sm:text-5xl"
                >
                  {item.title}
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-widest text-neutral-400 uppercase">
            Socials
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            {portfolioData.socials.map((social) => (
              <Magnetic key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1 text-neutral-200 transition-colors hover:text-white"
                >
                  {social.name}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
