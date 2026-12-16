"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import {
  AFFILIATIONS,
  PROFILE,
  TELEMETRY_METRICS,
} from "@/data/portfolio";
import { RoverViewerPanel } from "./RoverViewerPanel";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle radial glow behind 3D stage */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full bg-[#d4a35e]/[0.05] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 lg:px-10 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Positioning & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded border border-[#d4a35e]/30 bg-[#d4a35e]/[0.07] px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a35e]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#d4a35e] uppercase">
                {PROFILE.eyebrow}
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-bold leading-[0.98] tracking-tight text-[#f3f5f7] sm:text-6xl xl:text-[4.25rem]">
              Andrea
              <br />
              Romero<span className="text-[#d4a35e]">.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#9ca6b2] sm:text-[17px]">
              {PROFILE.positioning}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#66707d]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#d4a35e]" />
                {PROFILE.location}
              </span>
              <span>·</span>
              <span>{PROFILE.citizenship}</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded bg-[#d4a35e] px-5 py-3 text-sm font-semibold text-[#0b0e12] transition-all hover:bg-[#e0b36f]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                download="Andrea_Romero_CV.pdf"
                className="inline-flex items-center gap-2 rounded border border-white/[0.14] bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#f3f5f7] transition-all hover:border-[#d4a35e]/55 hover:bg-[#d4a35e]/10 hover:text-[#d4a35e]"
              >
                Download CV
                <Download className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Lunar Rover CAD Viewport */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <RoverViewerPanel />
          </motion.div>
        </div>

        {/* Telemetry Metrics Bar (inspired by Reference Layout 7) */}
        <div className="mt-12 grid grid-cols-2 border border-white/[0.08] bg-[#11151b]/70 sm:grid-cols-4">
          {TELEMETRY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 ${
                idx < TELEMETRY_METRICS.length - 1
                  ? "border-b border-white/[0.08] sm:border-b-0 sm:border-r"
                  : ""
              } ${idx === 0 || idx === 2 ? "border-r border-white/[0.08] sm:border-r" : ""}`}
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#f3f5f7] sm:text-[26px]">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#9ca6b2]">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-[#66707d]">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Institutional & Lab Affiliations Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#66707d]">
            Programs & Research Labs
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {AFFILIATIONS.map((item) => (
              <div key={item.name} className="flex items-baseline gap-2">
                <span className="text-xs font-semibold tracking-tight text-[#cfd6de]">
                  {item.name}
                </span>
                <span className="font-mono text-[10px] text-[#66707d]">
                  / {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
