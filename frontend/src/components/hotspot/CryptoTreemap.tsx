"use client";

import React from "react";

interface TreemapItem {
  ticker: string;
  name: string;
  change: number;
  price: string;
  sizeClass: string;
  colorClass: string;
}

export function CryptoTreemap() {

  // Visual proportional mapping based on Screenshot 3
  const btcItem = { ticker: "BTC", name: "Bitcoin", change: -3.80, price: "$71,094", color: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-500/25" };
  const ethItem = { ticker: "ETH", name: "Ethereum", change: -0.88, price: "$1,990.48", color: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-500/25" };
  
  const usdtItem = { ticker: "USDT", name: "Tether", change: 0.02, price: "$0.9986", color: "bg-[#10B981]/10 border-[#10B981]/30 text-[#00E599] group-hover:bg-[#10B981]/20" };
  const usdcItem = { ticker: "USDC", name: "USD Coin", change: 0.00, price: "$0.9996", color: "bg-[#2E2F33]/30 border-[#2E2F33]/60 text-[#A0A0A0] group-hover:bg-[#2E2F33]/45" };
  const solItem = { ticker: "SOL", name: "Solana", change: -2.27, price: "$80.58", color: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-500/25" };
  
  const bnbItem = { ticker: "BNB", name: "Binance Coin", change: -3.26, price: "$689.62", color: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-500/25" };
  const xrpItem = { ticker: "XRP", name: "Ripple", change: -3.57, price: "$1.28", color: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-500/25" };

  // Smaller assets grid
  const smallAssets: TreemapItem[] = [
    { ticker: "TRX", name: "TRON", change: -1.99, price: "$0.2436", sizeClass: "col-span-2 row-span-2", colorClass: "bg-red-500/15 border-red-500/25 text-red-400" },
    { ticker: "TON", name: "Toncoin", change: 12.20, price: "$2.10", sizeClass: "col-span-2 row-span-2", colorClass: "bg-[#10B981]/15 border-[#10B981]/25 text-[#00E599]" },
    { ticker: "HYPE", name: "Hyperliquid", change: 0.37, price: "$72.95", sizeClass: "col-span-2 row-span-1", colorClass: "bg-[#10B981]/10 border-[#10B981]/20 text-[#00E599]" },
    { ticker: "DOGE", name: "Dogecoin", change: -0.57, price: "$0.165", sizeClass: "col-span-2 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "NEAR", name: "NEAR", change: 4.25, price: "$2.65", sizeClass: "col-span-1 row-span-1", colorClass: "bg-[#10B981]/15 border-[#10B981]/25 text-[#00E599]" },
    { ticker: "SHIB", name: "Shiba Inu", change: -3.80, price: "$0.0000246", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    
    // Tiny cells to create high visual fidelity density
    { ticker: "ZEC", name: "Zcash", change: -4.80, price: "$23.84", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "ADA", name: "Cardano", change: -2.10, price: "$0.4285", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "XLM", name: "Stellar", change: -5.33, price: "$0.2415", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "LINK", name: "Chainlink", change: -1.80, price: "$14.50", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "XMR", name: "Monero", change: -1.90, price: "$146.30", sizeClass: "col-span-1 row-span-1", colorClass: "bg-red-500/10 border-red-500/20 text-red-400" },
    { ticker: "DAI", name: "Dai", change: 0.00, price: "$0.9998", sizeClass: "col-span-1 row-span-1", colorClass: "bg-[#2E2F33]/20 border-[#2E2F33]/40 text-[#A0A0A0]" }
  ];

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-6 font-mono select-none">
      
      {/* Header section */}
      <div className="border-b border-[#2E2F33]/55 pb-4">
        <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
          Crypto Heatmap
        </h2>
        <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
          Get an overview of the crypto market with the crypto heatmap
        </p>
      </div>

      {/* Primary Proportional Treemap Heatmap Workspace (Grid Columns Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 w-full min-h-[480px] font-mono">
        
        {/* COL 1: LEFT GIANT PANELS - BTC & ETH (Takes up 6/12 columns = 50%) */}
        <div className="lg:col-span-6 flex flex-col gap-2 h-full min-h-[350px]">
          
          {/* BTC Block - 65% Height */}
          <div className={`flex-grow-[13] basis-0 border rounded-xl p-5 flex flex-col items-center justify-center gap-1.5 transition duration-300 group ${btcItem.color} cursor-pointer`}>
            <span className="text-5xl font-black uppercase tracking-widest">{btcItem.ticker}</span>
            <span className="text-sm font-bold">{btcItem.change}%</span>
            <span className="text-sm font-semibold opacity-85">{btcItem.price}</span>
          </div>

          {/* ETH Block - 35% Height */}
          <div className={`flex-grow-[7] basis-0 border rounded-xl p-5 flex flex-col items-center justify-center gap-1 transition duration-300 group ${ethItem.color} cursor-pointer`}>
            <span className="text-3xl font-black uppercase tracking-wider">{ethItem.ticker}</span>
            <span className="text-xs font-bold">{ethItem.change}%</span>
            <span className="text-xs font-semibold opacity-85">{ethItem.price}</span>
          </div>

        </div>

        {/* COL 2: MIDDLE PANELS - USDT, USDC, SOL (Takes up 3/12 columns = 25%) */}
        <div className="lg:col-span-3 flex flex-col gap-2 h-full min-h-[350px]">
          
          {/* USDT Block - 50% Height */}
          <div className={`flex-grow-[10] basis-0 border rounded-xl p-4 flex flex-col items-center justify-center gap-1 transition duration-300 group ${usdtItem.color} cursor-pointer`}>
            <span className="text-2xl font-black uppercase">{usdtItem.ticker}</span>
            <span className="text-xs font-bold">+{usdtItem.change}%</span>
            <span className="text-xs opacity-85">{usdtItem.price}</span>
          </div>

          {/* USDC Block - 25% Height */}
          <div className={`flex-grow-[5] basis-0 border rounded-xl p-3 flex flex-col items-center justify-center gap-0.5 transition duration-300 group ${usdcItem.color} cursor-pointer`}>
            <span className="text-lg font-black uppercase">{usdcItem.ticker}</span>
            <span className="text-[10px] font-bold">{usdcItem.change.toFixed(2)}%</span>
            <span className="text-[10px] opacity-85">{usdcItem.price}</span>
          </div>

          {/* SOL Block - 25% Height */}
          <div className={`flex-grow-[5] basis-0 border rounded-xl p-3 flex flex-col items-center justify-center gap-0.5 transition duration-300 group ${solItem.color} cursor-pointer`}>
            <span className="text-lg font-black uppercase">{solItem.ticker}</span>
            <span className="text-[10px] font-bold">{solItem.change}%</span>
            <span className="text-[10px] opacity-85">{solItem.price}</span>
          </div>

        </div>

        {/* COL 3: RIGHT PANELS - BNB, XRP, and Small Grid (Takes up 3/12 columns = 25%) */}
        <div className="lg:col-span-3 flex flex-col gap-2 h-full min-h-[350px]">
          
          {/* Top Row: BNB & XRP side-by-side - 40% Height */}
          <div className="flex gap-2 h-44 shrink-0">
            {/* BNB Block */}
            <div className={`flex-1 border rounded-xl p-3.5 flex flex-col items-center justify-center gap-1 transition duration-300 group ${bnbItem.color} cursor-pointer`}>
              <span className="text-lg font-black uppercase">{bnbItem.ticker}</span>
              <span className="text-[9.5px] font-bold">{bnbItem.change}%</span>
              <span className="text-[9.5px] opacity-85">{bnbItem.price}</span>
            </div>

            {/* XRP Block */}
            <div className={`flex-1 border rounded-xl p-3.5 flex flex-col items-center justify-center gap-1 transition duration-300 group ${xrpItem.color} cursor-pointer`}>
              <span className="text-lg font-black uppercase">{xrpItem.ticker}</span>
              <span className="text-[9.5px] font-bold">{xrpItem.change}%</span>
              <span className="text-[9.5px] opacity-85">{xrpItem.price}</span>
            </div>
          </div>

          {/* Bottom Grid: Small Assets Matrix - 60% Height */}
          <div className="grid grid-cols-4 grid-rows-4 gap-1.5 flex-grow border border-[#2E2F33]/45 bg-[#0C0D0D]/30 p-2 rounded-xl overflow-y-auto scroller-subtle">
            {smallAssets.map((asset, idx) => (
              <div 
                key={idx} 
                className={`border rounded-lg p-1.5 flex flex-col items-center justify-center gap-0.5 hover:scale-98 transition duration-200 cursor-pointer ${asset.sizeClass} ${asset.colorClass}`}
              >
                <span className="text-[8px] font-black uppercase">{asset.ticker}</span>
                <span className="text-[6.5px] font-bold">{asset.change > 0 ? "+" : ""}{asset.change}%</span>
                <span className="text-[6.5px] opacity-80">{asset.price}</span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Description metadata summaries below treemap heatmap */}
      <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none flex flex-col gap-2">
        <p>
          The crypto heatmap is a unique approach to visualizing the activity in the cryptocurrency market and the size of different cryptocurrencies.
        </p>
        <p>
          The heatmap consists of rectangles of various sizes, with each rectangle representing a cryptocurrency. The size of the rectangle is determined by the relative size of the cryptocurrency in comparison with the total crypto market cap. Inside each rectangle, you can also see the asset's current price and price change in the specified time period (the default is 1 day).
        </p>
        <p>
          If the rectangle is green, that means the cryptocurrency gained value in the specified time period, while a red rectangle means that the cryptocurrency lost value in the specified time period. Occasionally, the color of a rectangle will be gray, which means that the cryptocurrency didn't see a meaningful price change in the specified time period.
        </p>
      </div>

    </div>
  );
}
