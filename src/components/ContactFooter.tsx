"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  FileText,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

function LinkedInMark() {
  return (
    <svg
      className="h-4 w-4 text-[#d4a35e]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg
      className="h-4 w-4 text-[#d4a35e]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="bg-[#090c10] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start justify-between gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-12">
          {/* Left Contact CTA */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4a35e]">
              04 // Contact & Documentation
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#f3f5f7] sm:text-4xl">
              Open to Aerospace Structures & Mechanical Design Opportunities
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9ca6b2]">
              Based in {PROFILE.location}. Reach out directly regarding
              spacecraft structures, composite mechanisms, propulsion hardware
              V&V, or CAD/FEA engineering collaborations.
            </p>

            {/* Email Copy Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded border border-white/[0.1] bg-[#11151b] px-4 py-2.5 font-mono text-xs text-[#f3f5f7]">
                <Mail className="h-3.5 w-3.5 text-[#d4a35e]" />
                <span>{PROFILE.email}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 rounded px-4 py-2.5 font-mono text-xs font-semibold transition-all ${
                  copied
                    ? "border border-emerald-500/45 bg-emerald-500/15 text-emerald-300"
                    : "border border-[#d4a35e]/55 bg-[#d4a35e]/15 text-[#d4a35e] hover:bg-[#d4a35e] hover:text-[#0b0e12]"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Links Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-4 transition-all hover:border-[#d4a35e]/45 hover:bg-[#141921]"
            >
              <div className="flex items-center gap-3">
                <LinkedInMark />
                <div>
                  <div className="text-xs font-semibold text-[#f3f5f7]">
                    LinkedIn
                  </div>
                  <div className="font-mono text-[10px] text-[#66707d]">
                    /in/andrea-romero
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#66707d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4a35e]" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-4 transition-all hover:border-[#d4a35e]/45 hover:bg-[#141921]"
            >
              <div className="flex items-center gap-3">
                <GitHubMark />
                <div>
                  <div className="text-xs font-semibold text-[#f3f5f7]">
                    GitHub
                  </div>
                  <div className="font-mono text-[10px] text-[#66707d]">
                    Code & Sim Repos
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#66707d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4a35e]" />
            </a>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-4 transition-all hover:border-[#d4a35e]/45 hover:bg-[#141921]"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-[#d4a35e]" />
                <div>
                  <div className="text-xs font-semibold text-[#f3f5f7]">
                    Curriculum Vitae
                  </div>
                  <div className="font-mono text-[10px] text-[#66707d]">
                    /resume.pdf
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#66707d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4a35e]" />
            </a>

            <a
              href={PROFILE.canvaPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#11151b]/70 p-4 transition-all hover:border-[#d4a35e]/45 hover:bg-[#141921]"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-[#9ca6b2]" />
                <div>
                  <div className="text-xs font-semibold text-[#f3f5f7]">
                    Visual Deck
                  </div>
                  <div className="font-mono text-[10px] text-[#66707d]">
                    Portfolio Archive
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#66707d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4a35e]" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Telemetry Line */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-[11px] text-[#66707d] sm:flex-row sm:items-center">
          <span>
            © 2026 {PROFILE.name} · Aerospace Structures & Mechanical Design
          </span>
          <span>
            {PROFILE.phone} · {PROFILE.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
