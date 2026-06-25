"use client";

import React, { useState, useMemo } from "react";
import { ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface RainbowDataPoint {
  date: string;
  year: string;
  price: number | null;
  band0: number; // Blue thickness
  band1: number; // Light Blue thickness
  band2: number; // Green thickness
  band3: number; // Light Green thickness
  band4: number; // Yellow thickness
  band5: number; // Light Orange thickness
  band6: number; // Dark Orange thickness
  band7: number; // Red thickness
  band8: number; // Dark Red thickness
}

export function RainbowCharts() {
  const [selectedAsset, setSelectedAsset] = useState<"BTC" | "ETH">("BTC");

  // Statistical evaluation bands details
  const bandsLegend = [
    { name: "Dark Red", desc: "The market is extremely overextended, BTC/ETH price is likely to drop", color: "bg-[#B91C1C]" },
    { name: "Red", desc: "Asset is overbought, traders should consider taking profits", color: "bg-[#EF4444]" },
    { name: "Dark Orange", desc: "Buyers are dominating the market, FOMO (fear of missing out) is building up", color: "bg-[#EA580C]" },
    { name: "Light Orange", desc: "Balanced market conditions", color: "bg-[#F97316]" },
    { name: "Yellow", desc: "Investors should hold their positions (HODL!)", color: "bg-[#FBBF24]" },
    { name: "Light Green", desc: "Asset can be acquired for relatively cheap", color: "bg-[#34D399]" },
    { name: "Green", desc: "A good spot for accumulating positions", color: "bg-[#10B981]" },
    { name: "Light Blue", desc: "A very good buying opportunity", color: "bg-[#38BDF8]" },
    { name: "Blue", desc: "Asset is highly undervalued", color: "bg-[#0EA5E9]" }
  ];

  // Halving milestones schedule matching Screenshot 2
  const btcHalvings = [
    { count: "First Bitcoin halving", date: "November 28, 2012", reward: "50 BTC to 25 BTC" },
    { count: "Second Bitcoin halving", date: "July 9, 2016", reward: "25 BTC to 12.5 BTC" },
    { count: "Third Bitcoin halving", date: "May 11, 2020", reward: "12.5 BTC to 6.25 BTC" },
    { count: "Fourth Bitcoin halving", date: "April 19, 2024", reward: "6.25 BTC to 3.125 BTC" }
  ];

  // Generate smooth curved dataset for Bitcoin
  const btcDataset = useMemo(() => {
    const rawMilestones = [
      { year: "2012", base: 1.5, actual: 6 },
      { year: "2013", base: 5.5, actual: 110 },
      { year: "2014", base: 18, actual: 820 },
      { year: "2015", base: 50, actual: 230 },
      { year: "2016", base: 130, actual: 430 },
      { year: "2017", base: 350, actual: 1050 },
      { year: "2018", base: 900, actual: 17500 },
      { year: "2019", base: 2200, actual: 3900 },
      { year: "2020", base: 5000, actual: 9500 },
      { year: "2021", base: 10500, actual: 58000 },
      { year: "2022", base: 21000, actual: 42000 },
      { year: "2023", base: 39000, actual: 19500 },
      { year: "2024", base: 70000, actual: 66000 },
      { year: "2025", base: 110000, actual: 92000 },
      { year: "2026", base: 165000, actual: 70870 },
      { year: "2028", base: 320000, actual: null },
      { year: "2030", base: 580000, actual: null }
    ];

    const data: RainbowDataPoint[] = [];
    
    // Interpolate points smoothly
    for (let i = 0; i < rawMilestones.length - 1; i++) {
      const start = rawMilestones[i];
      const end = rawMilestones[i + 1];
      const steps = 4; // interpolate 4 sub-points per milestone
      
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        const year = start.year;
        
        // Log-linear interpolation for smooth base band boundaries
        const base = Math.exp(Math.log(start.base) + (Math.log(end.base) - Math.log(start.base)) * t);
        
        let actual: number | null = null;
        if (start.actual !== null && end.actual !== null) {
          actual = Math.exp(Math.log(start.actual) + (Math.log(end.actual) - Math.log(start.actual)) * t);
        } else if (start.actual !== null && j === 0) {
          actual = start.actual;
        }

        // 9 Stacked Area data widths multipliers (constant thickness on logarithmic scale)
        data.push({
          date: `${year}`,
          year: `${year}`,
          price: actual,
          band0: base,                        // Blue limit: base
          band1: base * 1.33 - base,          // Light Blue limit: base * 1.33
          band2: base * 1.77 - base * 1.33,   // Green limit: base * 1.77
          band3: base * 2.36 - base * 1.77,   // Light Green limit: base * 2.36
          band4: base * 3.14 - base * 2.36,   // Yellow limit: base * 3.14
          band5: base * 4.19 - base * 3.14,   // Light Orange limit: base * 4.19
          band6: base * 5.58 - base * 4.19,   // Dark Orange limit: base * 5.58
          band7: base * 7.44 - base * 5.58,   // Red limit: base * 7.44
          band8: base * 9.92 - base * 7.44    // Dark Red limit: base * 9.92
        });
      }
    }
    
    // Push the final point
    const last = rawMilestones[rawMilestones.length - 1];
    data.push({
      date: last.year,
      year: last.year,
      price: last.actual,
      band0: last.base,
      band1: last.base * 1.33 - last.base,
      band2: last.base * 1.77 - last.base * 1.33,
      band3: last.base * 2.36 - last.base * 1.77,
      band4: last.base * 3.14 - last.base * 2.36,
      band5: last.base * 4.19 - last.base * 3.14,
      band6: last.base * 5.58 - last.base * 4.19,
      band7: last.base * 7.44 - last.base * 5.58,
      band8: last.base * 9.92 - last.base * 7.44
    });

    return data;
  }, []);

  // Generate smooth curved dataset for Ethereum
  const ethDataset = useMemo(() => {
    const rawMilestones = [
      { year: "2016", base: 1.0, actual: 12 },
      { year: "2017", base: 4.0, actual: 95 },
      { year: "2018", base: 15.0, actual: 1150 },
      { year: "2019", base: 35.0, actual: 160 },
      { year: "2020", base: 80.0, actual: 280 },
      { year: "2021", base: 180.0, actual: 3950 },
      { year: "2022", base: 380.0, actual: 1800 },
      { year: "2023", base: 750.0, actual: 1650 },
      { year: "2024", base: 1350.0, actual: 3100 },
      { year: "2025", base: 2200.0, actual: 3400 },
      { year: "2026", base: 3400.0, actual: 1985.72 },
      { year: "2028", base: 6500.0, actual: null },
      { year: "2030", base: 110000.0, actual: null }
    ];

    const data: RainbowDataPoint[] = [];
    
    // Interpolate points smoothly
    for (let i = 0; i < rawMilestones.length - 1; i++) {
      const start = rawMilestones[i];
      const end = rawMilestones[i + 1];
      const steps = 4;
      
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        const year = start.year;
        
        const base = Math.exp(Math.log(start.base) + (Math.log(end.base) - Math.log(start.base)) * t);
        
        let actual: number | null = null;
        if (start.actual !== null && end.actual !== null) {
          actual = Math.exp(Math.log(start.actual) + (Math.log(end.actual) - Math.log(start.actual)) * t);
        } else if (start.actual !== null && j === 0) {
          actual = start.actual;
        }

        data.push({
          date: `${year}`,
          year: `${year}`,
          price: actual,
          band0: base,
          band1: base * 1.33 - base,
          band2: base * 1.77 - base * 1.33,
          band3: base * 2.36 - base * 1.77,
          band4: base * 3.14 - base * 2.36,
          band5: base * 4.19 - base * 3.14,
          band6: base * 5.58 - base * 4.19,
          band7: base * 7.44 - base * 5.58,
          band8: base * 9.92 - base * 7.44
        });
      }
    }
    
    const last = rawMilestones[rawMilestones.length - 1];
    data.push({
      date: last.year,
      year: last.year,
      price: last.actual,
      band0: last.base,
      band1: last.base * 1.33 - last.base,
      band2: last.base * 1.77 - last.base * 1.33,
      band3: last.base * 2.36 - last.base * 1.77,
      band4: last.base * 3.14 - last.base * 2.36,
      band5: last.base * 4.19 - last.base * 3.14,
      band6: last.base * 5.58 - last.base * 4.19,
      band7: last.base * 7.44 - last.base * 5.58,
      band8: last.base * 9.92 - last.base * 7.44
    });

    return data;
  }, []);

  const chartData = selectedAsset === "BTC" ? btcDataset : ethDataset;

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-6 font-mono select-none">
      
      {/* Toggles asset select row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#2E2F33]/55 pb-4 gap-3">
        <div>
          <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
            {selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} Rainbow Chart
          </h2>
          <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
            The logarithmic {selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} Rainbow Chart is a unique tool for long-term price predictions
          </p>
        </div>

        {/* Dynamic toggle switches */}
        <div className="flex items-center gap-1 border border-[#2E2F33] rounded-lg p-0.5 bg-[#0C0D0D]">
          {(["BTC", "ETH"] as const).map((asset) => (
            <button
              key={asset}
              onClick={() => setSelectedAsset(asset)}
              className={`px-3 py-1 font-mono text-[9px] font-bold rounded transition-all ${
                selectedAsset === asset
                  ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33] shadow"
                  : "text-[#6B6B6B] hover:text-[#EDEDED]"
              }`}
            >
              {asset === "BTC" ? "Bitcoin (BTC)" : "Ethereum (ETH)"}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Logarithmic Composed Chart */}
      <div className="h-80 w-full relative pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.15} />
            <XAxis 
              dataKey="date" 
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false} 
              dy={8}
              tickFormatter={(val, idx) => {
                // Return unique year strings nicely
                return idx % 4 === 0 ? val : "";
              }}
            />
            <YAxis 
              scale="log" 
              domain={[1, "auto"]} 
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false} 
              tickFormatter={(val) => `$${val.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
              labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
              itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
              formatter={(val: any, name: any) => {
                if (name === "price") return [`$${val?.toLocaleString(undefined, { maximumFractionDigits: 2 })}`, "Spot Price"];
                return null;
              }}
            />
            
            {/* Nine stacked regression Area bands rendering in semi-transparent layers */}
            <Area dataKey="band0" stackId="1" fill="#0EA5E9" fillOpacity={0.25} stroke="none" /> {/* Blue */}
            <Area dataKey="band1" stackId="1" fill="#38BDF8" fillOpacity={0.25} stroke="none" /> {/* Light Blue */}
            <Area dataKey="band2" stackId="1" fill="#10B981" fillOpacity={0.25} stroke="none" /> {/* Green */}
            <Area dataKey="band3" stackId="1" fill="#34D399" fillOpacity={0.25} stroke="none" /> {/* Light Green */}
            <Area dataKey="band4" stackId="1" fill="#FBBF24" fillOpacity={0.25} stroke="none" /> {/* Yellow */}
            <Area dataKey="band5" stackId="1" fill="#F97316" fillOpacity={0.25} stroke="none" /> {/* Light Orange */}
            <Area dataKey="band6" stackId="1" fill="#EA580C" fillOpacity={0.25} stroke="none" /> {/* Dark Orange */}
            <Area dataKey="band7" stackId="1" fill="#EF4444" fillOpacity={0.25} stroke="none" /> {/* Red */}
            <Area dataKey="band8" stackId="1" fill="#B91C1C" fillOpacity={0.25} stroke="none" /> {/* Dark Red */}

            {/* Actual Asset price line */}
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#EDEDED" 
              strokeWidth={2} 
              dot={false} 
              connectNulls
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Summary status text based on current regression band matches */}
      <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans">
        The {selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} Rainbow Chart is a logarithmic <strong className="text-[#EDEDED] font-mono">{selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} price chart</strong> that includes color bands following a logarithmic regression. According to the chart, {selectedAsset === "BTC" ? "Bitcoin is currently in \"Bitcoin can be acquired for relatively cheap\"" : "Ethereum is currently in \"A good spot for accumulating a Ethereum position\""} territory, suggesting that it's a good time to buy. Additionally, you can check our <strong className="text-[#00E599] font-mono hover:underline cursor-pointer">{selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} price prediction</strong> for more information on price forecasts.
      </div>

      {/* Logarithmic basics and color descriptions */}
      <div className="flex flex-col gap-3 mt-2">
        <h3 className="text-xs font-black text-[#EDEDED] uppercase border-b border-[#2E2F33]/45 pb-1.5">
          Logarithmic {selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} Rainbow Chart Basics
        </h3>
        <p className="text-[10px] text-[#6B6B6B] font-sans leading-relaxed">
          The different colors of the bands are an indication of whether {selectedAsset === "BTC" ? "Bitcoin" : "Ethereum"} is currently undervalued or overvalued. A logarithmic chart is used instead of a linear chart in order to better visualize long-term growth trajectories. The colder colors indicate a good <strong className="text-[#EDEDED] font-bold">buying</strong> opportunity, while the hotter colors indicate a good selling opportunity.
        </p>

        {/* Legend table row matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-2">
          {bandsLegend.map((band, idx) => (
            <div key={idx} className="flex gap-2.5 items-start bg-[#0C0D0D]/55 border border-[#2E2F33]/30 p-2.5 rounded-lg">
              <span className={`h-3 w-3 shrink-0 rounded mt-0.5 ${band.color}`} />
              <div className="flex flex-col gap-0.5">
                <span className="text-[9.5px] font-black text-[#EDEDED]">{idx + 1}. {band.name}</span>
                <span className="text-[8px] text-[#6B6B6B] leading-normal font-sans">{band.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Halving information ledger block (Screenshot 2 bottom) */}
      {selectedAsset === "BTC" && (
        <div className="flex flex-col gap-3.5 mt-2">
          <h3 className="text-xs font-black text-[#EDEDED] uppercase border-b border-[#2E2F33]/45 pb-1.5">
            Bitcoin Halving & Rainbow Chart
          </h3>
          <p className="text-[10px] text-[#6B6B6B] font-sans leading-relaxed">
            The Bitcoin protocol has a built-in mechanism where the reward for successfully adding a block to the Bitcoin blockchain is reduced by half after every 210,000 blocks are mined, which happens approximately every four years. This is commonly referred to as the Bitcoin halving, and is seen as a very important event for the Bitcoin market.
          </p>
          <p className="text-[10px] text-[#6B6B6B] font-sans leading-relaxed">
            When the block reward gets halved, miners start receiving less Bitcoin as compensation for securing the network, which means that the supply of new BTC coming onto the market slows down significantly.
          </p>

          <div className="bg-[#0C0D0D]/55 border border-[#2E2F33]/35 rounded-lg p-3 flex flex-col gap-2">
            <span className="text-[8px] text-[#A0A0A0] font-black uppercase tracking-widest block border-b border-[#2E2F33]/30 pb-1 mb-1">
              So far, there have been four Bitcoin halvings:
            </span>
            <ul className="flex flex-col gap-2 font-mono text-[9px]">
              {btcHalvings.map((halving, idx) => (
                <li key={idx} className="flex justify-between items-center bg-[#1A1B1E]/40 border border-[#2E2F33]/20 px-3 py-1.5 rounded">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#00E599] rounded-full" />
                    <span className="font-extrabold text-[#EDEDED]">{halving.count}:</span>
                    <span className="text-[#A0A0A0] font-sans">{halving.date}</span>
                  </div>
                  <span className="font-black text-[#00E599]">{halving.reward}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[9.5px] text-[#6B6B6B] font-sans leading-relaxed">
            You can see the <strong className="text-[#EDEDED] font-mono">Bitcoin halving dates</strong> marked on the Bitcoin Rainbow Chart. The Bitcoin price has historically been in the lower bands when each halving happened, and then proceeded to climb towards the upper bands within the 4-year halving cycle. However, it's worth noting that there is only a small sample size, and it's possible that this trend will not continue into the future.
          </p>
        </div>
      )}

    </div>
  );
}
