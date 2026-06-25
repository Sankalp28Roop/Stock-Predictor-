import React, { useEffect, useState, useRef } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerTapeProps {
  activeTicker: string;
  activePrice: number;
  activeChange: number;
  activePct: number;
  connected: boolean;
}

export function TickerTape({ activeTicker, activePrice, activeChange, activePct, connected }: TickerTapeProps) {
  const prevPriceRef = useRef<number>(activePrice);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    if (activePrice !== prevPriceRef.current) {
      const flashType = activePrice > prevPriceRef.current ? "up" : "down";
      setFlash(flashType);
      prevPriceRef.current = activePrice;
      
      const timer = setTimeout(() => setFlash(null), 300);
      return () => clearTimeout(timer);
    }
  }, [activePrice]);

  const items = [
    { symbol: "SPY", name: "S&P 500 Index", price: 520.40, change: 1.15, pct: 0.22, isLive: false },
    { symbol: "QQQ", name: "Nasdaq 100", price: 440.12, change: -1.82, pct: -0.41, isLive: false },
    { symbol: "DIA", name: "Dow Jones Index", price: 390.80, change: 0.48, pct: 0.12, isLive: false },
    { symbol: activeTicker, name: `${activeTicker} Spot (HFT Live)`, price: activePrice, change: activeChange, pct: activePct, isLive: true }
  ];

  // Repeat items for seamless horizontal marquee loop
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#111213] border-b border-[#2E2F33] py-2 overflow-hidden select-none whitespace-nowrap relative flex items-center h-10">
      {/* Live status hub indicator */}
      <div className="absolute left-4 z-20 flex items-center gap-1.5 bg-[#0C0D0D] px-2 py-0.5 border border-[#2E2F33] rounded-full font-mono text-[8px] text-[#A0A0A0]">
        <span className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-[#00E599] animate-pulse" : "bg-[#FF4444]"}`} />
        <span>{connected ? "LIVE FEED" : "OFFLINE"}</span>
      </div>

      {/* Visual left/right marquee masking */}
      <div className="absolute left-20 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0C0D0D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0C0D0D] to-transparent z-10 pointer-events-none" />

      {/* Horizontal marquee container */}
      <div className="flex animate-[marquee_20s_linear_infinite] gap-10 pl-24">
        {repeatedItems.map((item, idx) => {
          const isUp = item.change >= 0;
          const isLiveItem = item.isLive;
          
          return (
            <div 
              key={`${item.symbol}-${idx}`} 
              className={`inline-flex items-center gap-2 font-mono text-[10px] tracking-wide px-2 py-0.5 rounded transition-all duration-300 ${
                isLiveItem && flash === "up" ? "bg-[#00E599]/20 text-[#00E599] font-bold scale-105" :
                isLiveItem && flash === "down" ? "bg-[#FF4444]/20 text-[#FF4444] font-bold scale-105" :
                "text-[#EDEDED]"
              }`}
            >
              <span className={`font-bold ${isLiveItem ? "text-[#00E599]" : "text-[#EDEDED]"}`}>{item.symbol}</span>
              <span className="text-[#6B6B6B] text-[8px]">{item.name}</span>
              <span className="font-bold font-variant-numeric-tabular-nums">${item.price.toFixed(2)}</span>
              <span className={`inline-flex items-center gap-0.5 font-bold ${isUp ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                {isUp ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                {isUp ? "+" : ""}{item.pct.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-25%);
          }
        }
      `}</style>
    </div>
  );
}
