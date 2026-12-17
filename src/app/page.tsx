"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Landing from "@/components/Landing";
import Description from "@/components/Description";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import SlidingImages from "@/components/SlidingImages";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === "#top" || href === "#") {
      lenisRef.current?.scrollTo(0, { duration: 1.4 });
      return;
    }
    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      lenisRef.current?.scrollTo(target, { duration: 1.4 });
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#141516]">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onFinish={() => setIsLoading(false)} />}
      </AnimatePresence>

      <Header onNavigate={handleNavigate} />
      <Landing />
      <Description onNavigate={handleNavigate} />
      <Projects onNavigate={handleNavigate} />
      <Testimonials />
      <SlidingImages />
      <Footer />
    </main>
  );
}
