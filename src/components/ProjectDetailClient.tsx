"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Lock, Play } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import Header from "./Header";
import RoundedButton from "./RoundedButton";
import Footer from "./Footer";

function ScaledLiveIframe({
  src,
  title,
  targetWidth = 1440,
  targetHeight = 900,
}: {
  src: string;
  title: string;
  targetWidth?: number;
  targetHeight?: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const updateScale = () => {
      setScale(el.clientWidth / targetWidth);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [targetWidth]);

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={() => setIsUnlocked(false)}
      className="relative h-full w-full overflow-hidden bg-white"
    >
      <iframe
        src={src}
        title={title}
        style={{
          width: `${targetWidth}px`,
          height: `${targetHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className={`border-0 bg-white ${
          isUnlocked ? "pointer-events-auto" : "pointer-events-none"
        }`}
      />
      {!isUnlocked && (
        <button
          type="button"
          onClick={() => setIsUnlocked(true)}
          aria-label="Click to scroll live"
          className="group absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-transparent"
        >
          <span className="rounded-full bg-[#141516]/85 px-4 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
            Click to scroll live
          </span>
        </button>
      )}
    </div>
  );
}

function Revolving3DLogo({ src, alt }: { src: string; alt: string }) {
  // 14 stacked Z-slices create a solid 3D extruded thickness (~24px deep)
  const depthLayers = Array.from({ length: 12 }, (_, i) => -10 + i * 1.8);

  return (
    <div className="mx-auto flex h-[340px] max-w-[1300px] flex-col items-center justify-center sm:h-[440px]">
      <div className="relative flex items-center justify-center [perspective:1100px]">
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-[220px] w-[300px] sm:h-[300px] sm:w-[420px]"
        >
          {/* Back Face (un-mirrored) */}
          <div
            style={{
              transform: "translateZ(-12px) rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
            className="absolute inset-0"
          >
            <Image src={src} alt={alt} fill priority className="object-contain" />
          </div>

          {/* 3D Extrusion Depth Slices */}
          {depthLayers.map((z) => (
            <div
              key={z}
              style={{
                transform: `translateZ(${z}px)`,
                filter: "brightness(0.55) saturate(1.2)",
              }}
              className="pointer-events-none absolute inset-0"
            >
              <Image src={src} alt="" fill className="object-contain" />
            </div>
          ))}

          {/* Front Face */}
          <div
            style={{
              transform: "translateZ(12px)",
              backfaceVisibility: "hidden",
            }}
            className="absolute inset-0"
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority
              className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.12)]"
            />
          </div>
        </motion.div>
      </div>

      {/* Soft Ground Shadow */}
      <motion.div
        animate={{ scaleX: [1, 0.35, 1, 0.35, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        className="mt-6 h-4 w-56 rounded-full bg-black/10 blur-md sm:w-72"
      />
    </div>
  );
}

function MacBookMockup({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1060px]">
      {/* Lid / Screen Bezel */}
      <div className="relative rounded-t-[20px] border-[10px] border-[#18191b] bg-[#18191b] shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:rounded-t-[28px] sm:border-[14px]">
        {/* Camera Notch / Dot */}
        <div className="pointer-events-none absolute -top-[9px] left-1/2 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-neutral-700" />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#0B0C0F]">
          {children}
        </div>
      </div>
      {/* Aluminum Lower Deck & Hinge Lip */}
      <div className="relative mx-auto h-3.5 w-[106%] -left-[3%] rounded-b-xl bg-gradient-to-b from-[#d9dce0] via-[#b8bcc2] to-[#8e9399] shadow-[0_14px_30px_rgba(0,0,0,0.25)] sm:h-5">
        <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#9ca1a7]" />
      </div>
    </div>
  );
}

function SageDomeTransition({ color }: { color: string }) {
  const domeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: domeProgress } = useScroll({
    target: domeRef,
    offset: ["start end", "end end"],
  });
  const domeHeight = useTransform(domeProgress, [0, 0.9], [40, 0]);

  return (
    <motion.div
      ref={domeRef}
      style={{ height: domeHeight }}
      className="relative w-full overflow-visible"
    >
      <div
        style={{ backgroundColor: color }}
        className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] shadow-[0px_60px_50px_rgba(0,0,0,0.748)]"
      />
    </motion.div>
  );
}

function LaptopShowcase({
  showcase,
  title,
}: {
  showcase: NonNullable<NonNullable<ProjectItem["caseStudy"]>["twiceShowcase"]>;
  title: string;
}) {
  const hasSlides = showcase.macbook1Screens.length > 0;
  const [screenIndex, setScreenIndex] = useState(0);
  const [interactiveLive, setInteractiveLive] = useState(true);

  useEffect(() => {
    if (interactiveLive || !hasSlides) return;
    const timer = setInterval(() => {
      setScreenIndex((prev) => (prev + 1) % showcase.macbook1Screens.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [interactiveLive, hasSlides, showcase.macbook1Screens.length]);

  return (
    <div
      style={{ backgroundColor: showcase.canvasColor }}
      className="relative w-full px-6 py-20 sm:px-12 sm:py-28 md:px-20"
    >
      <div className="mx-auto mb-5 flex max-w-[1060px] items-center justify-between">
        <div className="flex items-center gap-2 text-xs tracking-widest text-[#1c1d20]/70 uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
          <span>
            {interactiveLive || !hasSlides
              ? "Interactive Live Website"
              : "Live Screens Tour (Auto-Play)"}
          </span>
        </div>
        {hasSlides && (
          <button
            type="button"
            onClick={() => setInteractiveLive((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1c1d20] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#455CE9]"
          >
            {interactiveLive ? (
              <>
                <Play className="h-3 w-3" />
                <span>Auto-Play Screens</span>
              </>
            ) : (
              <>
                <Globe className="h-3 w-3" />
                <span>Interact Live</span>
              </>
            )}
          </button>
        )}
      </div>

      <MacBookMockup>
        {interactiveLive ? (
          <ScaledLiveIframe
            src={showcase.liveIframeUrl}
            title={`${title} live website`}
            targetWidth={1680}
            targetHeight={1050}
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={showcase.macbook1Screens[screenIndex]}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={showcase.macbook1Screens[screenIndex]}
                alt={`${title} screen ${screenIndex + 1}`}
                fill
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </MacBookMockup>
    </div>
  );
}

function MobileShowcase({
  showcase,
  title,
}: {
  showcase: NonNullable<NonNullable<ProjectItem["caseStudy"]>["twiceShowcase"]>;
  title: string;
}) {
  return (
    <div
      style={{ backgroundColor: showcase.canvasColor }}
      className="relative w-full pt-20 pb-10 sm:pt-28"
    >
      {/* Centered Tall Live Interactive iPhone */}
      <div className="px-6 pb-24 sm:px-12 sm:pb-32 md:px-20">
        <div className="relative mx-auto aspect-[390/790] w-full max-w-[365px] rounded-[42px] border-[10px] border-[#18191b] bg-[#18191b] shadow-[0_30px_70px_rgba(0,0,0,0.3)]">
          {/* Dynamic Island */}
          <div className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-4 w-22 -translate-x-1/2 rounded-full bg-[#0e0f10]" />
          <div className="relative h-full w-full overflow-hidden rounded-[32px] bg-white">
            <ScaledLiveIframe
              src={showcase.liveIframeUrl}
              title={`${title} mobile live website`}
              targetWidth={440}
              targetHeight={890}
            />
          </div>
        </div>
      </div>

      {/* Curved Sage-Gray Dome Transition into Dark Footer */}
      <SageDomeTransition color={showcase.canvasColor} />
    </div>
  );
}

function PageTransitionCurtain({
  title,
  onDone,
}: {
  title: string;
  onDone: () => void;
}) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    const raf = requestAnimationFrame(update);
    const timer = setTimeout(onDone, 750);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [onDone]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 260} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  return (
    <motion.div
      initial={{ top: 0 }}
      exit={{
        top: "-100vh",
        transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
      }}
      className="fixed inset-0 z-[99] flex h-screen w-screen items-center justify-center bg-[#141516]"
    >
      {dimension.width > 0 && (
        <>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9, transition: { duration: 0.35 } }}
            className="relative z-10 flex items-center text-3xl font-normal tracking-tight text-white sm:text-5xl"
          >
            <span className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-white" />
            {title}
          </motion.p>
          <svg
            className="pointer-events-none absolute top-0 h-[calc(100%+260px)] w-full fill-[#141516]"
            aria-hidden="true"
          >
            <motion.path
              initial={{ d: initialPath }}
              exit={{
                d: targetPath,
                transition: {
                  duration: 0.7,
                  ease: [0.76, 0, 0.24, 1],
                  delay: 0.15,
                },
              }}
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}

function SwarajCaseStudyContent({
  details,
}: {
  details: NonNullable<NonNullable<ProjectItem["caseStudy"]>["swarajDetails"]>;
}) {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const activeInterface = details.interfaces[activeRoleIdx];

  return (
    <section className="px-6 pt-20 pb-20 sm:px-12 sm:pt-24 sm:pb-24 md:px-24 lg:px-36">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        {/* 01 & 02: High-Contrast Overview + Problem Bento */}
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-3xl bg-[#1E1829] p-8 text-white sm:p-10"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#1E1829]/40 blur-[80px]" />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] tracking-widest text-neutral-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              01 · Project Overview
            </span>
            <h2 className="mt-5 text-2xl font-normal tracking-tight sm:text-3xl">
              One Unified Digital Ecosystem
            </h2>
            <p className="mt-4 text-base leading-relaxed font-light text-neutral-300">
              {details.overview}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {details.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#FAF9F6] p-8 sm:p-10"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-3 py-1 text-[11px] tracking-widest text-neutral-600 uppercase">
                02 · The Challenge
              </span>
              <h3 className="mt-5 text-2xl font-normal tracking-tight text-[#1c1d20]">
                {details.challengeHeading ?? "Replacing Disconnected Workflows"}
              </h3>
              <p className="mt-4 text-base leading-relaxed font-light text-neutral-600">
                {details.problem}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-5 text-xs text-neutral-500">
              {(details.challengeChips ?? [
                "OPD Booking",
                "Doctor Directory",
                "Hospital CMS",
              ]).map((chip, idx, arr) => (
                <React.Fragment key={chip}>
                  <span className="rounded-full bg-white px-3 py-1 font-medium text-[#1c1d20] shadow-xs">
                    {chip}
                  </span>
                  {idx < arr.length - 1 && <span>+</span>}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 03 & 04: Interactive Multi-Role Architecture Explorer */}
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs tracking-widest text-[#1E1829] uppercase">
                03 &amp; 04 · Interactive Role Architecture
              </p>
              <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#1c1d20] sm:text-3xl">
                Three Interconnected Interfaces
              </h2>
              <p className="mt-2 max-w-[620px] text-sm font-light text-neutral-600 sm:text-base">
                {details.solutionIntro}
              </p>
            </div>

            {/* Interactive Role Switcher Pills */}
            <div className="flex flex-wrap gap-2 rounded-2xl bg-neutral-100 p-1.5">
              {details.interfaces.map((iface, idx) => (
                <button
                  key={iface.title}
                  type="button"
                  onClick={() => setActiveRoleIdx(idx)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    activeRoleIdx === idx
                      ? "bg-[#1E1829] text-white shadow-sm"
                      : "text-neutral-600 hover:text-[#1c1d20]"
                  }`}
                >
                  {iface.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Role Details + Live Permission Matrix */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeInterface.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between rounded-2xl bg-[#f7f8fa] p-6 sm:p-8"
              >
                <div>
                  <span className="font-mono text-xs text-[#1E1829]">
                    INTERFACE 0{activeRoleIdx + 1}
                  </span>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#1c1d20]">
                    {activeInterface.title}
                  </h3>
                  {activeInterface.description && (
                    <p className="mt-2 text-sm font-light text-neutral-600">
                      {activeInterface.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {activeInterface.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-neutral-200/80 bg-white p-3.5 text-sm font-light text-[#1c1d20]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E1829]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Role-Based Access Matrix */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
              <div className="grid grid-cols-[1fr_80px_100px] bg-[#1E1829] px-5 py-3.5 text-[11px] font-medium tracking-wider text-white uppercase">
                <span>Module Access</span>
                <span className="text-center">
                  {details.matrixColumns?.[0] ?? "Admin"}
                </span>
                <span className="text-center">
                  {details.matrixColumns?.[1] ?? "Super Admin"}
                </span>
              </div>
              {details.roleMatrix.map((row, i) => {
                const highlightAdmin = activeRoleIdx === 1 && row.admin;
                const highlightSuper = activeRoleIdx === 2 && row.superAdmin;
                return (
                  <div
                    key={row.feature}
                    className={`grid grid-cols-[1fr_80px_100px] items-center px-5 py-3.5 text-sm transition-colors ${
                      i !== 0 ? "border-t border-neutral-200" : ""
                    } ${
                      highlightAdmin || highlightSuper
                        ? "bg-[#1E1829]/6"
                        : "bg-white"
                    }`}
                  >
                    <span className="font-normal text-[#1c1d20]">
                      {row.feature}
                    </span>
                    <span className="text-center font-semibold">
                      {row.admin ? (
                        <span className="text-[#1E1829]">✓</span>
                      ) : (
                        <span className="text-neutral-300">—</span>
                      )}
                    </span>
                    <span className="text-center font-semibold text-[#1E1829]">
                      {row.superAdmin ? "✓" : "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 05. Project Highlights Strip */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {details.highlights.map((h, idx) => (
            <div
              key={h.label}
              className={`rounded-2xl p-6 ${
                idx === 0 || idx === 4
                  ? "bg-[#1E1829] text-white"
                  : "border border-neutral-200 bg-[#FAF9F6] text-[#1c1d20]"
              }`}
            >
              <p className="text-3xl font-normal tracking-tight">{h.value}</p>
              <p
                className={`mt-1.5 text-xs ${
                  idx === 0 || idx === 4
                    ? "text-neutral-400"
                    : "text-neutral-600"
                }`}
              >
                {h.label}
              </p>
            </div>
          ))}
        </div>

        {/* 06. Tech Stack & Project Passport */}
        <div className="rounded-3xl border border-neutral-200 bg-[#fafafa] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs tracking-widest text-neutral-500 uppercase">
              06 · Project Information &amp; Tech Stack
            </p>
            <p className="text-xs text-neutral-500">
              {details.confidentialityNote}
            </p>
          </div>
          <div className="mb-6 flex flex-wrap gap-2">
            {details.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#1E1829] px-3.5 py-1.5 text-xs font-medium text-white"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {details.details.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-neutral-200/80 bg-white p-4"
              >
                <p className="text-[11px] tracking-wider text-neutral-400 uppercase">
                  {row.label}
                </p>
                {row.href ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#1E1829] hover:underline"
                  >
                    <span>{row.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-[#1c1d20]">
                    {row.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Tilt3DCard({
  screen,
  featured = false,
  onSelect,
}: {
  screen: { src: string; title: string; role: string };
  featured?: boolean;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 12,
      ry: px * 14,
    });
  };

  return (
    <div className={`[perspective:1200px] ${featured ? "lg:col-span-2" : ""}`}>
      <button
        type="button"
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            tilt.rx !== 0 || tilt.ry !== 0 ? 1.02 : 1
          })`,
          transformStyle: "preserve-3d",
        }}
        className="group relative w-full cursor-zoom-in overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 text-left shadow-[0_20px_50px_rgba(20,21,22,0.1)] transition-transform duration-200 ease-out hover:shadow-[0_32px_70px_rgba(30,24,41,0.2)] sm:p-4"
      >
        <div className="relative aspect-[1600/909] w-full overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50">
          <Image
            src={screen.src}
            alt={screen.title}
            fill
            unoptimized
            className="object-contain"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <p className="text-sm font-medium tracking-tight text-[#1c1d20] sm:text-base">
            {screen.title}
          </p>
          <span className="rounded-full bg-[#1E1829] px-3 py-0.5 text-[11px] font-medium text-white">
            {screen.role}
          </span>
        </div>
      </button>
    </div>
  );
}

function Admin3DGallery({
  screens,
}: {
  screens: { src: string; title: string; role: string }[];
}) {
  const [selected, setSelected] = useState<{
    src: string;
    title: string;
    role: string;
  } | null>(null);

  return (
    <section className="bg-white px-6 pb-24 sm:px-12 md:px-24 lg:px-36">
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-neutral-300 pt-12">
          <div>
            <p className="text-xs tracking-widest text-[#1E1829] uppercase">
              07 · Admin &amp; Super Admin Consoles
            </p>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#1c1d20] sm:text-3xl">
              Multi-Role Dashboard Interfaces
            </h2>
          </div>
          <p className="text-xs text-neutral-500">
            Hover to tilt in 3D · Click any screen to inspect full-size
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {screens.map((screen, idx) => (
            <Tilt3DCard
              key={screen.src}
              screen={screen}
              featured={idx === 0}
              onSelect={() => setSelected(screen)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-10"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1200px] overflow-hidden rounded-2xl bg-white p-3 shadow-2xl sm:p-4"
            >
              <div className="relative aspect-[1600/909] w-full overflow-hidden rounded-xl">
                <Image
                  src={selected.src}
                  alt={selected.title}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2">
                <p className="text-sm font-medium text-[#1c1d20]">
                  {selected.title}
                </p>
                <span className="rounded-full bg-[#1E1829] px-3 py-0.5 text-xs text-white">
                  {selected.role}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CurvedFooterDome({
  footerBannerImage,
  title,
}: {
  footerBannerImage?: string;
  title: string;
}) {
  const bottomSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: bottomSectionRef,
    offset: ["start end", "end start"],
  });
  const circleHeight = useTransform(scrollYProgress, [0, 0.9], [50, 0]);

  return (
    <section
      ref={bottomSectionRef}
      className="overflow-hidden px-6 pt-8 pb-20 sm:px-12 sm:pb-28 md:px-24 lg:px-36"
    >
      {footerBannerImage && (
        <div className="mx-auto mb-16 max-w-[1300px] overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-sm">
          <Image
            src={footerBannerImage}
            alt={`${title} closing visual`}
            width={1366}
            height={714}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <motion.div style={{ height: circleHeight }} className="relative w-full">
        <div className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] bg-white shadow-[0px_60px_50px_rgba(0,0,0,0.748)]" />
      </motion.div>
    </section>
  );
}

export default function ProjectDetailClient({
  project,
}: {
  project: ProjectItem;
}) {
  const router = useRouter();
  const [showCurtain, setShowCurtain] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === "#contact") {
        const el = document.querySelector("#contact");
        if (el instanceof HTMLElement) {
          lenisRef.current?.scrollTo(el, { duration: 1.4 });
          return;
        }
      }
      if (href === "#top" || href === "#") {
        router.push("/");
        return;
      }
      router.push(`/${href}`);
    },
    [router]
  );

  const cs = project.caseStudy;

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#141516]">
      <AnimatePresence mode="wait">
        {showCurtain && (
          <PageTransitionCurtain
            title={project.title}
            onDone={() => setShowCurtain(false)}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 bg-white text-[#1c1d20]">
        <Header onNavigate={handleNavigate} theme="dark" />

        {/* Project Hero Header */}
        <section className="px-6 pt-36 pb-16 sm:px-12 sm:pt-44 md:px-24 lg:px-36">
          <div className="mx-auto max-w-[1300px]">
            <Link
              href="/#work"
              className="mb-10 inline-flex items-center gap-2 text-xs tracking-widest text-neutral-500 uppercase transition-colors hover:text-[#455CE9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to all work</span>
            </Link>

            <h1 className="max-w-[960px] text-4xl leading-[1.08] font-normal tracking-tight sm:text-6xl lg:text-[5rem]">
              {project.title}
            </h1>
            {cs && (
              <p className="mt-6 max-w-[760px] text-lg leading-relaxed font-light text-neutral-600 sm:text-xl">
                {cs.subtitle}
              </p>
            )}

            {/* Metadata Columns + Floating Magnetic CTA */}
            <div className="relative mt-16 grid gap-8 border-t border-neutral-300 pt-10 sm:grid-cols-3">
              <div>
                <p className="text-xs tracking-widest text-neutral-400 uppercase">
                  Role / Services
                </p>
                <p className="mt-3 text-base font-normal">
                  {cs ? cs.role : project.category}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest text-neutral-400 uppercase">
                  Tools &amp; Scope
                </p>
                <p className="mt-3 text-base font-normal">
                  {cs ? `${cs.tools.join(" · ")} (${cs.duration})` : project.category}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-widest text-neutral-400 uppercase">
                  Year
                </p>
                <p className="mt-3 text-base font-normal">{project.year}</p>
                {cs?.githubUrl ? (
                  <a
                    href={cs.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-medium text-[#1c1d20] transition-colors hover:border-[#455CE9] hover:bg-[#455CE9] hover:text-white"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : cs?.isPrivateRepo ? (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-neutral-100 px-3.5 py-1.5 text-xs font-medium text-neutral-600">
                    <Lock className="h-3 w-3" />
                    <span>Private Client Repo</span>
                  </span>
                ) : null}
              </div>

              {(cs?.liveUrl || cs?.behanceUrl) && (
                <div className="sm:absolute sm:-top-20 sm:right-8">
                  <RoundedButton
                    href={cs.liveUrl ?? cs.behanceUrl}
                    backgroundColor="#334BD3"
                    className="!h-36 !w-36 !border-none !bg-[#455CE9] !p-0 text-sm font-normal text-white shadow-xl sm:!h-40 sm:!w-40"
                  >
                    <span className="inline-flex items-center gap-1">
                      {cs.liveUrl ? "Live Site" : "Behance"}{" "}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </RoundedButton>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full-Width Cover, 3D Revolving Logo, or Full Behance Case Study Showcase */}
        <section className="px-6 pb-16 sm:px-12 md:px-24 lg:px-36">
          {cs?.heroLogo3D ? (
            <Revolving3DLogo
              src={cs.heroLogo3D}
              alt={`${project.title} 3D logo`}
            />
          ) : cs?.fullCaseStudyImage ? (
            <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {cs.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-[#141516] p-6 text-white sm:p-8"
                  >
                    <p className="text-3xl font-normal tracking-tight sm:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-2 text-xs tracking-wide text-neutral-400 uppercase">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                <Image
                  src={cs.fullCaseStudyImage}
                  alt={`${project.title} full case study`}
                  width={cs.fullCaseStudyWidth ?? 1660}
                  height={cs.fullCaseStudyHeight ?? 16383}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[1300px] overflow-hidden rounded-3xl border border-neutral-200 bg-[#FAF9F6] shadow-sm">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </section>

        {/* 2. Laptop Screen Showcase (Auto-Play Screens by default) */}
        {cs?.twiceShowcase && (
          <LaptopShowcase showcase={cs.twiceShowcase} title={project.title} />
        )}

        {/* 3. Structured Client Project Details (Swaraj Hospital 01–06) */}
        {cs?.swarajDetails && (
          <SwarajCaseStudyContent details={cs.swarajDetails} />
        )}

        {/* 3.5 Interactive 3D Admin & Super Admin Dashboard Gallery */}
        {cs?.swarajDetails?.adminScreens && (
          <Admin3DGallery screens={cs.swarajDetails.adminScreens} />
        )}

        {/* 4. Mobile Screens Showcase + Curved Sage Dome into Dark Footer */}
        {cs?.twiceShowcase ? (
          <MobileShowcase showcase={cs.twiceShowcase} title={project.title} />
        ) : (
          <CurvedFooterDome
            footerBannerImage={cs?.footerBannerImage}
            title={project.title}
          />
        )}
      </div>

      <Footer />
    </main>
  );
}
