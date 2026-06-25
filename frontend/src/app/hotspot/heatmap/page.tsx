"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu, Clock } from "lucide-react";
import { CryptoHeatmapView } from "../../../components/hotspot/CryptoHeatmapView";

export default function HeatmapHotspotPage() {
  return (
    <div className="min-h-screen bg-[#0C0D0D] text-[#EDEDED] font-sans antialiased selection:bg-[#00E599]/30 pb-20 relative overflow-hidden">
      
      {/* Background Matrix falling binary layers */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,transparent_35%,#0C0D0D_90%)]" />

      {/* Header bar */}
      <header className="h-[56px] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between bg-[#111213]/90 backdrop-blur sticky top-0 z-40 select-none">
        <div className="flex items-center gap-3">
          <Link href="/hotspot" className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0A0A0] hover:text-[#00E599] transition">
            <ArrowLeft className="h-3.5 w-3.5" /> HOTSPOT OVERVIEW
          </Link>
          <span className="h-4 w-px bg-[#2E2F33]" />
          <h1 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-[#0EA5E9] animate-pulse" />
            Crypto Market Heatmap Visualizer
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#1A1B1E] border border-[#2E2F33] px-2 py-0.5 rounded text-[8px] font-mono text-[#A0A0A0]">
            <Clock className="h-3 w-3 text-[#0EA5E9]" />
            <span>Telemetry: Sync Stable</span>
          </div>
          <span className="h-1.5 w-1.5 bg-[#0EA5E9] rounded-full animate-ping" />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 mt-8 flex flex-col gap-6">
        
        {/* Banner metadata */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/60 pb-6 gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans tracking-wide text-[#EDEDED] flex items-center gap-2">
              Crypto Heatmap
            </h2>
            <p className="text-[11px] text-[#6B6B6B] mt-1 max-w-2xl leading-relaxed">
              Get an overview of the crypto market with the crypto heatmap. Squarified asset sector matrix tree mapped by relative capitalization weight.
            </p>
          </div>
        </div>

        {/* Crypto Heatmap View */}
        <CryptoHeatmapView />

      </main>
    </div>
  );
}
