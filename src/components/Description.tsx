"use client";

import React, { useLayoutEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import RoundedButton from "./RoundedButton";
import Magnetic from "./Magnetic";

const slideUpWord = {
  initial: { y: "100%" },
  open: (i: number) => ({
    y: "0%",
    transition: {
      duration: 0.5,
      ease: [0.33, 1, 0.68, 1] as const,
      delay: 0.015 * i,
    },
  }),
  closed: {
    y: "100%",
    transition: { duration: 0.4 },
  },
};

const opacityReveal = {
  initial: { opacity: 0 },
  open: {
    opacity: 1,
    transition: { duration: 0.6, delay: 0.15 },
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.4 },
  },
};

export default function Description({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const buttonWrapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-12%" });

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = buttonWrapRef.current;
    const container = containerRef.current;
    if (!wrap || !container) return;

    const ctx = gsap.context(() => {
      gsap.to(wrap, {
        y: -70,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const words = portfolioData.personal.aboutPhrase.split(" ");

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative z-10 bg-white px-6 pt-28 pb-24 text-[#1c1d20] sm:px-12 md:px-24 lg:px-36 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
        {/* Left: Word-by-word masked reveal */}
        <p className="max-w-[760px] text-2xl leading-[1.35] font-normal tracking-tight sm:text-3xl lg:text-[2.25rem]">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="relative mr-2 inline-flex overflow-hidden align-top"
            >
              <motion.span
                variants={slideUpWord}
                custom={idx}
                initial="initial"
                animate={isInView ? "open" : "closed"}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>

        {/* Right: Subtext + Parallax Magnetic Circular Button */}
        <div className="relative flex flex-col justify-between gap-12 lg:w-[300px]">
          <motion.div
            variants={opacityReveal}
            initial="initial"
            animate={isInView ? "open" : "closed"}
            className="flex flex-col gap-5"
          >
            <p className="text-base leading-relaxed font-light text-neutral-700">
              {portfolioData.personal.aboutSubtext}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-[#1c1d20] transition-colors hover:border-[#455CE9] hover:bg-[#455CE9] hover:text-white"
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={portfolioData.personal.resumeUrl}
                  download="Dev-Maheshwari-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1d20] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#455CE9]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <div ref={buttonWrapRef} className="self-end lg:mt-8 lg:self-start">
            <RoundedButton
              onClick={() => onNavigate("#contact")}
              backgroundColor="#455CE9"
              className="!h-40 !w-40 !border-none !bg-[#1c1d20] !p-0 text-base font-normal text-white sm:!h-44 sm:!w-44"
            >
              About me
            </RoundedButton>
          </div>
        </div>
      </div>
    </section>
  );
}
