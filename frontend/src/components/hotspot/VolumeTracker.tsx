"use client";

import React, { useState, useMemo } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { HelpCircle } from "lucide-react";

interface VolumeDataPoint {
  date: string;
  volume: number; // in billions USD
}

export function VolumeTracker() {
  const [selectedScope, setSelectedScope] = useState<"24H" | "7D" | "1M" | "3M" | "6M" | "YTD" | "1Y" | "3Y" | "5Y" | "ALL">("ALL");

  const telemetry = {
    totalMarketCap: "$2.42T",
    totalMarketCapChange: -2.81,
    totalVolume: "$179.97B",
    totalVolumeChange: 54.91
  };

  const assetComparisonData = [
    { name: "Forex", value: 91.93, color: "#EF4444" },
    { name: "U.S. Stocks", value: 5.87, color: "#10B981" },
    { name: "Crypto", value: 2.21, color: "#3B82F6" }
  ];

  // Pre-seed a highly realistic dynamic volume timeline since 2016 (Screenshot 1 curve)
  const fullVolumeDataset = useMemo(() => {
    const data: VolumeDataPoint[] = [];
    const baseDate = new Date("2026-06-02");
    const totalDays = 3650; // 10 years
    
    // Seed standard cycles
    for (let i = totalDays; i >= 0; i -= 10) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() - i);
      const year = date.getFullYear();
      
      let baseVal = 1.2; // base volume in billions in early days
      
      // Calculate growth and peak cycles (high volumes in 2021 bull run and 2024 ETF run)
      if (year === 2017) {
        baseVal = 20 + Math.random() * 15;
      } else if (year === 2018) {
        baseVal = 15 + Math.random() * 10;
      } else if (year === 2019) {
        baseVal = 12 + Math.random() * 8;
      } else if (year === 2021) {
        baseVal = 380 + Math.sin(i / 15) * 150 + Math.random() * 80;
      } else if (year === 2022) {
        baseVal = 120 + Math.random() * 50;
      } else if (year === 2023) {
        baseVal = 95 + Math.random() * 40;
      } else if (year === 2024) {
        baseVal = 250 + Math.sin(i / 12) * 120 + Math.random() * 90;
      } else if (year === 2025) {
        baseVal = 180 + Math.random() * 60;
      } else if (year === 2026) {
        baseVal = 179.97 + (Math.random() - 0.5) * 20;
      } else if (year > 2019 && year < 2021) {
        baseVal = 40 + Math.random() * 25;
      }

      data.push({
        date: `${year}`,
        volume: Math.max(0.5, Number(baseVal.toFixed(2)))
      });
    }
    return data;
  }, []);

  const filteredData = useMemo(() => {
    const len = fullVolumeDataset.length;
    switch (selectedScope) {
      case "24H":
        return fullVolumeDataset.slice(len - 3);
      case "7D":
        return fullVolumeDataset.slice(len - 7);
      case "1M":
        return fullVolumeDataset.slice(len - 15);
      case "3M":
        return fullVolumeDataset.slice(len - 30);
      case "6M":
        return fullVolumeDataset.slice(len - 60);
      case "YTD":
        return fullVolumeDataset.slice(len - 50);
      case "1Y":
        return fullVolumeDataset.slice(len - 100);
      case "3Y":
        return fullVolumeDataset.slice(len - 300);
      case "5Y":
        return fullVolumeDataset.slice(len - 500);
      case "ALL":
      default:
        return fullVolumeDataset;
    }
  }, [fullVolumeDataset, selectedScope]);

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
        className="font-mono text-[9px] font-black"
      >
        {`${name}: ${percent.toFixed(2)}%`}
      </text>
    );
  };

  return (
    <div className="flex flex-col gap-8 animate-[fadeIn_0.3s_ease-out]">
      
      {/* SECTION 1: DYNAMIC VOLUME AREA CHART */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-4 font-mono select-none">
        
        <div className="border-b border-[#2E2F33]/55 pb-4">
          <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
            Crypto Trading Volume Tracker
          </h2>
          <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
            Track the cryptocurrency market's trading volume in real-time with our live crypto volume chart
          </p>
        </div>

        {/* Telemetry data row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-2 border-b border-[#2E2F33]/30 pb-4">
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
              Total Volume <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
            </span>
            <span className="text-lg font-extrabold text-[#EDEDED] mt-1.5 flex items-baseline gap-1.5">
              {telemetry.totalVolume}
              <span className="text-[9px] text-[#00E599] font-bold bg-[#00E599]/10 px-1.5 py-0.5 rounded">
                +{telemetry.totalVolumeChange}%
              </span>
            </span>
          </div>
        </div>

        {/* Main Area Chart */}
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.15} />
              <XAxis 
                dataKey="date" 
                stroke="#6B6B6B" 
                fontSize={8} 
                tickLine={false} 
                dy={8}
                tickFormatter={(val, index) => {
                  return index % Math.ceil(filteredData.length / 5) === 0 ? val : "";
                }}
              />
              <YAxis 
                stroke="#6B6B6B" 
                fontSize={8} 
                tickLine={false} 
                tickFormatter={(val) => `$${val}B`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
                labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                formatter={(val: any) => [`$${val} Billion USD`, "Trading Volume"]}
              />
              <Area type="monotone" dataKey="volume" stroke="#3B82F6" strokeWidth={2.2} fillOpacity={1} fill="url(#volGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Dynamic scope selection triggers */}
        <div className="flex justify-center items-center gap-1.5 mt-2 bg-[#0C0D0D] border border-[#2E2F33] p-1 rounded-lg max-w-sm mx-auto overflow-x-auto">
          {(["24H", "7D", "1M", "3M", "6M", "YTD", "1Y", "3Y", "5Y", "ALL"] as const).map((scope) => (
            <button
              key={scope}
              onClick={() => setSelectedScope(scope)}
              className={`px-2 py-0.5 text-[8px] font-bold rounded transition-all whitespace-nowrap uppercase ${
                selectedScope === scope
                  ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33] shadow"
                  : "text-[#6B6B6B] hover:text-[#EDEDED]"
              }`}
            >
              {scope}
            </button>
          ))}
        </div>

        {/* Volume tracker quantitative analysis footer */}
        <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none">
          Crypto trading volume is one of the most important metrics for evaluating the current state of the cryptocurrency market. High trading volumes indicate increased interest in cryptocurrencies. Typically, the trading volume increases during periods of high volatility—whenever cryptocurrency prices make a sharp move to the upside or downside, volume usually surges as well since traders rush to the market in an attempt to capitalize on the opportunity.
        </div>

      </div>

      {/* SECTION 2: CROSS-ASSET COMPARISON PIE CHART */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-4 font-mono select-none">
        
        <div className="border-b border-[#2E2F33]/55 pb-3">
          <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
            ◇ Crypto trading volume comparison with world's assets
          </h3>
        </div>

        <div className="h-64 w-full flex items-center justify-center relative mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assetComparisonData}
                cx="50%"
                cy="50%"
                labelLine={{ stroke: "#6B6B6B", strokeWidth: 1 }}
                label={renderCustomizedLabel}
                outerRadius={75}
                dataKey="value"
                stroke="#1A1B1E"
                strokeWidth={2}
              >
                {assetComparisonData.map((entry, index) => (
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
                iconSize={7}
                wrapperStyle={{ fontFamily: "monospace", fontSize: 9 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Detail descriptions below pie chart */}
        <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans flex flex-col gap-2">
          <p>
            It can be useful to compare crypto trading volume with the trading volume of other asset classes to estimate the relative size of the cryptocurrency market. However, such comparisons should only be seen as informative.
          </p>
          <p>
            The cryptocurrency market saw an estimated <strong className="text-[#EDEDED] font-mono">$179.97B</strong> worth of trading volume in the last 24 hours. Meanwhile, the U.S. stock market have an estimated daily volume of <strong className="text-[#EDEDED] font-mono">$478.72B</strong>, while the global foreign exchange market has an estimated daily volume of <strong className="text-[#EDEDED] font-mono">$7.50T</strong>.
          </p>
        </div>

      </div>

    </div>
  );
}
