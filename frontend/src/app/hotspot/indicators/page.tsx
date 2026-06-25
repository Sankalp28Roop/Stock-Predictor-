"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Flame, BarChart3, AlertCircle } from "lucide-react";

// Import Hotspot Indicators sub-components
import { SentimentTimeline } from "../../../components/hotspot/indicators/SentimentTimeline";
import { RainbowCharts } from "../../../components/hotspot/indicators/RainbowCharts";
import { PiCycleIndicator } from "../../../components/hotspot/indicators/PiCycleIndicator";

export default function MoreIndicatorsPage() {
  
  // Custom navigation categories list matching primary /hotspot view
  const navigationTabs = [
    { name: "Market Overview", href: "/hotspot", isActive: false },
    { name: "Gainers & Losers", href: "/hotspot", isActive: false },
    { name: "Market Cap", href: "/hotspot", isActive: false },
    { name: "Bitcoin Dominance", href: "/hotspot", isActive: false },
    { name: "Fear & Greed", href: "/hotspot", isActive: false },
    { name: "Oversold Index", href: "/hotspot", isActive: false },
    { name: "More Indicators", href: "/hotspot/indicators", isActive: true }
  ];

  return (
    <div className="min-h-screen bg-[#0C0D0D] text-[#EDEDED] font-sans antialiased selection:bg-[#00E599]/30 pb-20 relative overflow-hidden">
      
      {/* Canvas binary overlay background layer */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,transparent_35%,#0C0D0D_90%)]" />

      {/* Corporate Telemetry workstation header */}
      <header className="h-[56px] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between bg-[#111213]/90 backdrop-blur select-none sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0A0A0] hover:text-[#00E599] transition">
            <ArrowLeft className="h-3.5 w-3.5" /> WORKSTATION TERMINAL
          </Link>
          <span className="h-4 w-px bg-[#2E2F33]" />
          <h1 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-[#00E599] animate-pulse" />
            Hotspot Analytics Hub
          </h1>
        </div>
        
        {/* Live signals sync */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#1A1B1E] border border-[#2E2F33] px-2 py-0.5 rounded text-[8px] font-mono text-[#A0A0A0]">
            <Clock className="h-3 w-3 text-[#00E599]" />
            <span>24H VOLATILITY: HIGH</span>
          </div>
          <span className="h-1.5 w-1.5 bg-[#00E599] rounded-full animate-ping" />
        </div>
      </header>

      {/* Main Workspace Frame Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 mt-8 flex flex-col gap-10">
        
        {/* Navigation Categories and subtabs selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/60 pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans tracking-wide text-[#EDEDED] flex items-center gap-2">
              Advanced Market Indicators
            </h2>
            <p className="text-[11px] text-[#6B6B6B] mt-1 max-w-2xl leading-relaxed font-sans">
              High-fidelity predictive indicators suite: tracking sentiment timewaves, logarithmic regression rainbow curves, and Pi Cycle crossover top deltas.
            </p>
          </div>

          {/* Subtab selection switcher */}
          <div className="flex items-center gap-2 border border-[#2E2F33] rounded-lg p-1 bg-[#0C0D0D] overflow-x-auto self-start md:self-auto max-w-full">
            {navigationTabs.map((tab, idx) => (
              <Link
                key={idx}
                href={tab.href}
                className={`px-3.5 py-1.5 font-mono text-[9px] font-bold rounded-md transition-all whitespace-nowrap ${
                  tab.isActive
                    ? "bg-[#1A1B1E] text-[#00E599] shadow border border-[#2E2F33]"
                    : "text-[#6B6B6B] hover:text-[#EDEDED]"
                }`}
              >
                {tab.name}
              </Link>
            ))}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* PANEL 1: CRYPTO SENTIMENT TODAY TIMELINE ENGINE */}
        {/* ==================================================================== */}
        <section className="animate-[fadeIn_0.3s_ease-out]">
          <SentimentTimeline />
        </section>

        {/* ==================================================================== */}
        {/* PANEL 2: LOGARITHMIC REGRESSION RAINBOW CHARTS */}
        {/* ==================================================================== */}
        <section className="animate-[fadeIn_0.4s_ease-out]">
          <RainbowCharts />
        </section>

        {/* ==================================================================== */}
        {/* PANEL 3: PI CYCLE TOP INDICATOR METRIC ENGINE */}
        {/* ==================================================================== */}
        <section className="animate-[fadeIn_0.5s_ease-out]">
          <PiCycleIndicator />
        </section>

      </main>

    </div>
  );
}
