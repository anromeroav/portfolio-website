"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Target,
  Cpu,
  Wrench,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-white/[0.12] bg-[#0e1218] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0e1218]/95 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d4a35e]">
                  <span>CASE STUDY {project.index}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-[#9ca6b2]">{project.organization}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-[#66707d]">{project.timeline}</span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-1.5 text-xl font-bold tracking-tight text-[#f3f5f7] sm:text-2xl"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-[#9ca6b2]">
                  {project.role} — {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded border border-white/[0.1] bg-white/[0.03] p-2 text-[#9ca6b2] transition-colors hover:border-[#d4a35e]/50 hover:text-[#f3f5f7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-8 p-6 sm:p-8">
              {/* Objective */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#d4a35e]">
                  <Target className="h-3.5 w-3.5" />
                  <span>Objective</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cfd6de] sm:text-[15px]">
                  {project.objective}
                </p>
              </div>

              {/* Render / Plot Placeholders Ready for User Assets */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.visualSlots.map((slot) => (
                  <div
                    key={slot.label}
                    className="group relative overflow-hidden rounded-md border border-dashed border-white/[0.16] bg-[#11151b] p-4"
                  >
                    <div
                      className={`relative flex w-full flex-col items-center justify-center rounded border border-white/[0.06] bg-blueprint-grid p-4 text-center ${
                        slot.aspect === "16/10"
                          ? "aspect-[16/10]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <ImageIcon className="h-6 w-6 text-[#66707d] transition-colors group-hover:text-[#d4a35e]" />
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9ca6b2]">
                        {slot.label}
                      </span>
                      <span className="mt-1 max-w-[240px] text-[11px] leading-snug text-[#66707d]">
                        Ready for CAD render or FEA/CFD plot
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#9ca6b2]">
                      {slot.caption}
                    </p>
                  </div>
                ))}
              </div>

              {/* Structural & Mechanical Design */}
              <div className="border-t border-white/[0.08] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#d4a35e]">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>Structural & Mechanical Design</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.structuralDesign.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#cfd6de]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a35e]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Simulation & Tools + Key Results */}
              <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 md:grid-cols-2">
                <div className="rounded-md border border-white/[0.08] bg-[#11151b]/70 p-5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#d4a35e]">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Simulation & Tools</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9ca6b2]">
                    {project.simulationAndTools.methodology}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.simulationAndTools.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#f3f5f7]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-md border border-white/[0.08] bg-[#11151b]/70 p-5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#d4a35e]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Key Results</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {project.keyResults.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cfd6de]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d4a35e]" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
