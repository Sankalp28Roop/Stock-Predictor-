import React from "react";

interface DepthRow {
  price: number;
  size: number;
  total: number;
}

interface DepthOfMarketProps {
  currentPrice: number;
  spread: number;
  spreadPct: number;
  bids: DepthRow[];
  asks: DepthRow[];
}

export function DepthOfMarket({ currentPrice, spread, spreadPct, bids, asks }: DepthOfMarketProps) {
  // Identify the absolute peak size across all active orders to scale our walls dynamically
  const maxBidSize = bids.length > 0 ? Math.max(...bids.map(b => b.size)) : 500;
  const maxAskSize = asks.length > 0 ? Math.max(...asks.map(a => a.size)) : 500;
  const globalMaxSize = Math.max(maxBidSize, maxAskSize, 1);

  return (
    <div className="font-mono text-[11px] leading-tight select-none w-full flex flex-col h-full bg-[#1A1B1E] border border-[#2E2F33] p-4 rounded-lg">
      
      {/* Visual terminal header info */}
      <div className="flex items-center justify-between border-b border-[#2E2F33] pb-2 mb-3">
        <span className="text-[10px] font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
          <span className="h-2 w-2 rounded bg-[#00E599] animate-pulse" />
          Depth of Market (DOM) Matrix
        </span>
        <span className="text-[8px] text-[#A0A0A0]">HFT LIVE TELEMETRY</span>
      </div>

      {/* Grid column anchors */}
      <div className="grid grid-cols-3 text-[#6B6B6B] border-b border-[#2E2F33]/60 pb-1.5 font-bold uppercase tracking-wider text-[9px]">
        <span>PRICE ($)</span>
        <span className="text-right">SIZE (SHARES)</span>
        <span className="text-right">ACCUM TOTAL</span>
      </div>

      {/* Asks sells block (Red walls, positioned above market spot) */}
      <div className="flex flex-col gap-0.5 my-1.5 flex-1 justify-end min-h-[120px]">
        {asks.map((ask, idx) => {
          const widthRatio = (ask.size / globalMaxSize).toFixed(4);
          return (
            <div 
              key={`ask-${idx}`} 
              className="grid grid-cols-3 text-[#FF4444] hover:bg-[#FF4444]/5 py-0.5 px-1 rounded transition-colors relative items-center overflow-hidden"
              style={{ contentVisibility: "auto" }}
            >
              {/* GPU-bound scaled background element preventing UI reflow thrashing */}
              <div 
                className="absolute right-0 top-0 bottom-0 bg-[#FF4444]/10 pointer-events-none origin-right transition-transform duration-100 ease-out"
                style={{
                  width: "100%",
                  transform: `scaleX(${widthRatio})`,
                  willChange: "transform"
                }}
              />
              
              <span className="font-bold relative z-10">{ask.price.toFixed(2)}</span>
              <span className="text-right text-[#EDEDED] relative z-10 font-variant-numeric-tabular-nums">{ask.size}</span>
              <span className="text-right text-[#6B6B6B] relative z-10 font-variant-numeric-tabular-nums">{ask.total}</span>
            </div>
          );
        })}
      </div>

      {/* Center Spot price anchor */}
      <div className="flex items-center justify-between border-y border-[#2E2F33] py-2 bg-[#0C0D0D]/40 my-1 px-2 rounded">
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-[#00E599] font-variant-numeric-tabular-nums">
            ${currentPrice.toFixed(2)}
          </span>
          <span className="text-[8px] text-[#A0A0A0]">SPOT</span>
        </div>
        <span className="text-[9px] text-[#A0A0A0] font-bold">
          SPREAD: <span className="text-[#EDEDED] font-variant-numeric-tabular-nums">${spread.toFixed(2)}</span> ({spreadPct.toFixed(3)}%)
        </span>
      </div>

      {/* Bids buys block (Green walls, positioned below market spot) */}
      <div className="flex flex-col gap-0.5 my-1.5 flex-1 min-h-[120px]">
        {bids.map((bid, idx) => {
          const widthRatio = (bid.size / globalMaxSize).toFixed(4);
          return (
            <div 
              key={`bid-${idx}`} 
              className="grid grid-cols-3 text-[#00E599] hover:bg-[#00E599]/5 py-0.5 px-1 rounded transition-colors relative items-center overflow-hidden"
              style={{ contentVisibility: "auto" }}
            >
              {/* GPU-bound scaled background element preventing UI reflow thrashing */}
              <div 
                className="absolute right-0 top-0 bottom-0 bg-[#00E599]/10 pointer-events-none origin-right transition-transform duration-100 ease-out"
                style={{
                  width: "100%",
                  transform: `scaleX(${widthRatio})`,
                  willChange: "transform"
                }}
              />
              
              <span className="font-bold relative z-10">{bid.price.toFixed(2)}</span>
              <span className="text-right text-[#EDEDED] relative z-10 font-variant-numeric-tabular-nums">{bid.size}</span>
              <span className="text-right text-[#6B6B6B] relative z-10 font-variant-numeric-tabular-nums">{bid.total}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
