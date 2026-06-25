"use client";

import React, { useState } from "react";
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Clock, Info, ShieldCheck, Flame, Sliders, Activity } from "lucide-react";

interface IndexRecord {
  date: string;
  score: number;
  sentiment: string;
  colorClass: string;
}

export function FearAndGreedSuite() {
  const [filterPeriod, setFilterPeriod] = useState<"1M" | "3M" | "1Y" | "ALL">("1Y");

  // Fear & greed timeline historical scores (Screenshot 5 timeline logs representation)
  const barChartData = [
    { date: "Jul 25", score: 25 },
    { date: "Aug 25", score: 40 },
    { date: "Sep 25", score: 65 },
    { date: "Oct 25", score: 72 },
    { date: "Nov 25", score: 35 },
    { date: "Dec 25", score: 29 },
    { date: "Jan 26", score: 68 },
    { date: "Feb 26", score: 55 },
    { date: "Mar 26", score: 20 },
    { date: "Apr 26", score: 13 },
    { date: "May 26", score: 52 },
    { date: "Jun 26", score: 29 }
  ];

  // Table ledger tracking (Screenshot 5 historical database logs table)
  const databaseLogs: IndexRecord[] = [
    { date: "June 01, 2025", score: 23, sentiment: "Extreme Fear", colorClass: "text-red-500 bg-red-500/10 border-red-500/15" },
    { date: "June 01, 2024", score: 13, sentiment: "Extreme Fear", colorClass: "text-red-600 bg-red-600/10 border-red-600/15" },
    { date: "June 01, 2023", score: 50, sentiment: "Neutral", colorClass: "text-yellow-400 bg-yellow-500/10 border-yellow-500/15" },
    { date: "June 01, 2022", score: 73, sentiment: "Greed", colorClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/15" },
    { date: "June 01, 2021", score: 64, sentiment: "Greed", colorClass: "text-emerald-500 bg-emerald-500/10 border-emerald-500/15" },
    { date: "June 01, 2020", score: 85, sentiment: "Bullish", colorClass: "text-[#00E599] bg-[#00E599]/10 border-[#00E599]/15" },
    { date: "June 01, 2019", score: 80, sentiment: "Bullish", colorClass: "text-[#00E599] bg-[#00E599]/10 border-[#00E599]/15" },
    { date: "June 01, 2018", score: 27, sentiment: "Bearish", colorClass: "text-red-400 bg-red-500/10" },
    { date: "June 01, 2017", score: 95, sentiment: "Bullish", colorClass: "text-[#00E599] bg-[#00E599]/10" },
    { date: "June 01, 2016", score: 90, sentiment: "Bullish", colorClass: "text-[#00E599] bg-[#00E599]/10" }
  ];

  // Helper color attribution for index scores
  const getBarColor = (score: number) => {
    if (score >= 70) return "#10B981"; // Emerald Greed
    if (score >= 50) return "#F59E0B"; // Yellow Neutral
    if (score >= 25) return "#F97316"; // Orange Fear
    return "#EF4444"; // Deep Red Extreme Fear
  };

  return (
    <div className="flex flex-col gap-8 animate-[fadeIn_0.3s_ease-out]">
      
      {/* Sentiments Bar Chart Card */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/55 pb-3 gap-3">
          <div>
            <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#00E599]" />
              Bitcoin and Crypto Fear & Greed Index Today
            </h3>
            <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
              Live analysis and historical insights of Bitcoin and Crypto-Fear & Greed Index.
            </p>
          </div>

          <div className="flex items-center gap-1 border border-[#2E2F33] rounded p-0.5 bg-[#0C0D0D]">
            {(["1M", "3M", "1Y", "ALL"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setFilterPeriod(p)}
                className={`px-2 py-0.5 font-mono text-[8px] font-bold rounded transition-all ${
                  filterPeriod === p
                    ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33]"
                    : "text-[#6B6B6B] hover:text-[#EDEDED]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Info summaries */}
        <div className="flex gap-8 px-2 font-mono select-none">
          <div>
            <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Total Market Cap:</span>
            <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
              $2.42T <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-2.81%</span>
            </span>
          </div>
          <div>
            <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Fear & Greed Index:</span>
            <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
              29 / 100 <span className="text-xs text-red-400 font-bold bg-red-500/10 px-1.5 py-0.5 rounded ml-1 uppercase">Fear</span>
            </span>
          </div>
        </div>

        {/* Specialized BarChart */}
        <div className="h-60 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.2} />
              <XAxis dataKey="date" stroke="#6B6B6B" fontSize={8} tickLine={false} />
              <YAxis stroke="#6B6B6B" fontSize={8} tickLine={false} domain={[0, 100]} tickFormatter={(val) => `${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33" }}
                labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                formatter={(val: any) => [`${val}/100`, "Sentiment Index"]}
              />
              <Bar dataKey="score" radius={[2, 2, 0, 0]}>
                {barChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="text-[9.5px] font-mono text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-3 leading-relaxed">
          The Bitcoin Fear and Greed Index is a tool for measuring sentiment in the cryptocurrency market. The index has a value of between 0 and 100. Lower values indicate fearful sentiment, while higher values indicate greedy sentiment. The Bitcoin Fear and Greed Index is currently <strong className="text-red-400">29</strong>, which means that sentiment in the BTC market is currently <span className="text-red-400 font-bold uppercase">Fear</span>.
        </div>
      </div>

      {/* SECTION 2: HISTORICAL FEAR & GREED database ledger table */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-3">
        <div className="border-b border-[#2E2F33]/55 pb-2.5 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#00E599]" />
            <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider">
              Historical Fear & Greed Index Values of Bitcoin
            </span>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[380px] scroller-subtle pr-2 pl-0.5">
          <table className="w-full text-left font-mono text-[10.5px] border-collapse min-w-[500px]">
            <thead>
              <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/30 pb-2.5 uppercase font-bold">
                <th className="pb-2.5">Date</th>
                <th className="pb-2.5 text-center">Fear & Greed Index</th>
                <th className="pb-2.5 text-right pr-4">Sentiment State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2F33]/25 font-mono">
              {databaseLogs.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#0C0D0D]/40 transition group">
                  <td className="py-3 text-[#A0A0A0] font-sans text-[10px] font-bold">{row.date}</td>
                  <td className="py-3 text-center">
                    <span className={`inline-block font-mono font-black px-2 py-0.5 rounded border text-[10px] ${row.colorClass}`}>
                      {row.score} / 100
                    </span>
                  </td>
                  <td className="py-3 text-right pr-4">
                    <span className={`font-black uppercase tracking-wider text-[10px] ${row.sentiment === "Extreme Fear" || row.sentiment === "Bearish" ? "text-red-500" : row.sentiment === "Neutral" ? "text-yellow-400" : "text-[#00E599]"}`}>
                      {row.sentiment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
