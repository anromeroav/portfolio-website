"use client";

import { motion } from "framer-motion";
import { GraduationCap, FlaskConical, Briefcase, Globe, Award } from "lucide-react";
import { PROFILE, TIMELINE_ENTRIES, type TimelineEntry } from "@/data/portfolio";

const KIND_META: Record<
  TimelineEntry["kind"],
  { label: string; icon: typeof GraduationCap }
> = {
  education: { label: "Education", icon: GraduationCap },
  research: { label: "Research", icon: FlaskConical },
  experience: { label: "Engineering Experience", icon: Briefcase },
};

export function ExperienceSection() {
  const educationEntries = TIMELINE_ENTRIES.filter(
    (e) => e.kind === "education"
  );
  const workAndResearchEntries = TIMELINE_ENTRIES.filter(
    (e) => e.kind !== "education"
  );

  return (
    <section id="experience" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a35e]">
              03 // Education & Experience
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#f3f5f7] sm:text-4xl">
              Academic Foundation & Hardware Leadership
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9ca6b2]">
            Graduate structural training at ISAE-SUPAERO following an
            aerospace degree and multi-year lab & propulsion engineering at
            Georgia Tech.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Education + Languages & Activities */}
          <div className="space-y-6 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#9ca6b2]">
              Education
            </h3>

            <div className="space-y-4">
              {educationEntries.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-lg border border-white/[0.08] bg-[#11151b]/75 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[#d4a35e]">
                      {entry.period}
                    </span>
                    <span className="font-mono text-[10px] text-[#66707d]">
                      {entry.location}
                    </span>
                  </div>

                  <h4 className="mt-2 text-base font-semibold text-[#f3f5f7]">
                    {entry.organization}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#cfd6de]">
                    {entry.roleOrDegree}
                  </p>
                  {entry.status && (
                    <span className="mt-2 inline-block rounded border border-[#d4a35e]/35 bg-[#d4a35e]/10 px-2 py-0.5 font-mono text-[10px] text-[#d4a35e]">
                      {entry.status}
                    </span>
                  )}

                  <ul className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3">
                    {entry.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs leading-relaxed text-[#9ca6b2]"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Spoken Languages & Activities */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-white/[0.08] bg-[#11151b]/60 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d4a35e]">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Spoken Languages</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded border border-white/[0.08] bg-[#0b0e12]/80 px-2.5 py-1 font-mono text-[11px] text-[#cfd6de]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-white/[0.08] bg-[#11151b]/60 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d4a35e]">
                  <Award className="h-3.5 w-3.5" />
                  <span>Activities & Endurance</span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {PROFILE.activities.map((act) => (
                    <li
                      key={act}
                      className="flex items-center gap-2 text-xs text-[#cfd6de]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#d4a35e]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering & Research Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#9ca6b2]">
              Engineering & Research Roles
            </h3>

            <div className="relative mt-4 space-y-5 border-l border-white/[0.1] pl-6">
              {workAndResearchEntries.map((entry, idx) => {
                const meta = KIND_META[entry.kind];
                const Icon = meta.icon;
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="relative rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-5 transition-colors hover:border-white/[0.16]"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className="absolute -left-[31px] top-6 flex h-3 w-3 items-center justify-center rounded-full border border-[#d4a35e] bg-[#0b0e12]"
                      aria-hidden="true"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#d4a35e]" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a35e]">
                        <Icon className="h-3 w-3" />
                        {meta.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#66707d]">
                        {entry.period} · {entry.location}
                      </span>
                    </div>

                    <h4 className="mt-2 text-base font-semibold text-[#f3f5f7]">
                      {entry.roleOrDegree}
                    </h4>
                    <p className="text-xs font-medium text-[#9ca6b2]">
                      {entry.organization}
                    </p>

                    <ul className="mt-3 space-y-2 border-t border-white/[0.07] pt-3">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cfd6de]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d4a35e]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
