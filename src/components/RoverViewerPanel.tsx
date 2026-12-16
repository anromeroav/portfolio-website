"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Box,
  Layers,
  Flame,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  X,
} from "lucide-react";
import { SINTERING_SPECS, type RoverViewMode } from "@/data/portfolio";

const RoverViewer3D = dynamic(
  () => import("./RoverViewer3D").then((mod) => mod.RoverViewer3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-[#d4a35e]" />
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#9ca6b2]">
          Initializing 3D CAD Viewport...
        </span>
      </div>
    ),
  }
);

const VIEW_MODES: {
  id: RoverViewMode;
  label: string;
  shortDesc: string;
  icon: typeof Box;
}[] = [
  {
    id: "assembled",
    label: "Assembled View",
    shortDesc: "Flight Configuration CAD",
    icon: Box,
  },
  {
    id: "exploded",
    label: "Exploded View",
    shortDesc: "Sub-Assembly Decomposition",
    icon: Layers,
  },
  {
    id: "sintering",
    label: "915 MHz Sintering Focus",
    shortDesc: "Internal Payload Inspection",
    icon: Flame,
  },
];

export function RoverViewerPanel() {
  const [mode, setMode] = useState<RoverViewMode>("assembled");
  const [resetTrigger, setResetTrigger] = useState(0);
  const [zoomTrigger, setZoomTrigger] = useState<{
    dir: "in" | "out";
    seq: number;
  } | null>(null);
  const [specDismissed, setSpecDismissed] = useState(false);

  const handleModeChange = (nextMode: RoverViewMode) => {
    setMode(nextMode);
    if (nextMode === "sintering") {
      setSpecDismissed(false);
    }
  };

  const handleResetView = () => {
    setResetTrigger((n) => n + 1);
  };

  const handleZoom = (dir: "in" | "out") => {
    setZoomTrigger((prev) => ({ dir, seq: (prev?.seq ?? 0) + 1 }));
  };

  const activeModeMeta =
    VIEW_MODES.find((m) => m.id === mode) ?? VIEW_MODES[0];

  return (
    <div className="relative flex flex-col">
      {/* Main CAD Viewport Frame */}
      <div className="relative h-[430px] w-full overflow-hidden rounded-lg border border-white/[0.09] bg-[#0e1218]/90 shadow-2xl sm:h-[500px] lg:h-[530px]">
        {/* Subtle Technical Blueprint Grid & Orbital Reticle */}
        <div
          className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-[340px] w-[340px] rounded-full border border-white/[0.05] sm:h-[420px] sm:w-[420px]" />
          <div className="absolute h-[240px] w-[420px] rotate-[-18deg] rounded-[100%] border border-white/[0.04]" />
        </div>

        {/* Top Telemetry Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4a35e]" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#9ca6b2] uppercase sm:text-[11px]">
              NASA RASC-AL · FRIGG
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#66707d] uppercase sm:inline sm:text-[11px]">
              915 MHZ · IN-SITU SINTERING
            </span>
            <button
              type="button"
              onClick={handleResetView}
              title="Reset Camera View"
              aria-label="Reset 3D camera view"
              className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded border border-white/[0.1] bg-[#0b0e12]/80 text-[#9ca6b2] backdrop-blur-sm transition-colors hover:border-[#d4a35e]/50 hover:text-[#d4a35e]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Canvas */}
        <div className="relative z-[1] h-full w-full cursor-grab active:cursor-grabbing">
          <RoverViewer3D
            mode={mode}
            resetTrigger={resetTrigger}
            zoomDeltaTrigger={zoomTrigger}
          />
        </div>

        {/* 915 MHz Sintering Technical Spec Overlay */}
        {mode === "sintering" && !specDismissed && (
          <div className="absolute bottom-3 left-3 right-3 z-20 rounded-md border border-[#d4a35e]/40 bg-[#0b0e12]/90 p-3.5 backdrop-blur-md sm:left-4 sm:right-auto sm:bottom-4 sm:w-[330px]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4a35e]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a35e]">
                    Subsystem Focus
                  </span>
                </div>
                <h3 className="mt-1 text-xs font-semibold text-[#f3f5f7] sm:text-sm">
                  {SINTERING_SPECS.subsystem}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSpecDismissed(true)}
                aria-label="Hide subsystem specifications"
                className="rounded p-1 text-[#66707d] transition-colors hover:bg-white/[0.06] hover:text-[#f3f5f7]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#9ca6b2]">
              {SINTERING_SPECS.role}
            </p>
            <dl className="mt-2.5 grid grid-cols-1 gap-1.5 border-t border-white/[0.08] pt-2.5">
              {SINTERING_SPECS.parameters.map((param) => (
                <div
                  key={param.label}
                  className="flex items-baseline justify-between gap-3 font-mono text-[10px]"
                >
                  <dt className="text-[#66707d]">{param.label}</dt>
                  <dd className="text-right text-[#f3f5f7]">{param.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {/* Three Interactive State Buttons + Camera Toolbar */}
      <div className="mt-3 flex flex-col items-center gap-2.5">
        <div
          className="grid w-full grid-cols-1 gap-1.5 rounded-md border border-white/[0.08] bg-[#11151b]/90 p-1.5 sm:grid-cols-3"
          role="tablist"
          aria-label="Rover CAD view modes"
        >
          {VIEW_MODES.map((item) => {
            const Icon = item.icon;
            const isActive = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleModeChange(item.id)}
                className={`flex items-center justify-center gap-2 rounded px-3 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? "border border-[#d4a35e]/55 bg-[#d4a35e]/15 text-[#f3f5f7] shadow-sm"
                    : "border border-transparent text-[#9ca6b2] hover:bg-white/[0.04] hover:text-[#f3f5f7]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-[#d4a35e]" : "text-[#66707d]"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Caption & Compact Camera Controls */}
        <div className="flex w-full items-center justify-between px-1">
          <span className="font-mono text-[11px] text-[#66707d]">
            Frigg Lunar Rover ·{" "}
            <span className="text-[#9ca6b2]">{activeModeMeta.shortDesc}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {mode === "sintering" && specDismissed && (
              <button
                type="button"
                onClick={() => setSpecDismissed(false)}
                className="mr-1 rounded border border-[#d4a35e]/40 bg-[#d4a35e]/10 px-2 py-0.5 font-mono text-[10px] text-[#d4a35e] hover:bg-[#d4a35e]/20"
              >
                Show Specs
              </button>
            )}
            <button
              type="button"
              onClick={() => handleZoom("out")}
              aria-label="Zoom out"
              title="Zoom Out"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/[0.08] bg-[#11151b] text-[#9ca6b2] transition-colors hover:border-white/[0.2] hover:text-[#f3f5f7]"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom("in")}
              aria-label="Zoom in"
              title="Zoom In"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-white/[0.08] bg-[#11151b] text-[#9ca6b2] transition-colors hover:border-white/[0.2] hover:text-[#f3f5f7]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset view"
              title="Reset View"
              className="inline-flex h-7 items-center gap-1 rounded border border-white/[0.08] bg-[#11151b] px-2 font-mono text-[10px] text-[#9ca6b2] transition-colors hover:border-[#d4a35e]/45 hover:text-[#d4a35e]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
