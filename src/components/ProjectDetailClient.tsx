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
          className="absolute inset-0 z-10 flex cursor-pointer items-end justify-center bg-transparent pb-4"
        >
          <span className="rounded-full bg-[#141516]/85 px-3.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-transform hover:scale-105">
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

function TwiceProjectShowcase({
  showcase,
  title,
}: {
  showcase: NonNullable<NonNullable<ProjectItem["caseStudy"]>["twiceShowcase"]>;
  title: string;
}) {
  const [screenIndex, setScreenIndex] = useState(0);
  const [interactiveLive, setInteractiveLive] = useState(false);
  const [zoomedMobile, setZoomedMobile] = useState<string | null>(null);
  const mobileRowRef = useRef<HTMLDivElement>(null);
  const domeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileRowRef,
    offset: ["start end", "end start"],
  });
  const middleMobileY = useTransform(mobileProgress, [0, 1], [40, -40]);
  const sideMobileY = useTransform(mobileProgress, [0, 1], [-20, 20]);

  const { scrollYProgress: domeProgress } = useScroll({
    target: domeRef,
    offset: ["start end", "end end"],
  });
  const domeHeight = useTransform(domeProgress, [0, 0.9], [40, 0]);

  useEffect(() => {
    if (interactiveLive) return;
    const timer = setInterval(() => {
      setScreenIndex((prev) => (prev + 1) % showcase.macbook1Screens.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [interactiveLive, showcase.macbook1Screens.length]);

  return (
    <div
      style={{ backgroundColor: showcase.canvasColor }}
      className="relative w-full pt-24 pb-10 sm:pt-32"
    >
      {/* 1. First MacBook Pro 16" Mockup — Auto-playing Live Screens / Interactive Iframe */}
      <div className="px-6 pb-20 sm:px-12 sm:pb-28 md:px-20">
        <div className="mx-auto mb-5 flex max-w-[1060px] items-center justify-between">
          <div className="flex items-center gap-2 text-xs tracking-widest text-[#1c1d20]/70 uppercase">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
            <span>
              {interactiveLive
                ? "Interactive Live Website"
                : "Live Screens Tour"}
            </span>
          </div>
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
        </div>

        <MacBookMockup>
          {interactiveLive ? (
            <ScaledLiveIframe
              src={showcase.liveIframeUrl}
              title={`${title} live website`}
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

      {/* 2. Frameless Screen Capture (optional) */}
      {showcase.framelessScreen && (
        <div className="px-6 pb-20 sm:px-16 sm:pb-28 md:px-28">
          <div className="mx-auto max-w-[1060px] overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.16)]">
            <Image
              src={showcase.framelessScreen}
              alt={`${title} doctors directory`}
              width={1440}
              height={900}
              className="h-auto w-full"
            />
          </div>
        </div>
      )}

      {/* 3. Full-Bleed Dark-Scrim Showcase Band (optional) */}
      {showcase.fullBleedScreen && (
        <div className="relative my-8 w-full overflow-hidden">
          <div className="relative aspect-[16/9] max-h-[620px] w-full">
            <Image
              src={showcase.fullBleedScreen}
              alt={`${title} clinical comparison`}
              fill
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#0B0C0F]/20" />
          </div>
        </div>
      )}

      {/* 4. Second MacBook Pro 16" Mockup (optional) */}
      {showcase.macbook2Screen && (
        <div className="px-6 pt-20 pb-20 sm:px-12 sm:pt-28 sm:pb-28 md:px-20">
          <MacBookMockup>
            <div className="relative h-full w-full">
              <Image
                src={showcase.macbook2Screen}
                alt={`${title} specialities`}
                fill
                className="object-cover object-top"
              />
            </div>
          </MacBookMockup>
        </div>
      )}

      {/* 5. 3-Column Scalable & Staggered Mobile Showcase (Center = Live Interactive iPhone) */}
      <div
        ref={mobileRowRef}
        className="px-6 pt-8 pb-24 sm:px-12 sm:pb-32 md:px-20"
      >
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 sm:grid-cols-3 sm:gap-8 lg:gap-14">
          {showcase.mobileScreens.map((mobileSrc, idx) =>
            idx === 1 ? (
              <motion.div
                key="live-iphone-center"
                style={{ y: middleMobileY }}
                className="relative mx-auto aspect-[430/780] w-full max-w-[390px] rounded-[40px] border-[9px] border-[#18191b] bg-[#18191b] shadow-[0_30px_70px_rgba(0,0,0,0.3)]"
              >
                {/* Dynamic Island */}
                <div className="pointer-events-none absolute top-2 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0e0f10]" />
                <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-white">
                  <ScaledLiveIframe
                    src={showcase.liveIframeUrl}
                    title={`${title} mobile live website`}
                    targetWidth={430}
                    targetHeight={780}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.button
                key={`${mobileSrc}-${idx}`}
                type="button"
                onClick={() => setZoomedMobile(mobileSrc)}
                style={{ y: sideMobileY }}
                className="group relative mx-auto aspect-[390/844] w-full max-w-[360px] cursor-zoom-in overflow-hidden rounded-[26px] shadow-[0_24px_55px_rgba(0,0,0,0.22)] transition-transform duration-500 ease-out hover:scale-[1.03]"
              >
                <Image
                  src={mobileSrc}
                  alt={`${title} mobile view ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                />
              </motion.button>
            )
          )}
        </div>
      </div>

      {/* Mobile Screen Zoom Lightbox */}
      <AnimatePresence>
        {zoomedMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedMobile(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}
              className="relative aspect-[390/844] h-[85vh] max-h-[844px] overflow-hidden rounded-[32px] shadow-2xl"
            >
              <Image
                src={zoomedMobile}
                alt={`${title} mobile preview`}
                fill
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Curved Sage-Gray Dome Transition into Dark Footer */}
      <motion.div
        ref={domeRef}
        style={{ height: domeHeight }}
        className="relative w-full overflow-visible"
      >
        <div
          style={{ backgroundColor: showcase.canvasColor }}
          className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] shadow-[0px_60px_50px_rgba(0,0,0,0.748)]"
        />
      </motion.div>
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
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenisRef.current = lenis;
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

        {/* Structured Client Project Details (Swaraj Hospital) */}
        {cs?.swarajDetails && (
          <section className="px-6 pb-24 sm:px-12 md:px-24 lg:px-36">
            <div className="mx-auto flex max-w-[1300px] flex-col gap-16">
              {/* Project Overview */}
              <div className="border-t border-neutral-300 pt-12">
                <p className="text-xs tracking-widest text-neutral-400 uppercase">
                  Project Overview
                </p>
                <p className="mt-4 max-w-[920px] text-xl leading-relaxed font-normal tracking-tight text-[#1c1d20] sm:text-2xl">
                  {cs.swarajDetails.overview}
                </p>
              </div>

              {/* Challenge & Solution */}
              <div className="grid gap-10 border-t border-neutral-300 pt-12 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="text-xs tracking-widest text-neutral-400 uppercase">
                    The Challenge
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-light text-neutral-700">
                    {cs.swarajDetails.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-[#455CE9] uppercase">
                    The Solution
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-light text-neutral-700">
                    {cs.swarajDetails.solution}
                  </p>
                </div>
              </div>

              {/* Key Features & Design Philosophy */}
              <div className="grid gap-10 border-t border-neutral-300 pt-12 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="text-xs tracking-widest text-neutral-400 uppercase">
                    Key Features
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {cs.swarajDetails.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm font-light text-neutral-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#455CE9]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={cs.swarajDetails.featuresLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-[#1c1d20] transition-colors hover:border-[#455CE9] hover:bg-[#455CE9] hover:text-white"
                  >
                    <span>{cs.swarajDetails.featuresLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-widest text-neutral-400 uppercase">
                    Design Philosophy
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-light text-neutral-700">
                    {cs.swarajDetails.designPhilosophy}
                  </p>
                </div>
              </div>

              {/* Project Details Table */}
              <div className="border-t border-neutral-300 pt-12">
                <p className="mb-6 text-xs tracking-widest text-neutral-400 uppercase">
                  Project Details
                </p>
                <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#fafafa]">
                  {cs.swarajDetails.details.map((row, i) => (
                    <div
                      key={row.label}
                      className={`flex flex-col justify-between gap-1 px-6 py-4 sm:flex-row sm:items-center ${
                        i !== 0 ? "border-t border-neutral-200" : ""
                      }`}
                    >
                      <span className="text-xs tracking-wider text-neutral-500 uppercase">
                        {row.label}
                      </span>
                      {row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#455CE9] hover:underline"
                        >
                          <span>{row.value}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-[#1c1d20]">
                          {row.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-neutral-500">
                  {cs.swarajDetails.confidentialityNote}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Twice-Style Multi-Screen & MacBook Showcase */}
        {cs?.twiceShowcase && (
          <TwiceProjectShowcase
            showcase={cs.twiceShowcase}
            title={project.title}
          />
        )}

        {/* Fallback Structured Case Study Deep Dive */}
        {cs && !cs.fullCaseStudyImage && !cs.twiceShowcase && (
          <section className="px-6 pb-24 sm:px-12 md:px-24 lg:px-36">
            <div className="mx-auto flex max-w-[1300px] flex-col gap-20">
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

              <div className="grid gap-10 border-t border-neutral-300 pt-14 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="text-xs tracking-widest text-[#C94A38] uppercase">
                    01 / The Problem
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-light text-neutral-600">
                    {cs.problem}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-widest text-[#455CE9] uppercase">
                    02 / Core Reframe
                  </p>
                  <p className="mt-4 text-base leading-relaxed font-normal text-[#1c1d20]">
                    &ldquo;{cs.insight}&rdquo;
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-300 pt-14">
                <p className="text-xs tracking-widest text-neutral-500 uppercase">
                  03 / Key Solutions
                </p>
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {cs.solutions.map((sol, i) => (
                    <div
                      key={sol}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-[#fafafa] p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-neutral-400">
                          0{i + 1}
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-[#455CE9]" />
                      </div>
                      <p className="text-sm leading-relaxed font-light text-neutral-700 sm:text-base">
                        {sol}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Closing Visual Banner + Animated Curved Footer Dome (when not twiceShowcase) */}
        {!cs?.twiceShowcase && (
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
