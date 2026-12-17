"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Magnetic from "./Magnetic";
import RoundedButton from "./RoundedButton";

function SocialIcon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "behance":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M7.8 11.4c.9-.4 1.4-1.2 1.4-2.2 0-1.9-1.4-2.9-3.6-2.9H1v11.4h4.9c2.4 0 3.9-1.2 3.9-3.3 0-1.4-.7-2.5-2-3Zm-4.6-3.3h2.1c1 0 1.7.4 1.7 1.3 0 .9-.6 1.4-1.7 1.4H3.2V8.1Zm2.3 7.8H3.2v-3.2h2.3c1.2 0 1.9.5 1.9 1.6 0 1.1-.7 1.6-1.9 1.6Zm9.7-8.7h4.6V8.6h-4.6V7.2Zm2.3 2.5c-2.6 0-4.4 1.9-4.4 4.5 0 2.7 1.7 4.4 4.5 4.4 2 0 3.5-1 4.1-2.6h-2c-.3.6-.9 1-1.9 1-1.2 0-2-.7-2.2-2h6.3c.1-.3.1-.6.1-1 0-2.5-1.7-4.3-4.5-4.3Zm-2.1 3.5c.2-1.1 1-1.8 2.1-1.8 1.2 0 1.9.7 2.1 1.8h-4.2Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const [localTime, setLocalTime] = useState<string>("");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-300, 0]);
  const xButton = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const rotateArrow = useTransform(scrollYProgress, [0, 1], [120, 90]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: portfolioData.personal.timeZone,
        }).format(new Date());
        setLocalTime(`${formatted} ${portfolioData.personal.timeZoneLabel}`);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  const { fullName, heroImage, email, phone, resumeUrl, editionYear } =
    portfolioData.personal;

  return (
    <motion.footer
      id="contact"
      ref={containerRef}
      style={{ y }}
      className="relative flex min-h-screen w-full flex-col justify-between bg-[#141516] px-6 pt-36 pb-10 text-white sm:px-12 md:px-24 lg:px-36"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Top Heading + Avatar */}
        <div className="relative border-b border-neutral-700 pb-20 sm:pb-24">
          <div className="flex items-center gap-5 sm:gap-7">
            <div className="relative h-16 w-16 overflow-hidden rounded-full bg-[#999D9E] sm:h-24 sm:w-24">
              <Image
                src={heroImage}
                alt={fullName}
                fill
                className="object-cover object-top"
              />
            </div>
            <h2 className="text-4xl leading-none font-normal tracking-tight sm:text-6xl lg:text-[5.5rem]">
              Let&apos;s work
            </h2>
          </div>
          <h2 className="mt-2 text-4xl leading-none font-normal tracking-tight sm:text-6xl lg:text-[5.5rem]">
            together
          </h2>

          {/* Magnetic "Get in touch" Floating Circle */}
          <motion.div
            style={{ x: xButton }}
            className="absolute right-12 -bottom-20 z-10 hidden sm:block md:right-32"
          >
            <RoundedButton
              href={`mailto:${email}`}
              backgroundColor="#334BD3"
              className="!h-40 !w-40 !border-none !bg-[#455CE9] !p-0 text-base font-normal text-white sm:!h-44 sm:!w-44"
            >
              Get in touch
            </RoundedButton>
          </motion.div>

          {/* Animated Diagonal Arrow */}
          <motion.div
            style={{ rotate: rotateArrow }}
            className="absolute top-12 right-4 hidden sm:block"
          >
            <ArrowDownLeft className="h-6 w-6 stroke-[1.5] text-white" />
          </motion.div>
        </div>

        {/* Contact & Resume Pill Buttons */}
        <div className="mt-16 flex flex-wrap gap-4 sm:mt-20">
          <RoundedButton
            href={`mailto:${email}`}
            backgroundColor="#455CE9"
            className="!border-neutral-600 !px-8 !py-5 text-sm font-normal text-white sm:text-base"
          >
            {email}
          </RoundedButton>
          <RoundedButton
            href={`tel:${phone.replace(/\s+/g, "")}`}
            backgroundColor="#455CE9"
            className="!border-neutral-600 !px-8 !py-5 text-sm font-normal text-white sm:text-base"
          >
            {phone}
          </RoundedButton>
          <RoundedButton
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            backgroundColor="#455CE9"
            className="!border-neutral-600 !px-8 !py-5 text-sm font-normal text-white sm:text-base"
          >
            <span className="inline-flex items-center gap-1.5">
              View Resume <ArrowUpRight className="h-4 w-4" />
            </span>
          </RoundedButton>
          <RoundedButton
            href={resumeUrl}
            download="Dev-Maheshwari-Resume.pdf"
            backgroundColor="#455CE9"
            className="!border-neutral-600 !px-8 !py-5 text-sm font-normal text-white sm:text-base"
          >
            <span className="inline-flex items-center gap-1.5">
              <Download className="h-4 w-4" /> Download Resume
            </span>
          </RoundedButton>
        </div>
      </div>

      {/* Bottom Meta & Socials */}
      <div className="mx-auto mt-24 flex w-full max-w-[1300px] flex-col justify-between gap-8 border-t border-neutral-800/80 pt-8 sm:flex-row sm:items-end">
        <div className="flex gap-10 sm:gap-14">
          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-widest text-neutral-500 uppercase">
              Version
            </span>
            <p className="text-sm font-normal text-neutral-200">{editionYear}</p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs tracking-widest text-neutral-500 uppercase">
              Local time
            </span>
            <p className="text-sm font-normal text-neutral-200">
              {localTime || "—"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-widest text-neutral-500 uppercase">
            Socials
          </span>
          <div className="flex flex-wrap gap-6">
            {portfolioData.socials.map((social) => (
              <Magnetic key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-2 py-1 text-sm font-normal text-neutral-200 transition-colors hover:text-white"
                >
                  <SocialIcon name={social.name} />
                  <span>{social.name}</span>
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
