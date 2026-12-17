"use client";

import React, { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDownRight, Globe } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Landing({
  immediate = false,
}: {
  immediate?: boolean;
}) {
  const firstTextRef = useRef<HTMLParagraphElement>(null);
  const secondTextRef = useRef<HTMLParagraphElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const xPercentRef = useRef(0);
  const directionRef = useRef(-1);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let rafId: number;

    const ctx = gsap.context(() => {
      if (sliderRef.current) {
        gsap.to(sliderRef.current, {
          scrollTrigger: {
            trigger: document.documentElement,
            scrub: 0.25,
            start: 0,
            end: window.innerHeight,
            onUpdate: (e) => {
              directionRef.current = e.direction * -1;
            },
          },
          x: "-300px",
        });
      }
    });

    const animate = () => {
      if (xPercentRef.current < -100) {
        xPercentRef.current = 0;
      } else if (xPercentRef.current > 0) {
        xPercentRef.current = -100;
      }
      if (firstTextRef.current && secondTextRef.current) {
        gsap.set(firstTextRef.current, { xPercent: xPercentRef.current });
        gsap.set(secondTextRef.current, { xPercent: xPercentRef.current });
      }
      xPercentRef.current += 0.08 * directionRef.current;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const { fullName, roleLines, locationTop, locationBottom, heroImage } =
    portfolioData.personal;

  return (
    <div className="w-full bg-[#999D9E]">
      <motion.section
        id="top"
        initial={immediate ? { y: 0 } : { y: 300 }}
        animate={{
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.33, 1, 0.68, 1] as const,
            delay: immediate ? 0 : 2.1,
          },
        }}
        className="relative flex h-screen min-h-[700px] w-full overflow-hidden bg-[#999D9E]"
      >
      {/* Centered Hero Portrait */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <div className="relative h-[88vh] w-full max-w-[720px]">
          <Image
            src={heroImage}
            alt={fullName}
            fill
            priority
            className="object-contain object-bottom select-none"
          />
        </div>
      </div>

      {/* Left Location Pill Badge */}
      <div className="absolute top-[36%] left-0 z-10 hidden items-center gap-5 rounded-r-full bg-[#1c1d20] py-3.5 pr-5 pl-7 text-white shadow-lg md:flex">
        <div className="text-sm leading-tight font-normal text-neutral-200">
          <p>{locationTop}</p>
          <p>{locationBottom}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#999D9E]/30">
          <Globe className="h-6 w-6 animate-[spin_9s_linear_infinite] stroke-[1.5] text-white" />
        </div>
      </div>

      {/* Right Role Title */}
      <div className="absolute top-[32%] right-6 z-10 flex flex-col gap-6 text-white sm:right-[10%] md:top-[35%]">
        <ArrowDownRight className="h-7 w-7 stroke-[1.5] text-white" />
        <div className="text-2xl leading-snug font-normal tracking-tight sm:text-3xl md:text-4xl">
          {roleLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>

      {/* Bottom Infinite Scroll-Reactive Marquee */}
      <div className="pointer-events-none absolute bottom-10 left-0 z-10 w-full overflow-hidden sm:bottom-6">
        <div ref={sliderRef} className="relative flex whitespace-nowrap">
          <p
            ref={firstTextRef}
            className="relative m-0 pr-12 text-[18vw] leading-none font-normal tracking-[-0.03em] text-white select-none sm:text-[14vw] lg:text-[210px]"
          >
            {fullName} —
          </p>
          <p
            ref={secondTextRef}
            className="relative m-0 pr-12 text-[18vw] leading-none font-normal tracking-[-0.03em] text-white select-none sm:text-[14vw] lg:text-[210px]"
          >
            {fullName} —
          </p>
        </div>
      </div>
    </motion.section>
    </div>
  );
}
