"use client";

import React, { useState, useEffect } from "react";
import { Flame, TrendingUp, AlertCircle, ChevronRight, X, ChevronUp, ChevronDown, Move } from "lucide-react";

export function StickyFooterTracker() {
  const [mounted, setMounted] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [layoutPosition, setLayoutPosition] = useState<"fixed-bottom" | "fixed-top" | "relative">("fixed-bottom");

  useEffect(() => {
    setMounted(true);
    const cachedHidden = localStorage.getItem("is_footer_hidden");
    if (cachedHidden === "true") {
      setIsHidden(true);
    }
    const cachedPos = localStorage.getItem("footer_layout_position");
    if (cachedPos === "fixed-bottom" || cachedPos === "fixed-top" || cachedPos === "relative") {
      setLayoutPosition(cachedPos);
    }

    const handleRestore = () => {
      setIsHidden(false);
    };
    window.addEventListener("restore-sticky-footer", handleRestore);

    return () => {
      window.removeEventListener("restore-sticky-footer", handleRestore);
    };
  }, []);

  const updatePosition = (pos: "fixed-bottom" | "fixed-top" | "relative") => {
    setLayoutPosition(pos);
    localStorage.setItem("footer_layout_position", pos);
  };

  const handlePositionToggle = () => {
    if (layoutPosition === "fixed-bottom") {
      updatePosition("fixed-top");
    } else if (layoutPosition === "fixed-top") {
      updatePosition("fixed-bottom");
    } else {
      updatePosition("fixed-bottom");
    }
  };

  const handleDismiss = () => {
    setIsHidden(true);
    localStorage.setItem("is_footer_hidden", "true");
    window.dispatchEvent(new Event("sticky-footer-hidden"));
  };

  if (!mounted) {
    return null;
  }

  if (isHidden) {
    return (
      <button
        onClick={() => {
          setIsHidden(false);
          localStorage.removeItem("is_footer_hidden");
        }}
        className="fixed bottom-4 right-4 z-[999] flex items-center gap-2 px-3.5 py-2 bg-[#1A1B1E] border border-[#2E2F33] hover:border-[#00E599] rounded-full text-xs font-mono font-semibold text-[#00E599] shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer"
        title="Show Market Tracker"
        type="button"
      >
        <ChevronUp className="h-4 w-4 text-[#00E599] group-hover:-translate-y-0.5 transition-transform duration-300" />
        <span>Show Market Tracker</span>
      </button>
    );
  }

  const trendingAssets = [
    { rank: 1, symbol: "BTC", name: "Bitcoin", value: "-0.95%", isPositive: false },
    { rank: 2, symbol: "SOL", name: "Solana", value: "-1.29%", isPositive: false },
    { rank: 3, symbol: "XLM", name: "Stellar", value: "12.21%", isPositive: true },
  ];

  const gainerAssets = [
    { rank: 1, symbol: "STG", name: "Stargate Finance", value: "32.76%", isPositive: true },
    { rank: 2, symbol: "HOME", name: "DeFi.app", value: "31.92%", isPositive: true },
    { rank: 3, symbol: "ARRR", name: "Pirate Chain", value: "30.23%", isPositive: true },
  ];

  const undervaluedAssets = [
    { rank: 1, symbol: "PAXG", name: "PAX Gold", value: "Overbought", isPositive: false, status: "overbought" },
    { rank: 2, symbol: "SIS", name: "Symbiosis", value: "Undervalued", isPositive: true, status: "undervalued" },
    { rank: 3, symbol: "BCH", name: "Bitcoin Cash", value: "Undervalued", isPositive: true, status: "undervalued" },
  ];

  // Resolve styles based on current layout state
  let positionClasses = "";
  if (layoutPosition === "fixed-bottom") {
    positionClasses = "fixed bottom-0 left-0 w-full z-[990] border-t shadow-[0_-4px_20px_rgba(0,0,0,0.5)]";
  } else if (layoutPosition === "fixed-top") {
    positionClasses = "fixed top-[52px] left-0 w-full z-[990] border-b shadow-[0_4px_20px_rgba(0,0,0,0.5)]";
  } else {
    positionClasses = "relative w-full border-t mt-8 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]";
  }

  return (
    <footer className={`bg-[#1A1B1E] border-[#2E2F33] px-6 py-4 select-none font-sans transition-all duration-300 ${positionClasses}`}>
      
      {/* Structural Dismiss Toggle (×) in upper-right corner of entire footer module */}
      <button 
        onClick={handleDismiss} 
        className="absolute top-2.5 right-3 text-[#6B6B6B] hover:text-[#FF4444] transition flex items-center justify-center cursor-pointer z-50 rounded-lg hover:bg-[#0C0D0D]/40"
        style={{ width: "44px", height: "44px" }}
        aria-label="Dismiss footer"
        type="button"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pr-6">
        
        {/* Column 1: Trending Card */}
        <div className="relative border border-[#2E2F33] bg-[#0C0D0D]/60 rounded-xl p-4 pb-14 flex flex-col gap-3 group hover:border-[#00E599]/30 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-[#2E2F33]/60 pb-2 mb-1">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#FF4444] animate-pulse" />
              <span className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
                Trending
              </span>
            </div>
            
            {/* Position Action Link Controls adjacent to line link */}
            <div className="flex items-center gap-1.5">
              <a href="#trending" className="flex items-center gap-0.5 text-[9px] font-mono font-semibold text-[#00E599] hover:underline pr-1 border-r border-[#2E2F33]">
                Most Popular <ChevronRight className="h-3 w-3" />
              </a>
              
              {/* Reposition action button - 13px Inter font weights */}
              <button
                onClick={handlePositionToggle}
                className="text-[13px] font-sans font-medium text-[#00E599] hover:text-[#00B87A] transition flex items-center justify-center px-1 rounded hover:bg-[#1A1B1E]/60"
                style={{ minWidth: "44px", minHeight: "44px" }}
                title={layoutPosition === "fixed-bottom" ? "Move to Header" : "Move to Bottom"}
                type="button"
              >
                {layoutPosition === "fixed-bottom" ? "Move Up ↑" : "Move Down ↓"}
              </button>

              {/* Snap Flow action button */}
              {layoutPosition !== "relative" && (
                <>
                  <span className="text-[#2E2F33] text-[9px] select-none">|</span>
                  <button
                    onClick={() => updatePosition("relative")}
                    className="text-[13px] font-sans font-medium text-[#0EA5E9] hover:text-[#38BDF8] transition flex items-center justify-center px-1 rounded hover:bg-[#1A1B1E]/60"
                    style={{ minWidth: "44px", minHeight: "44px" }}
                    title="Snap to page scroll flow"
                    type="button"
                  >
                    Snap Flow ↴
                  </button>
                </>
              )}

              {/* Pin option if currently relative */}
              {layoutPosition === "relative" && (
                <>
                  <span className="text-[#2E2F33] text-[9px] select-none">|</span>
                  <button
                    onClick={() => updatePosition("fixed-bottom")}
                    className="text-[13px] font-sans font-medium text-[#0EA5E9] hover:text-[#38BDF8] transition flex items-center justify-center px-1 rounded hover:bg-[#1A1B1E]/60"
                    style={{ minWidth: "44px", minHeight: "44px" }}
                    title="Pin to bottom of screen"
                    type="button"
                  >
                    Pin Bottom ⤓
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[10px]">
            {trendingAssets.map((asset) => (
              <div key={asset.rank} className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#6B6B6B] text-[9px]">{asset.rank}</span>
                  <span className="font-bold text-[#EDEDED]">{asset.symbol}</span>
                  <span className="text-[#6B6B6B] font-sans text-[9px] truncate max-w-[80px]">{asset.name}</span>
                </div>
                <span className={asset.isPositive ? "text-[#00E599] font-bold" : "text-[#FF4444] font-bold"}>
                  {asset.value}
                </span>
              </div>
            ))}
          </div>

          {/* Centered CTA Button Pinned at Bottom */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center">
            <button className="px-4 py-1.5 rounded bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider hover:bg-[#00B87A] transition active:scale-95 shadow-[0_0_10px_rgba(0,229,153,0.2)]">
              Buy Trending Coins
            </button>
          </div>
        </div>

        {/* Column 2: Gainers Card */}
        <div className="relative border border-[#2E2F33] bg-[#0C0D0D]/60 rounded-xl p-4 pb-14 flex flex-col gap-3 group hover:border-[#00E599]/30 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-[#2E2F33]/60 pb-2 mb-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#00E599]" />
              <span className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
                Gainers
              </span>
            </div>
            <a href="#gainers" className="flex items-center gap-0.5 text-[9px] font-mono font-semibold text-[#00E599] hover:underline">
              Best-Performing <ChevronRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[10px]">
            {gainerAssets.map((asset) => (
              <div key={asset.rank} className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#6B6B6B] text-[9px]">{asset.rank}</span>
                  <span className="font-bold text-[#EDEDED]">{asset.symbol}</span>
                  <span className="text-[#6B6B6B] font-sans text-[9px] truncate max-w-[85px]">{asset.name}</span>
                </div>
                <span className="text-[#00E599] font-bold">
                  {asset.value}
                </span>
              </div>
            ))}
          </div>

          {/* Centered CTA Button Pinned at Bottom */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center">
            <button className="px-4 py-1.5 rounded bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider hover:bg-[#00B87A] transition active:scale-95 shadow-[0_0_10px_rgba(0,229,153,0.2)]">
              Buy Top Gainers
            </button>
          </div>
        </div>

        {/* Column 3: Undervalued Card */}
        <div className="relative border border-[#2E2F33] bg-[#0C0D0D]/60 rounded-xl p-4 pb-14 flex flex-col gap-3 group hover:border-[#00E599]/30 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-[#2E2F33]/60 pb-2 mb-1">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-[#0EA5E9]" />
              <span className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
                Undervalued
              </span>
            </div>
            <a href="#undervalued" className="flex items-center gap-0.5 text-[9px] font-mono font-semibold text-[#00E599] hover:underline">
              Discover Opportunity <ChevronRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-col gap-2 font-mono text-[10px]">
            {undervaluedAssets.map((asset) => (
              <div key={asset.rank} className="flex justify-between items-center py-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#6B6B6B] text-[9px]">{asset.rank}</span>
                  <span className="font-bold text-[#EDEDED]">{asset.symbol}</span>
                  <span className="text-[#6B6B6B] font-sans text-[9px] truncate max-w-[85px]">{asset.name}</span>
                </div>
                <span className={asset.status === "undervalued" ? "text-[#00E599] font-bold" : "text-[#FF4444] font-bold"}>
                  {asset.value}
                </span>
              </div>
            ))}
          </div>

          {/* Centered CTA Button Pinned at Bottom */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center">
            <button className="px-4 py-1.5 rounded bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider hover:bg-[#00B87A] transition active:scale-95 shadow-[0_0_10px_rgba(0,229,153,0.2)]">
              Buy Undervalued
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
