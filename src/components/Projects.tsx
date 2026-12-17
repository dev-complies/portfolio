"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import RoundedButton from "./RoundedButton";

interface ModalState {
  active: boolean;
  index: number;
}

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

export default function Projects({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  const [modal, setModal] = useState<ModalState>({ active: false, index: 0 });
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);

  const xMoveContainer = useRef<gsap.QuickToFunc | null>(null);
  const yMoveContainer = useRef<gsap.QuickToFunc | null>(null);
  const xMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursor = useRef<gsap.QuickToFunc | null>(null);
  const xMoveCursorLabel = useRef<gsap.QuickToFunc | null>(null);
  const yMoveCursorLabel = useRef<gsap.QuickToFunc | null>(null);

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
    window.addEventListener("blur", resetModal);

    return () => {
      window.removeEventListener("pageshow", resetModal);
      window.removeEventListener("popstate", resetModal);
      window.removeEventListener("blur", resetModal);
    };
  }, []);

  const moveItems = (x: number, y: number) => {
    xMoveContainer.current?.(x);
    yMoveContainer.current?.(y);
    xMoveCursor.current?.(x);
    yMoveCursor.current?.(y);
    xMoveCursorLabel.current?.(x);
    yMoveCursorLabel.current?.(y);
  };

  const manageModal = (active: boolean, index: number, x: number, y: number) => {
    moveItems(x, y);
    setModal({ active, index });
  };

  return (
    <section
      id="work"
      onMouseMove={(e) => moveItems(e.clientX, e.clientY)}
      onMouseLeave={() => setModal((prev) => ({ ...prev, active: false }))}
      className="relative z-10 bg-white px-6 pb-20 text-[#1c1d20] sm:px-12 md:px-24 lg:px-36"
    >
      <div className="mx-auto max-w-[1300px]">
        <p className="mb-6 text-xs tracking-widest text-neutral-400 uppercase">
          Recent Work
        </p>

        <div className="flex w-full flex-col border-b border-neutral-300">
          {portfolioData.projects.map((project: ProjectItem, index: number) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              onClick={() => setModal({ active: false, index })}
              onMouseEnter={(e) =>
                manageModal(true, index, e.clientX, e.clientY)
              }
              onMouseLeave={(e) =>
                manageModal(false, index, e.clientX, e.clientY)
              }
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

        <div className="mt-16 flex justify-center">
          <RoundedButton
            onClick={() => onNavigate("#contact")}
            backgroundColor="#455CE9"
            className="text-base font-normal text-[#1c1d20]"
          >
            More work
          </RoundedButton>
        </div>
      </div>

      {/* Floating Cursor-Following Preview Modal (Desktop) */}
      <motion.div
        ref={modalContainerRef}
        variants={scaleAnimation}
        initial="initial"
        animate={modal.active ? "enter" : "closed"}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[280px] w-[340px] overflow-hidden bg-white shadow-2xl md:block"
      >
        <div
          style={{ top: `${modal.index * -100}%` }}
          className="relative h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        >
          {portfolioData.projects.map((project, index) => (
            <div
              key={`modal-${project.slug}-${index}`}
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
    </section>
  );
}
