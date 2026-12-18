"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LayoutGrid, List } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import Header from "./Header";
import Footer from "./Footer";
import Magnetic from "./Magnetic";

const scaleAnimation = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  enter: {
    scale: 1,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
  },
  closed: {
    scale: 0,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
  },
};

function WorkCurtain({ onDone }: { onDone: () => void }) {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () =>
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    const raf = requestAnimationFrame(update);
    const timer = setTimeout(onDone, 700);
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
            className="relative z-10 flex items-center text-4xl font-normal tracking-tight text-white sm:text-5xl"
          >
            <span className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-white" />
            Work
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

const filters = ["All", "Full Stack", "UI/UX"] as const;
type FilterType = (typeof filters)[number];

export default function WorkArchiveClient() {
  const router = useRouter();
  const [showCurtain, setShowCurtain] = useState(true);
  const [filter, setFilter] = useState<FilterType>("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");
  const [modal, setModal] = useState({ active: false, index: 0 });

  const lenisRef = useRef<Lenis | null>(null);
  const domeRef = useRef<HTMLDivElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);

  const xMoveContainer = useRef<gsap.QuickToFunc | null>(null);
  const yMoveContainer = useRef<gsap.QuickToFunc | null>(null);
  const xMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const xMoveCursorLabel = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursorLabel = useRef<gsap.QuickToFunc | null>(null);

  const { scrollYProgress } = useScroll({
    target: domeRef,
    offset: ["start end", "end end"],
  });
  const circleHeight = useTransform(scrollYProgress, [0, 0.9], [50, 0]);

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

  useEffect(() => {
    if (
      !modalContainerRef.current ||
      !cursorRef.current ||
      !cursorLabelRef.current
    ) {
      return;
    }

    xMoveContainer.current = gsap.quickTo(modalContainerRef.current, "left", {
      duration: 0.8,
      ease: "power3",
    });
    yMoveContainer.current = gsap.quickTo(modalContainerRef.current, "top", {
      duration: 0.8,
      ease: "power3",
    });
    xMoveCursor.current = gsap.quickTo(cursorRef.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    yMoveCursor.current = gsap.quickTo(cursorRef.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    xMoveCursorLabel.current = gsap.quickTo(cursorLabelRef.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    yMoveCursorLabel.current = gsap.quickTo(cursorLabelRef.current, "top", {
      duration: 0.45,
      ease: "power3",
    });

    const resetModal = () => setModal((prev) => ({ ...prev, active: false }));
    window.addEventListener("pageshow", resetModal);
    window.addEventListener("popstate", resetModal);
    return () => {
      window.removeEventListener("pageshow", resetModal);
      window.removeEventListener("popstate", resetModal);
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

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (filter === "All") return true;
    return p.category.toLowerCase().includes(filter.toLowerCase());
  });

  const moveItems = (x: number, y: number) => {
    xMoveContainer.current?.(x);
    yMoveContainer.current?.(y);
    xMoveCursor.current?.(x);
    yMoveCursor.current?.(y);
    xMoveCursorLabel.current?.(x);
    yMoveCursorLabel.current?.(y);
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#141516]">
      <AnimatePresence mode="wait">
        {showCurtain && <WorkCurtain onDone={() => setShowCurtain(false)} />}
      </AnimatePresence>

      <div className="relative z-10 bg-white text-[#1c1d20]">
        <Header onNavigate={handleNavigate} theme="dark" />

        {/* Hero Title */}
        <section className="px-6 pt-36 pb-14 sm:px-12 sm:pt-44 md:px-24 lg:px-36">
          <div className="mx-auto max-w-[1300px]">
            <h1 className="max-w-[900px] text-4xl leading-[1.08] font-normal tracking-tight sm:text-6xl lg:text-[5rem]">
              Creating next level digital products
            </h1>

            {/* Filter Pills + List/Grid Toggle */}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap gap-3">
                {filters.map((item) => (
                  <Magnetic key={item} strength={0.25}>
                    <button
                      type="button"
                      onClick={() => {
                        setFilter(item);
                        setModal({ active: false, index: 0 });
                      }}
                      className={`cursor-pointer rounded-full px-7 py-3.5 text-sm font-normal transition-colors duration-300 ${
                        filter === item
                          ? "bg-[#1c1d20] text-white"
                          : "border border-neutral-300 text-[#1c1d20] hover:border-[#1c1d20]"
                      }`}
                    >
                      {item}
                    </button>
                  </Magnetic>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <Magnetic strength={0.25}>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      viewMode === "list"
                        ? "border-[#1c1d20] bg-[#1c1d20] text-white"
                        : "border-neutral-300 text-[#1c1d20] hover:border-[#1c1d20]"
                    }`}
                  >
                    <List className="h-5 w-5 stroke-[1.5]" />
                  </button>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("grid");
                      setModal({ active: false, index: 0 });
                    }}
                    aria-label="Grid view"
                    className={`flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      viewMode === "grid"
                        ? "border-[#1c1d20] bg-[#1c1d20] text-white"
                        : "border-neutral-300 text-[#1c1d20] hover:border-[#1c1d20]"
                    }`}
                  >
                    <LayoutGrid className="h-5 w-5 stroke-[1.5]" />
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        {/* Projects List or 2-Column Grid */}
        <section
          onMouseMove={(e) => moveItems(e.clientX, e.clientY)}
          onMouseLeave={() => setModal((prev) => ({ ...prev, active: false }))}
          className="px-6 pb-20 sm:px-12 md:px-24 lg:px-36"
        >
          <div className="mx-auto max-w-[1300px]">
            {viewMode === "list" ? (
              <div className="flex w-full flex-col border-b border-neutral-300">
                {filteredProjects.map((project: ProjectItem, index: number) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onClick={() => setModal({ active: false, index })}
                    onMouseEnter={(e) => {
                      moveItems(e.clientX, e.clientY);
                      setModal({ active: true, index });
                    }}
                    onMouseLeave={(e) => {
                      moveItems(e.clientX, e.clientY);
                      setModal({ active: false, index });
                    }}
                    className="group flex w-full cursor-pointer flex-col justify-between gap-2 border-t border-neutral-300 py-10 transition-opacity duration-200 hover:opacity-65 sm:flex-row sm:items-center sm:px-8 sm:py-14"
                  >
                    <div className="transition-transform duration-400 ease-out group-hover:-translate-x-2.5">
                      <h2 className="text-3xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
                        {project.title}
                      </h2>
                      {project.caseStudy && (
                        <p className="mt-2 max-w-[540px] text-sm font-light text-neutral-500">
                          {project.caseStudy.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm font-light text-neutral-600 transition-transform duration-400 ease-out group-hover:translate-x-2.5 sm:text-base">
                      <span>{project.category}</span>
                      <span className="text-neutral-400">({project.year})</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid gap-12 sm:grid-cols-2 lg:gap-16">
                {filteredProjects.map((project: ProjectItem, index: number) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onClick={() => setModal({ active: false, index })}
                    onMouseEnter={(e) => {
                      moveItems(e.clientX, e.clientY);
                      setModal({ active: true, index });
                    }}
                    onMouseLeave={(e) => {
                      moveItems(e.clientX, e.clientY);
                      setModal({ active: false, index });
                    }}
                    className="group flex flex-col gap-5"
                  >
                    <div
                      style={{ backgroundColor: project.color }}
                      className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-8 transition-transform duration-500 ease-out group-hover:scale-[0.98] sm:p-12"
                    >
                      <div className="relative h-full w-full overflow-hidden shadow-xl transition-transform duration-500 ease-out group-hover:scale-105">
                        <Image
                          src={project.src}
                          alt={project.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <div className="border-b border-neutral-300 pb-4">
                      <h2 className="text-2xl font-normal tracking-tight sm:text-3xl">
                        {project.title}
                      </h2>
                      <div className="mt-2 flex items-center justify-between text-sm font-light text-neutral-600">
                        <span>{project.category}</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Curved Footer Dome */}
        <motion.div
          ref={domeRef}
          style={{ height: circleHeight }}
          className="relative w-full overflow-visible"
        >
          <div className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] bg-white shadow-[0px_60px_50px_rgba(0,0,0,0.748)]" />
        </motion.div>
      </div>

      {/* Floating Cursor-Following Preview Modal (List View Desktop) */}
      <motion.div
        ref={modalContainerRef}
        variants={scaleAnimation}
        initial="initial"
        animate={modal.active && viewMode === "list" ? "enter" : "closed"}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[280px] w-[340px] overflow-hidden bg-white shadow-2xl md:block"
      >
        <div
          style={{ top: `${modal.index * -100}%` }}
          className="relative h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        >
          {filteredProjects.map((project, index) => (
            <div
              key={`work-modal-${project.slug}-${index}`}
              style={{ backgroundColor: project.color }}
              className="flex h-full w-full items-center justify-center p-6"
            >
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Magnetic Blue "View" Cursor Circle */}
      <motion.div
        ref={cursorRef}
        variants={scaleAnimation}
        initial="initial"
        animate={modal.active ? "enter" : "closed"}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-20 w-20 rounded-full bg-[#455CE9] md:flex"
      />
      <motion.div
        ref={cursorLabelRef}
        variants={scaleAnimation}
        initial="initial"
        animate={modal.active ? "enter" : "closed"}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-20 w-20 items-center justify-center text-sm font-normal text-white md:flex"
      >
        View
      </motion.div>

      <Footer />
    </main>
  );
}
