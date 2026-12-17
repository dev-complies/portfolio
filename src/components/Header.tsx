"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import Magnetic from "./Magnetic";
import RoundedButton from "./RoundedButton";
import NavDrawer from "./NavDrawer";

interface HeaderProps {
  onNavigate: (href: string) => void;
  theme?: "light" | "dark";
}

export default function Header({ onNavigate, theme = "light" }: HeaderProps) {
  const isDarkText = theme === "dark";
  const [isActive, setIsActive] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const btn = buttonRef.current;
    if (!btn) return;

    const ctx = gsap.context(() => {
      gsap.to(btn, {
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: 200,
          onLeave: () => {
            gsap.to(btn, {
              scale: 1,
              duration: 0.25,
              ease: "power1.out",
            });
          },
          onEnterBack: () => {
            gsap.to(btn, {
              scale: 0,
              duration: 0.25,
              ease: "power1.out",
            });
            setIsActive(false);
          },
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const { copyrightName, firstName, lastName } = portfolioData.personal;

  return (
    <>
      <header
        className={`absolute top-0 left-0 z-20 flex w-full items-center justify-between px-6 py-7 sm:px-10 ${
          isDarkText ? "text-[#1c1d20]" : "text-white"
        }`}
      >
        {/* Left: © Code by Alex -> Alex Mercer hover slide */}
        <Magnetic>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("#top");
            }}
            className="group flex cursor-pointer items-center gap-1.5 text-base font-normal tracking-tight"
          >
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rotate-[360deg]">
              ©
            </span>
            <div className="relative flex overflow-hidden whitespace-nowrap">
              <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-x-full">
                Code by&nbsp;
              </span>
              <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-x-[64px]">
                {copyrightName}
              </span>
              <span className="ml-1.5 inline-block translate-x-4 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-x-[64px] group-hover:opacity-100">
                {lastName}
              </span>
              <span className="sr-only">
                {firstName} {lastName}
              </span>
            </div>
          </a>
        </Magnetic>

        {/* Right: Desktop Nav + Mobile Menu Trigger */}
        <nav className="hidden items-center gap-8 sm:flex">
          {portfolioData.navItems.map((item) => (
            <Magnetic key={item.href}>
              <button
                type="button"
                onClick={() => onNavigate(item.href)}
                className={`group relative cursor-pointer py-2 text-base font-normal ${
                  isDarkText ? "text-[#1c1d20]" : "text-white"
                }`}
              >
                {item.title}
                <span
                  className={`absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full transition-transform duration-200 group-hover:scale-100 ${
                    isDarkText ? "bg-[#1c1d20]" : "bg-white"
                  }`}
                />
              </button>
            </Magnetic>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsActive(true)}
          className="flex items-center gap-2 text-base font-normal sm:hidden"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDarkText ? "bg-[#1c1d20]" : "bg-white"
            }`}
          />
          Menu
        </button>
      </header>

      {/* Fixed Floating Hamburger Button (scales in on scroll) */}
      <div
        ref={buttonRef}
        className="fixed top-6 right-6 z-50 scale-0 sm:top-7 sm:right-8"
      >
        <RoundedButton
          onClick={() => setIsActive((prev) => !prev)}
          backgroundColor="#455CE9"
          className="!h-16 !w-16 !border-neutral-700/40 !bg-[#1c1d20] !p-0 text-white shadow-xl sm:!h-20 sm:!w-20"
          aria-label={isActive ? "Close menu" : "Open menu"}
        >
          <div className="relative flex h-6 w-6 flex-col items-center justify-center">
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                isActive ? "translate-y-[1px] rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                isActive ? "-translate-y-[0.5px] -rotate-45" : "translate-y-1"
              }`}
            />
          </div>
        </RoundedButton>
      </div>

      {/* Slide-out Navigation Drawer */}
      <AnimatePresence mode="wait">
        {isActive && (
          <>
            <div
              onClick={() => setIsActive(false)}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
            />
            <NavDrawer
              onClose={() => setIsActive(false)}
              onNavigate={onNavigate}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}
