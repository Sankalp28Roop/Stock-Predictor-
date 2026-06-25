"use client";

import React, { useState, useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Info, HelpCircle } from "lucide-react";

interface SentimentDataPoint {
  date: string;
  score: number;
}

export function SentimentTimeline() {
  const [selectedScope, setSelectedScope] = useState<"1M" | "3M" | "6M" | "YTD" | "1Y" | "3Y" | "5Y" | "ALL">("1Y");

  // Telemetry details matching Screenshot 1
  const telemetry = {
    totalMarketCap: "$2.42T",
    totalMarketCapChange: -2.81,
    btcMarketCap: "$1.42T",
    btcMarketCapChange: -3.81,
    sentimentScore: 27,
    sentimentState: "Bearish"
  };

  // Generate highly realistic, structured historical sentiment data
  const fullDataset = useMemo(() => {
    const data: SentimentDataPoint[] = [];
    const baseDate = new Date("2026-06-02");
    
    // Seed random walk with trends
    let currentScore = 55;
    const totalDays = 730; // 2 years of daily data
    
    for (let i = totalDays; i >= 0; i--) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() - i);
      
      // Multi-month macro waves (trends)
      const timeFactor = (totalDays - i) / 30; // months since start
      const macroTrend = Math.sin(timeFactor / 2.5) * 20; // slow waves
      const microVolatility = (Math.random() - 0.5) * 12; // daily noise
      
      // Calculate final score bounded strictly between 5 and 98
      let score = Math.round(50 + macroTrend + microVolatility);
      
      // Push specific bearish compressions near the end (May-June 2026) to reflect score 27
      if (i < 20) {
        score = Math.round(25 + (Math.random() - 0.5) * 8);
      } else if (i >= 20 && i < 60) {
        score = Math.round(40 + (Math.random() - 0.5) * 15);
      }
      
      score = Math.max(5, Math.min(98, score));

      // Format clean dates like "Jul 25", "Jan 26", etc.
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dateString = `${monthNames[date.getMonth()]} ${date.getDate()}`;
      
      data.push({
        date: dateString,
        score
      });
    }
    return data;
  }, []);

  // Filter data dynamically based on the active scope selection
  const filteredData = useMemo(() => {
    const totalPoints = fullDataset.length;
    switch (selectedScope) {
      case "1M":
        return fullDataset.slice(totalPoints - 30);
      case "3M":
        return fullDataset.slice(totalPoints - 90);
      case "6M":
        return fullDataset.slice(totalPoints - 180);
      case "YTD":
        // Filter from Jan 1st of active year
        return fullDataset.slice(totalPoints - 153);
      case "1Y":
        return fullDataset.slice(totalPoints - 365);
      case "3Y":
      case "5Y":
      case "ALL":
      default:
        // Downsample for macro horizons to maintain chart fluid performance
        return fullDataset.filter((_, idx) => idx % 3 === 0);
    }
  }, [fullDataset, selectedScope]);

  // Color mapper based on technical score boundaries
  const getCellColor = (score: number) => {
    if (score >= 70) return "#00E599"; // Bright Neon Green (Bullish)
    if (score >= 40) return "#F59E0B"; // Yellow/Amber (Neutral)
    return "#EF4444"; // Deep Red (Bearish)
  };

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-6 font-mono select-none">
      
      {/* Header and Telemetry Dashboard row */}
      <div className="flex flex-col gap-4 border-b border-[#2E2F33]/55 pb-5">
        <div>
          <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
            Bitcoin & Crypto Sentiment Today
          </h2>
          <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
            Data-driven analysis of Bitcoin and crypto market sentiment
          </p>
        </div>

        {/* Telemetry indices row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          
          <div className="flex flex-col">
            <span className="text-[8px] text-[#6B6B6B] uppercase font-black tracking-widest flex items-center gap-1">
              Total Market Cap <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
            </span>
            <span className="text-lg font-extrabold text-[#EDEDED] mt-1.5 flex items-baseline gap-1.5">
              {telemetry.totalMarketCap}
              <span className="text-[9px] text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">
                {telemetry.totalMarketCapChange}%
              </span>
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[8px] text-[#6B6B6B] uppercase font-black tracking-widest flex items-center gap-1">
              Bitcoin Market Cap <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
            </span>
            <span className="text-lg font-extrabold text-[#EDEDED] mt-1.5 flex items-baseline gap-1.5">
              {telemetry.btcMarketCap}
              <span className="text-[9px] text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">
                {telemetry.btcMarketCapChange}%
              </span>
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[8px] text-[#6B6B6B] uppercase font-black tracking-widest flex items-center gap-1">
              Market Sentiment <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
            </span>
            <span className="text-lg font-extrabold text-red-500 mt-1.5">
              {telemetry.sentimentScore} <span className="text-xs uppercase font-black tracking-widest px-2 py-0.5 rounded bg-red-500/10 ml-1">{telemetry.sentimentState}</span>
            </span>
          </div>

        </div>
      </div>

      {/* Sentiment timeline Chart */}
      <div className="h-72 w-full mt-2 relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.15} />
            <XAxis 
              dataKey="date" 
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false} 
              dy={8}
              tickFormatter={(val, index) => {
                // Sparsely space label ticks to ensure clean mobile fits
                return index % Math.ceil(filteredData.length / 6) === 0 ? val : "";
              }}
            />
            <YAxis 
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false} 
              domain={[0, 100]}
              tickCount={6}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
              labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
              itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
              formatter={(val: any) => [`${val}/100`, "Sentiment Score"]}
            />
            <Bar dataKey="score" radius={[1.5, 1.5, 0, 0]}>
              {filteredData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getCellColor(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Scope timeline interactive selection buttons */}
      <div className="flex justify-center items-center gap-1.5 mt-2 bg-[#0C0D0D] border border-[#2E2F33] p-1 rounded-lg max-w-sm mx-auto overflow-x-auto">
        {(["1M", "3M", "6M", "YTD", "1Y", "3Y", "5Y", "ALL"] as const).map((scope) => (
          <button
            key={scope}
            onClick={() => setSelectedScope(scope)}
            className={`px-2.5 py-1 text-[8px] font-bold rounded transition-all whitespace-nowrap uppercase ${
              selectedScope === scope
                ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33] shadow"
                : "text-[#6B6B6B] hover:text-[#EDEDED]"
            }`}
          >
            {scope}
          </button>
        ))}
      </div>

      {/* Technical analysis details footer */}
      <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none">
        Based on the technical indicators we track, the sentiment score for the cryptocurrency market is currently <strong className="text-red-400 font-mono">27</strong>. This suggests that the sentiment in the crypto market is currently <strong className="text-red-400 font-mono uppercase">Bearish</strong>. To estimate whether the cryptocurrency market is currently leaning bearish or bullish, we consider a number of technical indicators, including moving averages and oscillators. Here is a selection of the most important indicators we're tracking.
      </div>

    </div>
  );
}
