"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Magnetic from "./Magnetic";
import RoundedButton from "./RoundedButton";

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
              <Download className="h-4 w-4" /> Download CV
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
                  className="group relative inline-block py-1 text-sm font-normal text-neutral-200 transition-colors hover:text-white"
                >
                  {social.name}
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
