"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";

interface RoundedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  backgroundColor?: string;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

export default function RoundedButton({
  children,
  backgroundColor = "#455CE9",
  className = "",
  href,
  target,
  rel,
  download,
  onClick,
  ...attributes
}: RoundedButtonProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(
      circle,
      { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" },
      "enter"
    ).to(
      circle,
      { top: "-150%", width: "125%", duration: 0.25 },
      "exit"
    );

    timelineRef.current = tl;

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      tl.kill();
    };
  }, []);

  const manageMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timelineRef.current?.tweenFromTo("enter", "exit");
  };

  const manageMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      timelineRef.current?.play();
    }, 300);
  };

  const innerContent = (
    <>
      <span className="relative z-10 transition-colors duration-400">
        {children}
      </span>
      <div
        ref={circleRef}
        style={{ backgroundColor }}
        className="pointer-events-none absolute top-full left-1/2 h-[150%] w-full -translate-x-1/2 rounded-full"
      />
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <Magnetic>
        <a
          href={href}
          target={download ? undefined : (target ?? (isExternal ? "_blank" : undefined))}
          rel={download ? undefined : (rel ?? (isExternal ? "noreferrer" : undefined))}
          download={download}
          onMouseEnter={manageMouseEnter}
          onMouseLeave={manageMouseLeave}
          className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-neutral-400/50 px-12 py-4 transition-colors duration-300 hover:text-white ${className}`}
        >
          {innerContent}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic>
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={manageMouseEnter}
        onMouseLeave={manageMouseLeave}
        className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-neutral-400/50 px-12 py-4 transition-colors duration-300 hover:text-white ${className}`}
        {...attributes}
      >
        {innerContent}
      </button>
    </Magnetic>
  );
}
