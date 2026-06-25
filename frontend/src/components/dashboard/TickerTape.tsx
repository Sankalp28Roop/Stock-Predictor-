import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TickerItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  pct: number;
}

interface TickerTapeProps {
  items: TickerItem[];
}

export function TickerTape({ items }: TickerTapeProps) {
  // Double the list to create a seamless infinite scrolling marquee effect
  const doubledItems = [...items, ...items, ...items];

  return (
    <div className="w-full bg-[#111213] border-b border-[#2E2F33] py-2 overflow-hidden select-none whitespace-nowrap relative flex items-center">
      {/* Decorative left/right fade gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0C0D0D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0C0D0D] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex animate-[marquee_25s_linear_infinite] gap-10">
        {doubledItems.map((item, idx) => {
          const isUp = item.change >= 0;
          return (
            <div 
              key={`${item.symbol}-${idx}`} 
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wide"
            >
              <span className="font-bold text-[#EDEDED]">{item.symbol}</span>
              <span className="text-[#A0A0A0] text-[9px]">{item.name}</span>
              <span className="font-bold text-[#EDEDED]">${item.price.toFixed(2)}</span>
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
            transform: translateX(-33.33%);
          }
        }
      `}</style>
    </div>
  );
}
