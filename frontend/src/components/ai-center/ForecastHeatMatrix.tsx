"use client";

import React, { useState } from "react";
import { Check, ArrowUp, ArrowDown, BarChart3, Grid, Layers, Sparkles, TrendingUp } from "lucide-react";

interface MatrixCell {
  symbol: string;
  value: number;
  predictability: number;
}

export function ForecastHeatMatrix() {
  const [hoveredCell, setHoveredCell] = useState<MatrixCell | null>(null);
  const [timeframe, setTimeframe] = useState<"3 Months" | "1 Month" | "1 Year">("3 Months");

  // Mock data for the 5x6 Heatmap based on the reference layout
  const cells: MatrixCell[] = [
    // Row 1
    { symbol: "AXTI", value: 21.17, predictability: 0.40 },
    { symbol: "LASR", value: 5.51, predictability: 0.44 },
    { symbol: "NVDA", value: 3.84, predictability: 0.52 },
    { symbol: "WULF", value: 3.57, predictability: 0.52 },
    { symbol: "LITE", value: 2.87, predictability: 0.54 },
    // Row 2
    { symbol: "DELL", value: 2.11, predictability: 0.49 },
    { symbol: "MU", value: 1.84, predictability: 0.43 },
    { symbol: "COHR", value: 1.43, predictability: 0.48 },
    { symbol: "AVGO", value: 1.41, predictability: 0.42 },
    { symbol: "HUT", value: 1.21, predictability: 0.38 },
    // Row 3
    { symbol: "ARM", value: 1.15, predictability: 0.60 },
    { symbol: "QCOM", value: 1.07, predictability: 0.57 },
    { symbol: "AMD", value: 0.91, predictability: 0.43 },
    { symbol: "TSMC", value: 0.68, predictability: 0.43 },
    { symbol: "INTC", value: 0.66, predictability: 0.49 },
    // Row 4
    { symbol: "SMCI", value: 0.65, predictability: 0.45 },
    { symbol: "ASML", value: 0.43, predictability: 0.50 },
    { symbol: "AMAT", value: 0.19, predictability: 0.39 },
    { symbol: "LRCX", value: 0.13, predictability: 0.40 },
    { symbol: "TXN", value: -0.07, predictability: 0.50 },
    // Row 5
    { symbol: "NXPI", value: -0.12, predictability: 0.38 },
    { symbol: "ADI", value: -0.15, predictability: 0.40 },
    { symbol: "ON", value: -0.30, predictability: 0.44 },
    { symbol: "MCHP", value: -0.43, predictability: 0.45 },
    { symbol: "MPWR", value: -0.47, predictability: 0.53 },
    // Row 6
    { symbol: "GFS", value: -0.76, predictability: 0.44 },
    { symbol: "WDC", value: -0.84, predictability: 0.46 },
    { symbol: "STX", value: -2.35, predictability: 0.48 },
    { symbol: "MU", value: -3.41, predictability: 0.49 },
    { symbol: "HBM", value: -24.77, predictability: 0.42 },
  ];

  // Table rows for "Forecast Performance (long)"
  const performanceRows = [
    { symbol: "AXTI", type: "long", change: 211.69, accuracy: true },
    { symbol: "DELL", type: "long", change: 161.05, accuracy: true },
    { symbol: "HUT", type: "long", change: 126.63, accuracy: true },
    { symbol: "MU", type: "long", change: 122.23, accuracy: true },
    { symbol: "COHR", type: "long", change: 50.70, accuracy: true },
    { symbol: "WULF", type: "long", change: 47.62, accuracy: true },
    { symbol: "AVGO", type: "long", change: 32.60, accuracy: true },
    { symbol: "LITE", type: "long", change: 27.12, accuracy: true },
    { symbol: "LASR", type: "long", change: 25.74, accuracy: true },
    { symbol: "NVDA", type: "long", change: 15.88, accuracy: true },
  ];

  // Package vs benchmark summary stats
  const averageIKF = 82.13;
  const averageSP500 = 9.72;

  // Chart data sorted ascending
  const chartData = [
    { symbol: "S&P 500", value: 9.72, isBenchmark: true },
    { symbol: "IKF Avg", value: 82.13, isAvg: true },
    { symbol: "NVDA", value: 15.88 },
    { symbol: "LASR", value: 25.74 },
    { symbol: "LITE", value: 27.12 },
    { symbol: "AVGO", value: 32.60 },
    { symbol: "WULF", value: 47.62 },
    { symbol: "COHR", value: 50.70 },
    { symbol: "MU", value: 122.23 },
    { symbol: "HUT", value: 126.63 },
    { symbol: "DELL", value: 161.05 },
    { symbol: "AXTI", value: 211.69 },
  ];

  // Helper to determine background color of cell based on target value
  const getCellBg = (val: number) => {
    if (val >= 5) {
      // Strong positive yield (deep glowing green/emerald)
      return "bg-emerald-950/80 border-emerald-500/50 hover:bg-emerald-900/90 text-emerald-300";
    } else if (val > 1) {
      // Moderate positive yield
      return "bg-emerald-950/45 border-emerald-500/25 hover:bg-emerald-950/65 text-emerald-400";
    } else if (val > 0) {
      // Slight positive yield
      return "bg-green-950/20 border-green-500/15 hover:bg-green-950/35 text-green-400";
    } else if (val >= -0.5) {
      // Slight negative yield
      return "bg-red-950/15 border-red-500/10 hover:bg-red-950/25 text-red-400";
    } else if (val >= -3) {
      // Moderate negative yield
      return "bg-red-950/45 border-red-500/25 hover:bg-red-950/65 text-red-400";
    } else {
      // Strong negative yield (deep red)
      return "bg-red-950/80 border-red-500/60 hover:bg-red-900/90 text-red-300";
    }
  };

  return (
    <div className="w-full bg-[#1A1B1E] border border-[#2E2F33] rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      {/* Module Title / Header */}
      <div className="border-b border-[#2E2F33] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#141517]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-[#00E599]/10 border border-[#00E599]/20 flex items-center justify-center">
            <Layers className="h-5 w-5 text-[#00E599] animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-mono font-bold tracking-wider text-[#EDEDED] uppercase flex items-center gap-1.5">
              Predictive Algorithmic Forecast Matrix
              <Sparkles className="h-3.5 w-3.5 text-[#00E599]" />
            </h3>
            <p className="text-[10px] font-sans text-[#6B6B6B] mt-0.5">
              Historical heat grids, target win-rates, and predictive vector backtests mapped globally
            </p>
          </div>
        </div>

        {/* Timeframe Controls */}
        <div className="flex items-center gap-2 border border-[#2E2F33] rounded-lg p-1 bg-[#0C0D0D]">
          {(["1 Month", "3 Months", "1 Year"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 font-mono text-[9px] font-bold rounded-md transition-all ${
                timeframe === t
                  ? "bg-[#1A1B1E] text-[#00E599] shadow-sm border border-[#2E2F33]"
                  : "text-[#6B6B6B] hover:text-[#EDEDED]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid & Table Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 border-b border-[#2E2F33]">
        {/* LEFT COLUMN: The 5x6 Heatmap Grid */}
        <div className="xl:col-span-7 p-6 border-r border-[#2E2F33] flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#2E2F33]/45 pb-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0]">
              <Grid className="h-4 w-4 text-[#00E599]" />
              <span>ALGORITHMIC SIGNAL ATTRIBUTION (5×6 MAP)</span>
            </div>
            <span className="font-mono text-[10px] text-[#6B6B6B]">
              UPDATED ON 27_FEB_2026
            </span>
          </div>

          {/* Grid Render */}
          <div className="grid grid-cols-5 gap-2.5">
            {cells.map((cell, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredCell(cell)}
                onMouseLeave={() => setHoveredCell(null)}
                className={`relative flex flex-col justify-between p-3.5 border rounded-lg h-24 transition-all duration-300 select-none cursor-pointer ${getCellBg(
                  cell.value
                )}`}
              >
                {/* Symbol */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-black tracking-wide">
                    {cell.symbol}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#EDEDED] opacity-35" />
                </div>

                {/* Return/Signal Value */}
                <div className="font-mono text-base font-extrabold tracking-tight text-center my-0.5">
                  {cell.value > 0 ? `+${cell.value.toFixed(2)}` : cell.value.toFixed(2)}
                </div>

                {/* Predictability Index */}
                <div className="flex items-center justify-between text-[8px] font-mono text-[#8C8D90]">
                  <span>P:</span>
                  <span className="font-black text-[#EDEDED]">{cell.predictability.toFixed(2)}</span>
                </div>

                {/* Spotlight hover halo */}
                <div className="absolute inset-0 rounded-lg bg-[#EDEDED]/[0.02] opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Metadata Legend */}
          <div className="mt-2 flex items-center justify-between border-t border-[#2E2F33]/30 pt-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[8px] font-mono text-[#6B6B6B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" /> Highly Positive Yield (Long)
              </span>
              <span className="flex items-center gap-1 text-[8px] font-mono text-[#6B6B6B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" /> Underperforming Core (Short)
              </span>
            </div>
            {hoveredCell ? (
              <div className="text-[9px] font-mono text-[#00E599]">
                Active: <span className="font-bold text-[#EDEDED]">{hoveredCell.symbol}</span> | Signal: <span className="font-bold text-[#EDEDED]">{hoveredCell.value > 0 ? `+${hoveredCell.value}%` : `${hoveredCell.value}%`}</span> | Predictability: <span className="font-bold text-[#EDEDED]">{hoveredCell.predictability}</span>
              </div>
            ) : (
              <span className="text-[8px] font-mono text-[#6B6B6B]">
                Hover cell for micro-factor highlights
              </span>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Forecast Performance Table */}
        <div className="xl:col-span-5 p-6 bg-[#17181A]/40 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0] border-b border-[#2E2F33]/45 pb-3">
              <TrendingUp className="h-4 w-4 text-[#00E599]" />
              <span>FORECAST PERFORMANCE MATRIX (LONG)</span>
            </div>

            {/* Premium performance rows */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono border-collapse">
                <thead>
                  <tr className="text-[9px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2">
                    <th className="pb-2 font-bold uppercase">Symbol</th>
                    <th className="pb-2 font-bold uppercase text-center">Forecast</th>
                    <th className="pb-2 font-bold uppercase text-right">% Change</th>
                    <th className="pb-2 font-bold uppercase text-right">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E2F33]/30">
                  {performanceRows.map((row, idx) => (
                    <tr key={idx} className="text-[10px] hover:bg-[#1A1B1E] transition">
                      <td className="py-2.5 font-bold text-[#EDEDED]">{row.symbol}</td>
                      <td className="py-2.5 text-center">
                        <span className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded text-[8px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/10">
                          <ArrowUp className="h-2 w-2" /> LONG
                        </span>
                      </td>
                      <td className="py-2.5 text-right font-black text-[#00E599]">
                        +{row.change.toFixed(2)}%
                      </td>
                      <td className="py-2.5 text-right">
                        <span className="inline-flex items-center justify-center h-4.5 w-4.5 rounded-full bg-emerald-500/10 text-emerald-400 p-0.5">
                          <Check className="h-3 w-3" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Benchmark comparison banner */}
          <div className="border-t border-[#2E2F33] pt-4 mt-2 flex flex-col gap-3 font-mono">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-[#2E2F33] bg-[#0C0D0D]/90 p-3.5 shadow-inner">
                <span className="text-[8px] text-[#6B6B6B] block font-bold tracking-wider uppercase">
                  I KNOW FIRST AVERAGE
                </span>
                <span className="text-xl font-extrabold text-[#00E599] block mt-0.5">
                  {averageIKF.toFixed(2)}%
                </span>
                <span className="text-[8px] text-[#6B6B6B] block mt-1 leading-normal font-sans">
                  Non-weighted average return of listed assets
                </span>
              </div>

              <div className="rounded-lg border border-[#2E2F33] bg-[#0C0D0D]/90 p-3.5 shadow-inner">
                <span className="text-[8px] text-[#6B6B6B] block font-bold tracking-wider uppercase">
                  S&P 500 BENCHMARK
                </span>
                <span className="text-xl font-extrabold text-[#A0A0A0] block mt-0.5">
                  {averageSP500.toFixed(2)}%
                </span>
                <span className="text-[8px] text-[#6B6B6B] block mt-1 leading-normal font-sans">
                  Standard equity index index target yield
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Comparative Vector Bar Chart */}
      <div className="p-6 bg-[#0E0F10]/55 flex flex-col gap-4 select-none">
        <div className="flex items-center gap-2 text-xs font-mono text-[#A0A0A0] border-b border-[#2E2F33]/45 pb-3">
          <BarChart3 className="h-4 w-4 text-[#00E599]" />
          <span>PACKAGE ACCURACY VS S&P 500 COMPARATIVE PERFORMANCE (90 DAYS)</span>
        </div>

        {/* Dynamic Vector Bars */}
        <div className="h-56 w-full flex items-end justify-between px-2 pt-6 font-mono relative">
          {/* Horizontal Grid lines */}
          <div className="absolute inset-x-0 top-[20%] border-t border-[#2E2F33]/30 pointer-events-none" />
          <div className="absolute inset-x-0 top-[50%] border-t border-[#2E2F33]/30 pointer-events-none" />
          <div className="absolute inset-x-0 top-[80%] border-t border-[#2E2F33]/30 pointer-events-none" />

          {chartData.map((bar, idx) => {
            // scale heights using AXTI max (211.69)
            const heightPct = Math.max(8, (bar.value / 220) * 100);
            
            let barColor = "bg-emerald-500/80 hover:bg-emerald-400 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] border border-emerald-500/20";
            if (bar.isBenchmark) {
              barColor = "bg-[#2E2F33] hover:bg-[#3F4045] border border-[#4E5055]";
            } else if (bar.isAvg) {
              barColor = "bg-[#00E599] hover:bg-[#00F9A6] shadow-[0_0_12px_rgba(0,229,153,0.2)] border border-[#00E599]/30";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-2.5 flex-1 group">
                {/* Hover value tooltip */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-1 bg-[#1A1B1E] border border-[#2E2F33] rounded px-1.5 py-0.5 text-[8px] font-bold text-[#EDEDED] pointer-events-none shadow-md z-10">
                  {bar.value.toFixed(2)}%
                </div>

                {/* Solid Bar */}
                <div 
                  className={`w-4 sm:w-6.5 rounded-t transition-all duration-300 relative ${barColor}`}
                  style={{ height: `${heightPct}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent rounded-t" />
                </div>

                {/* Legend Label */}
                <div className="text-[8px] text-[#A0A0A0] font-black group-hover:text-[#00E599] transition-colors tracking-tighter text-center max-w-[40px] truncate">
                  {bar.symbol}
                </div>
              </div>
            );
          })}
        </div>

        {/* Win-rate stats overview row */}
        <div className="border-t border-[#2E2F33]/45 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-[#6B6B6B]">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/15 rounded px-1.5 py-0.5">
              100% SIGNAL ACCURACY
            </span>
            <span>Based on 10 positive validation targets tracked.</span>
          </div>

          <div className="flex items-center gap-4">
            <div>
              TOTAL WIN-RATE: <span className="font-bold text-[#EDEDED]">10 / 10 ASSETS</span>
            </div>
            <div className="h-3 w-px bg-[#2E2F33]" />
            <div>
              SYSTEM PREDICTABILITY AVERAGE: <span className="font-bold text-[#00E599]">0.47</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
