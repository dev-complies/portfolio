"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Lock } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import Header from "./Header";
import RoundedButton from "./RoundedButton";
import Footer from "./Footer";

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

export default function ProjectDetailClient({
  project,
}: {
  project: ProjectItem;
}) {
  const router = useRouter();
  const [showCurtain, setShowCurtain] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);
  const bottomSectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: bottomSectionRef,
    offset: ["start end", "end start"],
  });
  const circleHeight = useTransform(scrollYProgress, [0, 0.9], [50, 0]);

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

        {/* Full-Width Cover or Full Behance Case Study Showcase */}
        <section className="px-6 pb-20 sm:px-12 md:px-24 lg:px-36">
          {cs?.fullCaseStudyImage ? (
            <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
              {/* Impact Metrics Bar */}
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

              {/* Complete High-Res Behance Case Study */}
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
                  className="object-contain"
                />
              </div>
            </div>
          )}
        </section>

        {/* Fallback Structured Case Study Deep Dive (when no fullCaseStudyImage) */}
        {cs && !cs.fullCaseStudyImage && (
          <section className="px-6 pb-24 sm:px-12 md:px-24 lg:px-36">
            <div className="mx-auto flex max-w-[1300px] flex-col gap-20">
              {/* Impact Metrics Bar */}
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

              {/* Live Interface Screenshots Gallery */}
              {cs.galleryImages && cs.galleryImages.length > 0 && (
                <div className="flex flex-col gap-10">
                  {cs.galleryImages.map((img) => (
                    <div
                      key={img.src}
                      className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#f7f7f7] p-4 sm:p-8"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg">
                        <Image
                          src={img.src}
                          alt={img.caption}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <p className="mt-4 text-center text-xs tracking-wider text-neutral-500 uppercase">
                        {img.caption}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem & Core Insight */}
              <div className="grid gap-10 border-t border-neutral-300 pt-14 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="text-xs tracking-widest text-[#C94A38] uppercase">
                    01 / The Problem
                  </p>
                  <h2 className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl">
                    Ambiguity at 11:57 PM
                  </h2>
                  <p className="mt-4 text-base leading-relaxed font-light text-neutral-600">
                    {cs.problem}
                  </p>
                </div>

                <div>
                  <p className="text-xs tracking-widest text-[#455CE9] uppercase">
                    02 / Core Reframe
                  </p>
                  <h2 className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl">
                    A Trust UI, Not Just a Submission UI
                  </h2>
                  <p className="mt-4 text-base leading-relaxed font-normal text-[#1c1d20]">
                    &ldquo;{cs.insight}&rdquo;
                  </p>
                </div>
              </div>

              {/* Key UX Solutions */}
              <div className="border-t border-neutral-300 pt-14">
                <p className="text-xs tracking-widest text-neutral-500 uppercase">
                  03 / Key UX Solutions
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

              {/* Research & Discovery */}
              {cs.researchStats && (
                <div className="border-t border-neutral-300 pt-14">
                  <p className="text-xs tracking-widest text-[#C94A38] uppercase">
                    04 / Research &amp; Discovery
                  </p>
                  <h2 className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl">
                    &ldquo;I wasn&apos;t the only one.&rdquo;
                  </h2>
                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {cs.researchStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-neutral-200 bg-[#fafafa] p-5"
                      >
                        <p className="text-3xl font-normal tracking-tight text-[#C94A38]">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-neutral-500 uppercase">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {cs.studentQuotes && (
                    <div className="mt-6 grid gap-4 md:grid-cols-3">
                      {cs.studentQuotes.map((q) => (
                        <div
                          key={q.author}
                          className="flex flex-col justify-between gap-4 rounded-2xl bg-[#1c1d20] p-6 text-white"
                        >
                          <p className="text-sm leading-relaxed font-light text-neutral-200">
                            &ldquo;{q.quote}&rdquo;
                          </p>
                          <p className="text-xs text-neutral-400">
                            — {q.author}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* User Persona */}
              {cs.persona && (
                <div className="border-t border-neutral-300 pt-14">
                  <p className="text-xs tracking-widest text-neutral-500 uppercase">
                    05 / User Persona
                  </p>
                  <div className="mt-6 flex flex-col justify-between gap-8 rounded-3xl border border-neutral-200 bg-[#FAF9F6] p-8 lg:flex-row lg:items-center">
                    <div className="max-w-[560px]">
                      <h3 className="text-2xl font-medium tracking-tight">
                        {cs.persona.name}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-500">
                        {cs.persona.details}
                      </p>
                      <p className="mt-4 text-lg font-normal text-[#1c1d20]">
                        &ldquo;{cs.persona.quote}&rdquo;
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 sm:gap-6">
                      {cs.persona.scores.map((s) => (
                        <div
                          key={s.label}
                          className="rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-center"
                        >
                          <p className="text-xl font-medium text-[#1c1d20]">
                            {s.value}
                          </p>
                          <p className="mt-1 text-[11px] tracking-wider text-neutral-500 uppercase">
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Three Key Fixes: Before vs After */}
              {cs.threeFixes && (
                <div className="border-t border-neutral-300 pt-14">
                  <p className="text-xs tracking-widest text-[#C94A38] uppercase">
                    06 / Before vs. After
                  </p>
                  <h2 className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl">
                    The three moments that had to change.
                  </h2>
                  <div className="mt-8 flex flex-col gap-5">
                    {cs.threeFixes.map((fix) => (
                      <div
                        key={fix.number}
                        className="grid gap-6 rounded-2xl border border-neutral-200 bg-white p-6 lg:grid-cols-[260px_1fr_1fr]"
                      >
                        <div>
                          <span className="font-mono text-xs text-[#C94A38]">
                            {fix.number}
                          </span>
                          <h4 className="mt-1 text-lg font-medium tracking-tight">
                            {fix.title}
                          </h4>
                        </div>
                        <div className="rounded-xl bg-neutral-100 p-4">
                          <p className="text-[11px] tracking-widest text-neutral-500 uppercase">
                            Before
                          </p>
                          <p className="mt-1.5 text-sm font-light text-neutral-700">
                            {fix.before}
                          </p>
                        </div>
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                          <p className="text-[11px] tracking-widest text-emerald-700 uppercase">
                            After
                          </p>
                          <p className="mt-1.5 text-sm font-normal text-emerald-950">
                            {fix.after}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reflection */}
              {cs.reflection && (
                <div className="rounded-3xl bg-[#141516] p-8 text-white sm:p-12">
                  <p className="text-xs tracking-widest text-[#C94A38] uppercase">
                    07 / Reflection
                  </p>
                  <p className="mt-4 max-w-[820px] text-xl leading-relaxed font-light text-neutral-200 sm:text-2xl">
                    {cs.reflection}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Closing Visual Banner + Animated Curved Footer Dome */}
        <section
          ref={bottomSectionRef}
          className="overflow-hidden px-6 pt-8 pb-20 sm:px-12 sm:pb-28 md:px-24 lg:px-36"
        >
          {cs?.footerBannerImage && (
            <div className="mx-auto mb-16 max-w-[1300px] overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-sm">
              <Image
                src={cs.footerBannerImage}
                alt={`${project.title} closing visual`}
                width={1366}
                height={714}
                className="h-auto w-full object-cover"
              />
            </div>
          )}

          <motion.div
            style={{ height: circleHeight }}
            className="relative w-full"
          >
            <div className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] bg-white shadow-[0px_60px_50px_rgba(0,0,0,0.748)]" />
          </motion.div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
