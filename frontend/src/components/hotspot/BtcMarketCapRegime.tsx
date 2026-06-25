"use client";

import React, { useState, useMemo } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { HelpCircle, Landmark, ShieldAlert, Award, Star, TrendingUp } from "lucide-react";

interface CapDataPoint {
  date: string;
  cap: number; // in billions USD
}

export function BtcMarketCapRegime() {
  const [selectedScope, setSelectedScope] = useState<"24H" | "7D" | "1M" | "3M" | "6M" | "YTD" | "1Y" | "3Y" | "5Y" | "ALL">("ALL");

  const telemetry = {
    totalMarketCap: "$2.42T",
    totalMarketCapChange: -2.81,
    btcMarketCap: "$1.43T",
    btcMarketCapChange: -3.75,
    btcDominance: "59%"
  };

  // Historic events that shaped market cap timeline matching Screenshot 2
  const timelineEvents = [
    { title: "First Bitcoin halving", date: "Nov 28, 2012", desc: "Block rewards drop from 50 to 25 BTC, initiating structural asset supply bounds.", icon: Award, color: "text-[#00E599] border-[#00E599]/30 bg-[#00E599]/10" },
    { title: "Mt. Gox suspends Bitcoin withdrawals", date: "Feb 7, 2014", desc: "The top exchange collapses after losing 850,000 BTC to cyber hacks.", icon: ShieldAlert, color: "text-red-400 border-red-500/30 bg-red-500/10" },
    { title: "The DAO gets hacked", date: "Jun 17, 2016", desc: "Ethereum smart contract vulnerability leads to a massive 3.6M ETH drain and hard fork.", icon: ShieldAlert, color: "text-red-400 border-red-500/30 bg-red-500/10" },
    { title: "Second Bitcoin halving", date: "Jul 9, 2016", desc: "Block rewards decrease to 12.5 BTC, further contracting supply pipelines.", icon: Award, color: "text-[#00E599] border-[#00E599]/30 bg-[#00E599]/10" },
    { title: "Bitcoin Cash hard fork", date: "Aug 1, 2017", desc: "Scalability disputes trigger a chain fork, expanding block sizes to 8MB.", icon: Landmark, color: "text-[#0EA5E9] border-sky-500/30 bg-sky-500/10" },
    { title: "Third Bitcoin halving", date: "May 11, 2020", desc: "Rewards decrease to 6.25 BTC amidst global macro liquidity expansions.", icon: Award, color: "text-[#00E599] border-[#00E599]/30 bg-[#00E599]/10" },
    { title: "PayPal announces it will offer crypto to its customers", date: "Oct 21, 2020", desc: "PayPal unlocks retail payment gateway doors for major cryptos.", icon: Star, color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" },
    { title: "Tesla invests in Bitcoin", date: "Feb 8, 2021", desc: "Tesla records a massive $1.5B balance sheet asset allocation into Bitcoin.", icon: TrendingUp, color: "text-[#00E599] border-[#00E599]/30 bg-[#00E599]/10" },
    { title: "Ethereum transitions to Proof-of-Stake", date: "Sep 15, 2022", desc: "Consensus shifts to PoS in the 'Merge', slashing energy use by 99.95%.", icon: Landmark, color: "text-[#0EA5E9] border-sky-500/30 bg-sky-500/10" },
    { title: "UST stablecoin loses its peg, leading to Terra ecosystem collapse", date: "May 9, 2022", desc: "Algorithmic stablecoin peg drops, erasing $40B in active ecosystem capital.", icon: ShieldAlert, color: "text-red-400 border-red-500/30 bg-red-500/10" },
    { title: "FTX halts withdrawals", date: "Nov 8, 2022", desc: "Cascading liquidity deficits trigger rapid international bankruptcy filings.", icon: ShieldAlert, color: "text-red-400 border-red-500/30 bg-red-500/10" },
    { title: "Spot Bitcoin ETFs approved by the U.S. Securities and Exchange Commission (SEC)", date: "Jan 10, 2024", desc: "SEC spots product approvals, opening gateways to trillions in traditional pools.", icon: Landmark, color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" },
    { title: "Fourth Bitcoin halving", date: "Apr 19, 2024", desc: "Block reward drops to 3.125 BTC, tightening long-term stock-to-flow models.", icon: Award, color: "text-[#00E599] border-[#00E599]/30 bg-[#00E599]/10" }
  ];

  // Pre-seed a highly realistic dynamic Bitcoin market cap timeline (Screenshot 2 curve)
  const fullCapDataset = useMemo(() => {
    const data: CapDataPoint[] = [];
    const baseDate = new Date("2026-06-02");
    const totalDays = 5478; // 15 years
    
    // Seed standard caps
    for (let i = totalDays; i >= 0; i -= 20) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() - i);
      const year = date.getFullYear();
      
      let capVal = 0.05; // early days cap in billions
      
      if (year === 2013) {
        capVal = 0.8 + Math.random() * 0.5;
      } else if (year === 2014) {
        capVal = 6.2 + Math.random() * 2.0;
      } else if (year === 2015) {
        capVal = 5.5 + Math.random() * 1.5;
      } else if (year === 2016) {
        capVal = 10.2 + Math.random() * 4.0;
      } else if (year === 2017) {
        capVal = 120.0 + Math.sin(i / 10) * 80 + Math.random() * 30;
      } else if (year === 2018) {
        capVal = 110.0 + Math.random() * 40;
      } else if (year === 2019) {
        capVal = 160.0 + Math.random() * 30;
      } else if (year === 2020) {
        capVal = 320.0 + Math.random() * 90;
      } else if (year === 2021) {
        // Peak of 2021 (exceeded $1.2T)
        capVal = 980.0 + Math.sin(i / 8) * 220 + Math.random() * 90;
      } else if (year === 2022) {
        capVal = 420.0 + Math.random() * 120;
      } else if (year === 2023) {
        capVal = 580.0 + Math.random() * 140;
      } else if (year === 2024) {
        // Peak of 2024 (exceeded $1.4T)
        capVal = 1280.0 + Math.sin(i / 10) * 180 + Math.random() * 100;
      } else if (year === 2025) {
        capVal = 1480.0 + Math.random() * 90;
      } else if (year === 2026) {
        capVal = 1430.0 + (Math.random() - 0.5) * 50;
      } else if (year < 2013) {
        capVal = 0.05 + Math.random() * 0.1;
      }

      data.push({
        date: `${year}`,
        cap: Math.max(0.01, Number(capVal.toFixed(2)))
      });
    }
    return data;
  }, []);

  const filteredData = useMemo(() => {
    const len = fullCapDataset.length;
    switch (selectedScope) {
      case "24H":
        return fullCapDataset.slice(len - 3);
      case "7D":
        return fullCapDataset.slice(len - 7);
      case "1M":
        return fullCapDataset.slice(len - 15);
      case "3M":
        return fullCapDataset.slice(len - 30);
      case "6M":
        return fullCapDataset.slice(len - 60);
      case "YTD":
        return fullCapDataset.slice(len - 50);
      case "1Y":
        return fullCapDataset.slice(len - 100);
      case "3Y":
        return fullCapDataset.slice(len - 200);
      case "5Y":
        return fullCapDataset.slice(len - 300);
      case "ALL":
      default:
        return fullCapDataset;
    }
  }, [fullCapDataset, selectedScope]);

  return (
    <div className="flex flex-col gap-8 animate-[fadeIn_0.3s_ease-out]">
      
      {/* SECTION 1: BITCOIN REGIME CAP AREA CHART */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-4 font-mono select-none">
        
        <div className="border-b border-[#2E2F33]/55 pb-4">
          <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
            Bitcoin Market Cap
          </h2>
          <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
            Track the Bitcoin market cap and compare it with other asset classes
          </p>
        </div>

        {/* Telemetry indices dashboard row */}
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
              Bitcoin Dominance <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
            </span>
            <span className="text-lg font-extrabold text-[#00E599] mt-1.5">
              {telemetry.btcDominance}
            </span>
          </div>

        </div>

        {/* Cap Curve Area Chart */}
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="btcCapGrad" x1="0" y1="0" x2="0" y2="1">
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
                tickFormatter={(val) => val >= 1000 ? `$${(val/1000).toFixed(1)}T` : `$${val}B`}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
                labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                formatter={(val: any) => [`$${val >= 1000 ? `${(val/1000).toFixed(2)}T` : `${val}B`}`, "Market Capitalization"]}
              />
              <Area type="monotone" dataKey="cap" stroke="#3B82F6" strokeWidth={2.2} fillOpacity={1} fill="url(#btcCapGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Dynamic scope switcher tags selection */}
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

        {/* Subtitle summary metrics block */}
        <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none">
          The Bitcoin market cap is a way of measuring the value of all BTC coins in circulation. The market cap of Bitcoin is currently <strong className="text-[#EDEDED] font-mono">$1.43T</strong> following a <span className="text-red-500 font-bold">-3.75%</span> decrease in the last 24 hours.
        </div>

      </div>

      {/* SECTION 2: EVENTS THAT SHAPED BITCOIN MARKET CAP TIMELINE */}
      <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-5 font-mono select-none">
        
        <div className="border-b border-[#2E2F33]/55 pb-3">
          <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
            ◇ Events that shaped the Bitcoin market cap
          </h3>
        </div>

        {/* Detail descriptions below list header */}
        <div className="text-[10px] text-[#6B6B6B] font-sans leading-relaxed flex flex-col gap-2.5">
          <p>
            The BTC market cap has seen big fluctuations over time. For example, the market cap of Bitcoin was lower than $1 billion at certain points in 2013, and surpassed $1 trillion less than a decade later, in February 2021.
          </p>
          <p>
            There have been a number of important events throughout the history of Bitcoin that have influenced the BTC price, and consequently the BTC market cap. Let's take a look at some of the most notable events that have shaped the Bitcoin market cap.
          </p>
        </div>

        {/* Interactive Vertical Timeline log sheet with tracking lines */}
        <div className="relative pl-6 border-l-2 border-[#2E2F33]/85 flex flex-col gap-6 mt-4 select-none ml-2">
          {timelineEvents.map((evt, idx) => {
            const EvtIcon = evt.icon;
            return (
              <div key={idx} className="relative group transition duration-300">
                
                {/* Timeline indicator node dot */}
                <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-[#0C0D0D] border-2 border-[#2E2F33] group-hover:border-[#00E599] group-hover:shadow-[0_0_8px_#00E599] transition duration-300 flex items-center justify-center shrink-0">
                  <span className="h-1.5 w-1.5 bg-[#00E599] rounded-full opacity-0 group-hover:opacity-100 transition" />
                </span>

                {/* Event Card Panel details */}
                <div className="bg-[#0C0D0D]/55 border border-[#2E2F33]/45 p-4 rounded-xl flex items-start gap-3.5 group-hover:border-[#00E599]/30 transition duration-300">
                  <div className={`p-2.5 rounded-lg border ${evt.color} shrink-0 mt-0.5`}>
                    <EvtIcon className="h-4 w-4" />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#2E2F33]/30 pb-1.5">
                      <h4 className="text-[10px] font-black text-[#EDEDED] uppercase tracking-wider group-hover:text-[#00E599] transition">
                        {evt.title}
                      </h4>
                      <span className="text-[8.5px] text-[#A0A0A0] font-sans font-bold bg-[#1A1B1E] border border-[#2E2F33]/45 px-2 py-0.5 rounded self-start sm:self-auto">
                        {evt.date}
                      </span>
                    </div>
                    <p className="text-[9.5px] text-[#6B6B6B] leading-relaxed mt-1.5 font-sans">
                      {evt.desc}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Double summary description at the bottom (Screenshot 2 bottom) */}
        <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none">
          The BTC market cap has seen big fluctuations over time. For example, the market cap of Bitcoin was lower than $1 billion at certain points in 2013, and surpassed $1 trillion less than a decade later, in February 2021.
        </div>

      </div>

    </div>
  );
}
