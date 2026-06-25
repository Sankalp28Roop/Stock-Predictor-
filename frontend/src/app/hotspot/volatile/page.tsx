"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Activity, Clock, Search, ArrowUpDown } from "lucide-react";
import { volatileCoins } from "../../../components/hotspot/hotspotData";

export default function VolatileHotspotPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"rank" | "symbol" | "change1h" | "change24h" | "volatility" | "marketCap" | "volume24h">("rank");
  const [sortAsc, setSortAsc] = useState(true);

  // Helper utility to parse money/cap strings into numeric representations for strict sorting
  const parseNumericValue = (valStr: string | undefined): number => {
    if (!valStr || valStr === "-") return -1;
    const clean = valStr.replace(/[$,\u202f]/g, "").trim();
    if (clean.toUpperCase().endsWith("T")) {
      return parseFloat(clean.slice(0, -1)) * 1e12;
    }
    if (clean.toUpperCase().endsWith("B")) {
      return parseFloat(clean.slice(0, -1)) * 1e9;
    }
    if (clean.toUpperCase().endsWith("M")) {
      return parseFloat(clean.slice(0, -1)) * 1e6;
    }
    return parseFloat(clean);
  };

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Filter & Sort list
  const filteredAndSortedCoins = useMemo(() => {
    let result = volatileCoins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    result.sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      // Parse string figures to numeric values to allow mathematically correct comparisons
      if (sortField === "marketCap" || sortField === "volume24h") {
        aVal = parseNumericValue(a[sortField]);
        bVal = parseNumericValue(b[sortField]);
      }

      if (aVal < bVal) return sortAsc ? -1 : 1;
      if (aVal > bVal) return sortAsc ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchQuery, sortField, sortAsc]);

  // Color code based on volatility index thresholds
  const getVolatilityLabel = (volVal: number | undefined) => {
    if (!volVal) return { text: "N/A", color: "text-[#A0A0A0]" };
    if (volVal >= 20.0) return { text: "EXTREMELY HIGH RISK", color: "text-red-500 font-extrabold shadow-sm shadow-red-500/10 animate-pulse" };
    if (volVal >= 10.0) return { text: "VERY HIGH RISK", color: "text-orange-500 font-extrabold" };
    if (volVal >= 5.0) return { text: "HIGH RISK", color: "text-yellow-500 font-bold" };
    if (volVal >= 2.0) return { text: "MEDIUM RISK", color: "text-emerald-400 font-semibold" };
    return { text: "LOW RISK", color: "text-[#A0A0A0]" };
  };

  return (
    <div className="min-h-screen bg-[#0C0D0D] text-[#EDEDED] font-sans antialiased selection:bg-red-500/30 pb-20 relative overflow-hidden">
      
      {/* Background Matrix gradient */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,transparent_35%,#0C0D0D_90%)]" />

      {/* Header bar */}
      <header className="h-[56px] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between bg-[#111213]/90 backdrop-blur sticky top-0 z-40 select-none">
        <div className="flex items-center gap-3">
          <Link href="/hotspot" className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0A0A0] hover:text-red-500 transition">
            <ArrowLeft className="h-3.5 w-3.5" /> HOTSPOT OVERVIEW
          </Link>
          <span className="h-4 w-px bg-[#2E2F33]" />
          <h1 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="h-4 w-4 text-red-500 animate-pulse" />
            Most Volatile Crypto Today & Risk Tracker
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#1A1B1E] border border-[#2E2F33] px-2 py-0.5 rounded text-[8px] font-mono text-[#A0A0A0]">
            <Clock className="h-3 w-3 text-red-500" />
            <span>RISK LEVEL: ELEVATED</span>
          </div>
          <span className="h-1.5 w-1.5 bg-red-500 rounded-full animate-ping" />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 mt-8 flex flex-col gap-6">
        
        {/* Banner metadata */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/60 pb-6 gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans tracking-wide text-[#EDEDED] flex items-center gap-2">
              Crypto Volatility Index
            </h2>
            <p className="text-[11px] text-[#6B6B6B] mt-1 max-w-2xl leading-relaxed">
              Track the 200 most volatile cryptocurrencies by using our crypto volatility tracker. These assets are selected based on average price data over a period of 30 days. Higher volatility suggests higher day-trading profit potential but significantly elevated investment risk.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[240px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by symbol or name..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#2E2F33] bg-[#1A1B1E] font-mono text-[10px] text-[#EDEDED] placeholder-[#6B6B6B] focus:border-red-500 focus:outline-none transition"
            />
            <Search className="h-3.5 w-3.5 text-[#6B6B6B] absolute left-2.5 top-2.5" />
          </div>
        </div>

        {/* Data Grid table */}
        <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#111213] border-b border-[#2E2F33] font-mono text-[9px] font-bold text-[#A0A0A0] uppercase tracking-wider select-none">
                  <th 
                    onClick={() => handleSort("rank")}
                    className="py-3.5 px-4 cursor-pointer hover:text-[#EDEDED] transition w-[70px]"
                  >
                    <div className="flex items-center gap-1">
                      # <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("symbol")}
                    className="py-3.5 px-4 cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center gap-1">
                      Name <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("change1h")}
                    className="py-3.5 px-4 text-right cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center justify-end gap-1">
                      1H Change <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("change24h")}
                    className="py-3.5 px-4 text-right cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center justify-end gap-1">
                      24H Change <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("volatility")}
                    className="py-3.5 px-4 text-right cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center justify-end gap-1">
                      Volatility Index <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("marketCap")}
                    className="py-3.5 px-4 text-right cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center justify-end gap-1">
                      Market Cap <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort("volume24h")}
                    className="py-3.5 px-4 text-right cursor-pointer hover:text-[#EDEDED] transition"
                  >
                    <div className="flex items-center justify-end gap-1">
                      24H Volume <ArrowUpDown className="h-3 w-3 shrink-0" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E2F33]/40 font-sans text-xs">
                {filteredAndSortedCoins.length > 0 ? (
                  filteredAndSortedCoins.map((coin, index) => {
                    const is1hPositive = (coin.change1h ?? 0) > 0;
                    const is24hPositive = coin.change24h > 0;
                    const volLabel = getVolatilityLabel(coin.volatility);
                    return (
                      <tr 
                        key={coin.rank} 
                        className="hover:bg-[#0C0D0D]/50 transition duration-150"
                      >
                        <td className="py-3 px-4 font-mono text-[10px] text-[#6B6B6B]">
                          {coin.rank}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono font-bold text-[#EDEDED] text-[11px] tracking-wide">
                              {coin.symbol}
                            </span>
                            <span className="text-[9.5px] text-[#6B6B6B] truncate max-w-[150px] md:max-w-xs">
                              {coin.name}
                            </span>
                          </div>
                        </td>
                        <td className={`py-3 px-4 text-right font-mono font-bold text-[11px] ${is1hPositive ? "text-[#00E599]" : (coin.change1h ?? 0) < 0 ? "text-red-500" : "text-[#A0A0A0]"}`}>
                          {is1hPositive ? "+" : ""}{coin.change1h}%
                        </td>
                        <td className={`py-3 px-4 text-right font-mono font-bold text-[11px] ${is24hPositive ? "text-[#00E599]" : coin.change24h < 0 ? "text-red-500" : "text-[#A0A0A0]"}`}>
                          {is24hPositive ? "+" : ""}{coin.change24h}%
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex flex-col items-end gap-0.5">
                            <span className={`font-mono font-bold text-[11px] ${volLabel.color}`}>
                              {coin.volatility}%
                            </span>
                            <span className="text-[8px] font-mono text-[#6B6B6B] tracking-wider uppercase">
                              {volLabel.text}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[#EDEDED] text-[11px]">
                          {coin.marketCap}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-[#A0A0A0] text-[11px]">
                          {coin.volume24h}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 px-4 text-center font-mono text-[#6B6B6B] text-[10px]">
                      No assets found matching "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Counter summary */}
        <div className="flex justify-between items-center text-[10px] font-mono text-[#6B6B6B] px-1">
          <span>SHOWING {filteredAndSortedCoins.length} OF 200 COINS</span>
          <span className="uppercase text-[9px] tracking-wider text-red-500/70">Dark Neon Analytics Terminal</span>
        </div>
      </main>
    </div>
  );
}
