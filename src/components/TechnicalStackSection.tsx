"use client";

import { motion } from "framer-motion";
import { Compass, Activity, Terminal, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, typeof Compass> = {
  "cad-mechanical": Compass,
  "fea-cfd": Activity,
  "programming-gnc": Terminal,
  "manufacturing-testing": Wrench,
};

export function TechnicalStackSection() {
  return (
    <section id="stack" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a35e]">
              02 // Technical Stack
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#f3f5f7] sm:text-4xl">
              Engineering Software, Simulation & Fabrication
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9ca6b2]">
            Full-lifecycle toolkit from certified parametric CAD and ANSYS
            thermo-mechanical simulation to precision CNC machining and
            hot-fire V&V.
          </p>
        </div>

        {/* 4-Column Categorized Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Compass;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-6 transition-colors hover:border-white/[0.16]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#d4a35e] uppercase">
                      {category.code}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#f3f5f7]">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-white/[0.1] bg-white/[0.03] text-[#d4a35e]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#9ca6b2]">
                  {category.description}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {category.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex flex-col justify-center rounded border border-white/[0.07] bg-[#0b0e12]/80 px-3 py-2.5 transition-colors hover:border-[#d4a35e]/35"
                    >
                      <span className="text-xs font-medium text-[#f3f5f7]">
                        {tool.name}
                      </span>
                      {tool.detail && (
                        <span className="mt-0.5 font-mono text-[10px] text-[#66707d]">
                          {tool.detail}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
