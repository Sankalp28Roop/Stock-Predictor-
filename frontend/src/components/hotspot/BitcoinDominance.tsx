"use client";

import React, { useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { Coins, Sparkles, AlertCircle, BarChart3, Clock, ArrowDownUp } from "lucide-react";

export function BitcoinDominance() {
  const [timeline, setTimeline] = useState<"24H" | "7D" | "1M" | "YTD" | "ALL">("ALL");

  // Dominance timeline coordinate data mapping 
  const dominanceData = [
    { year: "2013", dom: 90.0 },
    { year: "2014", dom: 82.0 },
    { year: "2015", dom: 93.0 },
    { year: "2016", dom: 89.0 },
    { year: "2017", dom: 42.0 },
    { year: "2018", dom: 55.0 },
    { year: "2019", dom: 71.0 },
    { year: "2020", dom: 71.0 },
    { year: "2021", dom: 41.0 },
    { year: "2022", dom: 40.0 },
    { year: "2023", dom: 51.0 },
    { year: "2024", dom: 57.0 },
    { year: "2025", dom: 59.0 },
    { year: "2026", dom: 58.77 }
  ];

  // Pie chart details: comparative market share of global asset pools
  const assetShareData = [
    { name: "U.S. Stocks", value: 57.40, color: "#EF4444" },
    { name: "U.S. Dollar", value: 21.13, color: "#10B981" },
    { name: "Gold", value: 17.67, color: "#F59E0B" },
    { name: "Crypto", value: 2.39, color: "#3B82F6" },
    { name: "Bitcoin", value: 1.41, color: "#F97316" }
  ];

  // Historical annual benchmarks (Screenshot 4)
  const historicalBenchmarks = [
    { year: 2013, dom: "90%", change: "—" },
    { year: 2014, dom: "82%", change: "-9.11%" },
    { year: 2015, dom: "93%", change: "+13.34%" },
    { year: 2016, dom: "89%", change: "-3.50%" },
    { year: 2017, dom: "42%", change: "-52.65%" },
    { year: 2018, dom: "55%", change: "+32.39%" },
    { year: 2019, dom: "71%", change: "+29.55%" },
    { year: 2020, dom: "71%", change: "-0.04%" },
    { year: 2021, dom: "41%", change: "-42.34%" },
    { year: 2022, dom: "40%", change: "-1.08%" },
    { year: 2023, dom: "51%", change: "+26.30%" },
    { year: 2024, dom: "57%", change: "+11.46%" },
    { year: 2025, dom: "59%", change: "+4.46%" }
  ];

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 1.35;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="#EDEDED" 
        textAnchor={x > cx ? "start" : "end"} 
        dominantBaseline="central"
        className="font-mono text-[8px] font-black"
      >
        {`${name}: ${(percent * 100).toFixed(2)}%`}
      </text>
    );
  };

  return (
    <div className="flex flex-col gap-8 animate-[fadeIn_0.3s_ease-out]">
      
      {/* SECTION 1: DOMINANCE LINE TIMELINE */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/55 pb-3 gap-3">
          <div>
            <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
              <Coins className="h-4 w-4 text-[#00E599]" />
              Live Bitcoin (BTC) Dominance Chart
            </h3>
            <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
              Explore today's crypto market landscape with live BTC dominance tracking index
            </p>
          </div>

          <div className="flex items-center gap-1 border border-[#2E2F33] rounded p-0.5 bg-[#0C0D0D]">
            {(["24H", "7D", "1M", "YTD", "ALL"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeline(t)}
                className={`px-2 py-0.5 font-mono text-[8px] font-bold rounded transition-all ${
                  timeline === t
                    ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33]"
                    : "text-[#6B6B6B] hover:text-[#EDEDED]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Stats header */}
        <div className="flex gap-8 px-2 font-mono select-none">
          <div>
            <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Bitcoin Dominance:</span>
            <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
              58.77% <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-0.77%</span>
            </span>
          </div>
          <div>
            <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Bitcoin Market Cap:</span>
            <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
              $1.43T <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-3.63%</span>
            </span>
          </div>
          <div>
            <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Total Market Cap:</span>
            <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
              $2.42T <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-2.81%</span>
            </span>
          </div>
        </div>

        {/* Area Chart mapping */}
        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dominanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="domGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.3} />
              <XAxis dataKey="year" stroke="#6B6B6B" fontSize={8} tickLine={false} />
              <YAxis stroke="#6B6B6B" fontSize={8} tickLine={false} domain={[30, 100]} tickFormatter={(val) => `${val}%`} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33" }}
                labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                formatter={(val: any) => [`${val}%`, "BTC Dominance"]}
              />
              <Area type="monotone" dataKey="dom" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#domGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="text-[9.5px] font-mono text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-3 leading-relaxed">
          The Bitcoin dominance is currently <strong className="text-[#EDEDED]">58.77%</strong> after seeing a decrease of <span className="text-red-500 font-bold">-0.77%</span> in the last 24 hours. Bitcoin's market capitalization is currently $1.43T while the total crypto market cap is $2.42T.
        </div>
      </div>

      {/* SECTION 2: MACRO WORLD ASSET COMPARISON & HISTORICAL DOMINANCE LEDGER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* World Asset Pie Card */}
        <div className="lg:col-span-7 bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
          <div className="border-b border-[#2E2F33]/55 pb-3">
            <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
              <BarChart3 className="h-4 w-4 text-[#00E599]" />
              Bitcoin Dominance Comparison with World's Assets
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center relative mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetShareData}
                  cx="50%"
                  cy="50%"
                  labelLine={{ stroke: "#6B6B6B", strokeWidth: 1 }}
                  label={renderCustomizedLabel}
                  outerRadius={70}
                  dataKey="value"
                  stroke="#1A1B1E"
                  strokeWidth={2}
                >
                  {assetShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33" }}
                  itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                  formatter={(val: any) => [`${val}%`, "Global Share"]}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  iconSize={6}
                  wrapperStyle={{ fontFamily: "monospace", fontSize: 8 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[8.5px] font-mono text-[#6B6B6B] leading-relaxed select-none bg-[#0C0D0D]/50 border border-[#2E2F33]/45 p-3 rounded shadow-inner">
            A good way to estimate the size of the Bitcoin market is to compare <strong className="text-[#EDEDED]">BTC</strong> with other major asset categories such as gold, U.S. stocks and the U.S. dollar. Currently, Bitcoin has a <span className="text-[#F97316] font-bold">1.41%</span> share when compared to gold, the U.S. stock market and the U.S. dollar.
          </div>
        </div>

        {/* Historical dominance ledger */}
        <div className="lg:col-span-5 bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-3">
          <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider border-b border-[#2E2F33] pb-2 flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#00E599]" />
            Historical Dominance of Bitcoin Since 2013
          </span>

          <div className="overflow-x-auto max-h-[360px] scroller-subtle pr-2">
            <table className="w-full text-left font-mono text-[10px] border-collapse">
              <thead>
                <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/30 pb-2.5 uppercase font-bold">
                  <th className="pb-2.5">Year</th>
                  <th className="pb-2.5 text-center">BTC Dominance</th>
                  <th className="pb-2.5 text-right">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E2F33]/25 font-mono">
                {historicalBenchmarks.map((row) => (
                  <tr key={row.year} className="hover:bg-[#0C0D0D]/40 transition">
                    <td className="py-2.5 font-bold text-[#EDEDED]">{row.year}</td>
                    <td className="py-2.5 text-center text-[#EDEDED] font-black">{row.dom}</td>
                    <td className={`py-2.5 text-right font-black ${
                      row.change.startsWith("-") 
                        ? "text-red-500 bg-red-500/5 px-1 rounded" 
                        : row.change.startsWith("+") 
                        ? "text-[#00E599]" 
                        : "text-[#6B6B6B]"
                    }`}>
                      {row.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
