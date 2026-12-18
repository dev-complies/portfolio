"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import Magnetic from "./Magnetic";

export default function Testimonials() {
  const endorsement = portfolioData.testimonials[0];

  return (
    <div className="relative z-10 bg-white text-[#1c1d20]">
      {/* Section 1: Experience Timeline at Undergrads Media */}
      <section className="px-6 pt-16 pb-24 sm:px-12 md:px-24 lg:px-36">
        <div className="mx-auto max-w-[1300px] border-t border-b border-neutral-300 py-12 sm:py-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 text-xs tracking-widest text-neutral-500 uppercase">
                <Briefcase className="h-4 w-4 stroke-[1.75] text-[#1E1829]" />
                <span>Experience Timeline</span>
              </div>
              <p className="text-xl font-normal tracking-tight text-[#1c1d20] sm:text-2xl">
                {portfolioData.personal.currentCompany}
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="relative flex flex-col gap-10 pl-8 before:absolute before:top-2.5 before:bottom-2.5 before:left-[7px] before:w-[1px] before:bg-neutral-300 lg:w-[740px]">
              {portfolioData.experienceTimeline.map((milestone, idx) => (
                <motion.div
                  key={milestone.period}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.12,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  className="relative flex flex-col gap-2"
                >
                  {/* Timeline Dot */}
                  <span
                    className={`absolute top-2 -left-8 flex h-4 w-4 items-center justify-center rounded-full border ${
                      milestone.isCurrent
                        ? "border-[#1E1829] bg-[#1E1829]/15"
                        : "border-neutral-400 bg-white"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        milestone.isCurrent ? "bg-[#1E1829]" : "bg-neutral-400"
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-normal ${
                        milestone.isCurrent
                          ? "bg-[#1c1d20] text-white"
                          : "border border-neutral-300 text-neutral-600"
                      }`}
                    >
                      {milestone.period}
                    </span>
                    <h3 className="text-xl font-normal tracking-tight sm:text-2xl">
                      {milestone.role}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed font-light text-neutral-600">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Row */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-neutral-200 pt-10 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3 text-xs tracking-widest text-neutral-500 uppercase">
              <GraduationCap className="h-4 w-4 stroke-[1.75] text-[#1E1829]" />
              <span>Education</span>
            </div>

            <div className="flex flex-col gap-1.5 lg:w-[740px]">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-normal tracking-tight text-[#1c1d20] sm:text-xl">
                  {portfolioData.education.degree}
                </h3>
                <span className="rounded-full border border-neutral-300 px-3 py-0.5 text-xs text-neutral-600">
                  {portfolioData.education.period}
                </span>
              </div>
              <p className="text-sm font-light text-neutral-600 sm:text-base">
                {portfolioData.education.institution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Distinct Centered Endorsement Band */}
      {endorsement && (
        <section
          id="testimonials"
          className="bg-[#f6f6f6] px-6 py-24 sm:px-12 sm:py-32 md:px-24 lg:px-36"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
            className="mx-auto flex max-w-[900px] flex-col items-center text-center"
          >
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-neutral-300/80 bg-white px-4 py-1.5 text-xs tracking-widest text-neutral-500 uppercase">
              <span className="h-2 w-2 rounded-full bg-[#1E1829]" />
              <span>Endorsement</span>
            </div>

            <blockquote className="text-2xl leading-[1.45] font-normal tracking-tight text-[#1c1d20] sm:text-3xl lg:text-[2.1rem]">
              &ldquo;{endorsement.quote}&rdquo;
            </blockquote>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              {endorsement.avatar && (
                <Magnetic strength={0.25}>
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-neutral-300 bg-white shadow-sm">
                    <Image
                      src={endorsement.avatar}
                      alt={endorsement.author}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </Magnetic>
              )}
              <div className="text-center sm:text-left">
                <p className="text-base font-medium tracking-tight text-[#1c1d20]">
                  {endorsement.author}
                </p>
                <p className="text-sm font-light text-neutral-600">
                  {endorsement.role} · {endorsement.company}
                  {endorsement.source ? ` · ${endorsement.source}` : ""}
                  {endorsement.date ? ` (${endorsement.date})` : ""}
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      )}
    </div>
  );
}
