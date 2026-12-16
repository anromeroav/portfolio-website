"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CORE_PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  return (
    <section id="projects" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a35e]">
              01 // Selected Engineering Projects
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#f3f5f7] sm:text-4xl">
              Structures, Mechanisms & Propulsion Hardware
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9ca6b2]">
            Ordered sequentially from my curriculum vitae—spanning lunar
            in-situ manufacturing, FIA 2026 packaging, air-bearing GNC
            simulators, and liquid rocket hot-fire validation.
          </p>
        </div>

        {/* 2x2 Hairline-Bordered Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CORE_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study for ${project.title}`}
              className="group relative flex cursor-pointer flex-col justify-between rounded-lg border border-white/[0.08] bg-[#11151b]/75 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a35e]/45 hover:bg-[#141921] focus:outline-none focus:ring-1 focus:ring-[#d4a35e]"
            >
              <div>
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-[11px]">
                    <span className="text-[#d4a35e]">/{project.index}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-[#9ca6b2]">{project.organization}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#66707d]">
                    {project.timeline}
                  </span>
                </div>

                {/* Title & Role */}
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#f3f5f7] transition-colors group-hover:text-[#d4a35e]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9ca6b2]">
                  {project.role}
                </p>

                {/* Impact Summary */}
                <p className="mt-4 text-sm leading-relaxed text-[#9ca6b2]">
                  {project.impactSummary}
                </p>
              </div>

              {/* Bottom Tags & Inspect Link */}
              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[#cfd6de]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#66707d]">
                    {project.highlightMetric}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#d4a35e] transition-transform group-hover:translate-x-0.5">
                    Inspect Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
