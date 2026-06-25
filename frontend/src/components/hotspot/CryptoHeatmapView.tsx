"use client";

import React, { useState, useRef, MouseEvent } from "react";
import { Info, HelpCircle } from "lucide-react";

interface HeatmapCoin {
  symbol: string;
  name: string;
  price: string;
  change24h: number;
  marketCap: string;
  dominance: string;
}

export function CryptoHeatmapView() {
  const [hoveredCoin, setHoveredCoin] = useState<HeatmapCoin | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Core structured data representing the top assets in the market cap treemap
  const btc: HeatmapCoin = { symbol: "BTC", name: "Bitcoin", price: "$66,634.00", change24h: -5.91, marketCap: "$1.42T", dominance: "58.77%" };
  const eth: HeatmapCoin = { symbol: "ETH", name: "Ethereum", price: "$1,851.51", change24h: -7.01, marketCap: "$240.42B", dominance: "10.00%" };
  
  const usdt: HeatmapCoin = { symbol: "USDT", name: "Tether", price: "$0.9987", change24h: 0.01, marketCap: "$187.99B", dominance: "5.80%" };
  const bnb: HeatmapCoin = { symbol: "BNB", name: "Binance Coin", price: "$644.50", change24h: -6.59, marketCap: "$93.21B", dominance: "3.50%" };
  const usdc: HeatmapCoin = { symbol: "USDC", name: "USD Coin", price: "$0.9997", change24h: 0.02, marketCap: "$75.85B", dominance: "3.20%" };

  const xrp: HeatmapCoin = { symbol: "XRP", name: "XRP", price: "$1.22", change24h: -4.65, marketCap: "$79.76B", dominance: "2.50%" };
  const sol: HeatmapCoin = { symbol: "SOL", name: "Solana", price: "$74.33", change24h: -7.70, marketCap: "$46.51B", dominance: "1.80%" };

  const trx: HeatmapCoin = { symbol: "TRX", name: "TRON", price: "$0.3324", change24h: -3.06, marketCap: "$32.59B", dominance: "1.20%" };
  const hype: HeatmapCoin = { symbol: "HYPE", name: "Hyperliquid", price: "$70.00", change24h: -6.31, marketCap: "$18.48B", dominance: "0.80%" };
  const doge: HeatmapCoin = { symbol: "DOGE", name: "Dogecoin", price: "$0.09255", change24h: -7.87, marketCap: "$16.92B", dominance: "0.70%" };
  const zec: HeatmapCoin = { symbol: "ZEC", name: "Zcash", price: "$623.87", change24h: 12.66, marketCap: "$9.14B", dominance: "0.40%" };

  // Subgrid of 24 smaller high-frequency coins (Row-ordered mapped matching reference Screenshot)
  const smallGridCoins: HeatmapCoin[] = [
    { symbol: "LEO", name: "LEO Token", price: "$9.73", change24h: -2.24, marketCap: "$8.92B", dominance: "0.35%" },
    { symbol: "ADA", name: "Cardano", price: "$0.2123", change24h: -5.86, marketCap: "$8.32B", dominance: "0.32%" },
    { symbol: "XLM", name: "Stellar", price: "$0.2208", change24h: -6.68, marketCap: "$8.12B", dominance: "0.30%" },
    { symbol: "XMR", name: "Monero", price: "$335.69", change24h: -1.85, marketCap: "$6.40B", dominance: "0.25%" },

    { symbol: "LINK", name: "Chainlink", price: "$8.37", change24h: -8.60, marketCap: "$6.53B", dominance: "0.25%" },
    { symbol: "CC", name: "Canton", price: "$0.1489", change24h: -4.64, marketCap: "$5.92B", dominance: "0.22%" },
    { symbol: "DAI", name: "Multi-Collateral Dai", price: "$1.00", change24h: 1.05, marketCap: "$5.34B", dominance: "0.20%" },
    { symbol: "TON", name: "Toncoin", price: "$1.99", change24h: -5.52, marketCap: "$5.63B", dominance: "0.20%" },

    { symbol: "USDS", name: "USDS", price: "$0.9997", change24h: 0.02, marketCap: "$5.26B", dominance: "0.20%" },
    { symbol: "CRO", name: "Cronos", price: "$0.05221", change24h: -8.64, marketCap: "$2.91B", dominance: "0.11%" },
    { symbol: "ICP", name: "Internet Computer", price: "$2.80", change24h: 1.80, marketCap: "$1.64B", dominance: "0.08%" },
    { symbol: "PEPE", name: "Pepe Coin", price: "$0.0000032", change24h: -8.01, marketCap: "$1.42B", dominance: "0.06%" },

    { symbol: "ETC", name: "Ethereum Classic", price: "$24.00", change24h: -6.92, marketCap: "$3.26B", dominance: "0.10%" },
    { symbol: "AAVE", name: "Aave", price: "$95.00", change24h: -5.50, marketCap: "$1.23B", dominance: "0.06%" },
    { symbol: "KCS", name: "KuCoin Token", price: "$7.20", change24h: -3.55, marketCap: "$1.05B", dominance: "0.05%" },
    { symbol: "BCH", name: "Bitcoin Cash", price: "$262.18", change24h: -9.93, marketCap: "$5.80B", dominance: "0.20%" },

    { symbol: "USD1", name: "USD1", price: "$0.9989", change24h: 0.03, marketCap: "$4.70B", dominance: "0.18%" },
    { symbol: "USDE", name: "Ethena USDe", price: "$0.9992", change24h: 0.03, marketCap: "$4.50B", dominance: "0.17%" },
    { symbol: "TUSD", name: "TrueUSD", price: "$0.9990", change24h: 0.11, marketCap: "$493.80M", dominance: "0.02%" },
    { symbol: "PYUSD", name: "PayPal USD", price: "$0.9949", change24h: -0.34, marketCap: "$3.03B", dominance: "0.12%" },

    { symbol: "MNT", name: "Mantle", price: "$0.62", change24h: -4.67, marketCap: "$2.10B", dominance: "0.10%" },
    { symbol: "ONDO", name: "Ondo Finance", price: "$0.32", change24h: -3.69, marketCap: "$1.70B", dominance: "0.08%" },
    { symbol: "DOT", name: "Polkadot", price: "$1.08", change24h: -0.21, marketCap: "$1.94B", dominance: "0.08%" },
    { symbol: "OKB", name: "OKB", price: "$84.70", change24h: -3.73, marketCap: "$1.87B", dominance: "0.08%" }
  ];

  // Tooltip tracking logic
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const bounds = containerRef.current.getBoundingClientRect();
      const x = e.clientX - bounds.left + 15;
      const y = e.clientY - bounds.top + 15;
      setTooltipPos({ x, y });
    }
  };

  const getChromaFill = (change: number) => {
    if (change > 0) {
      // Soft, corporate desaturated green for positive variances
      return "bg-[#00B87A] hover:bg-[#009E68] text-[#0C0D0D]";
    } else if (change === 0) {
      // Dark panel elements for flat states
      return "bg-[#1A1B1E] border-[#2E2F33] text-[#EDEDED]";
    } else {
      // Soft, corporate desaturated red for losses
      return "bg-[#FF4444] hover:bg-[#E03B3B] text-[#EDEDED]";
    }
  };

  const renderCoinBlock = (coin: HeatmapCoin, sizeClasses: string, textSizes: { sym: string; meta: string }) => {
    const fillStyle = getChromaFill(coin.change24h);
    const isPositive = coin.change24h > 0;
    const isGreenText = isPositive;
    
    return (
      <div
        className={`relative flex flex-col items-center justify-center border border-[#0C0D0D] transition-all cursor-pointer ${fillStyle} ${sizeClasses}`}
        onMouseEnter={() => setHoveredCoin(coin)}
        onMouseLeave={() => setHoveredCoin(null)}
        onClick={() => {
          // Dispatch a custom event to change workstation ticker if needed
          window.location.href = `/?ticker=${coin.symbol}`;
        }}
      >
        <span className={`font-mono font-bold tracking-wider ${textSizes.sym}`}>
          {coin.symbol}
        </span>
        <span className={`font-mono font-bold mt-1 ${textSizes.meta}`}>
          {isPositive ? "+" : ""}{coin.change24h}%
        </span>
        <span className={`font-mono mt-0.5 opacity-90 ${textSizes.meta}`}>
          {coin.price}
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full font-sans antialiased">
      
      {/* Visual heatmap container */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[620px] bg-[#0C0D0D] border border-[#2E2F33]/80 rounded-xl overflow-hidden flex select-none"
      >
        
        {/* Left Pane (width: 48%) - Anchors BTC and ETH */}
        <div className="w-[48%] h-full flex flex-col">
          {renderCoinBlock(btc, "h-[58%] w-full", { sym: "text-3xl md:text-5xl font-extrabold", meta: "text-xs md:text-sm" })}
          {renderCoinBlock(eth, "h-[42%] w-full border-t border-[#0C0D0D]", { sym: "text-2xl md:text-4xl font-extrabold", meta: "text-xs md:text-sm" })}
        </div>

        {/* Right Pane (width: 52%) */}
        <div className="w-[52%] h-full flex flex-col border-l border-[#0C0D0D]">
          
          {/* Top Half of Right Pane (height: 48%) - USDT, BNB, USDC */}
          <div className="h-[48%] w-full flex">
            {renderCoinBlock(usdt, "w-[50%] h-full", { sym: "text-xl md:text-3xl font-extrabold", meta: "text-[11px] md:text-xs" })}
            {renderCoinBlock(bnb, "w-[25%] h-full border-l border-[#0C0D0D]", { sym: "text-lg md:text-xl font-bold", meta: "text-[10px] md:text-[11px]" })}
            {renderCoinBlock(usdc, "w-[25%] h-full border-l border-[#0C0D0D]", { sym: "text-lg md:text-xl font-bold", meta: "text-[10px] md:text-[11px]" })}
          </div>

          {/* Bottom Half of Right Pane (height: 52%) - Subdivided layout */}
          <div className="h-[52%] w-full flex border-t border-[#0C0D0D]">
            
            {/* Col A (30% width) - XRP & SOL */}
            <div className="w-[30%] h-full flex flex-col">
              {renderCoinBlock(xrp, "h-[60%] w-full", { sym: "text-md md:text-lg font-bold", meta: "text-[9.5px] md:text-[10px]" })}
              {renderCoinBlock(sol, "h-[40%] w-full border-t border-[#0C0D0D]", { sym: "text-md md:text-lg font-bold", meta: "text-[9.5px] md:text-[10px]" })}
            </div>

            {/* Col B (24% width) - TRX, HYPE, DOGE, ZEC */}
            <div className="w-[24%] h-full flex flex-col border-l border-[#0C0D0D]">
              {renderCoinBlock(trx, "h-[32%] w-full", { sym: "text-sm font-bold", meta: "text-[9px]" })}
              {renderCoinBlock(hype, "h-[28%] w-full border-t border-[#0C0D0D]", { sym: "text-sm font-bold", meta: "text-[9px]" })}
              {renderCoinBlock(doge, "h-[25%] w-full border-t border-[#0C0D0D]", { sym: "text-sm font-bold", meta: "text-[9px]" })}
              {renderCoinBlock(zec, "h-[15%] w-full border-t border-[#0C0D0D]", { sym: "text-xs font-bold", meta: "text-[8px]" })}
            </div>

            {/* Col C (46% width) - Dense 24-coin grid matrix */}
            <div className="w-[46%] h-full grid grid-cols-4 grid-rows-6 gap-px bg-[#0C0D0D] border-l border-[#0C0D0D]">
              {smallGridCoins.map((coin, idx) => {
                const fillStyle = getChromaFill(coin.change24h);
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center justify-center p-0.5 border border-[#0C0D0D] cursor-pointer transition ${fillStyle}`}
                    onMouseEnter={() => setHoveredCoin(coin)}
                    onMouseLeave={() => setHoveredCoin(null)}
                    onClick={() => {
                      window.location.href = `/?ticker=${coin.symbol}`;
                    }}
                  >
                    <span className="font-mono font-bold text-[8.5px] md:text-[9.5px] leading-none">
                      {coin.symbol}
                    </span>
                    <span className="font-mono text-[7px] md:text-[8px] leading-none mt-0.5 font-semibold">
                      {coin.change24h > 0 ? "+" : ""}{coin.change24h}%
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* Floating cursor-hover tooltip portal */}
        {hoveredCoin && (
          <div 
            style={{ 
              position: "absolute", 
              left: `${tooltipPos.x}px`, 
              top: `${tooltipPos.y}px` 
            }}
            className="pointer-events-none z-50 bg-[#111213] border border-[#2E2F33] text-[#EDEDED] font-mono text-[9px] p-2 rounded shadow-2xl flex flex-col gap-1 min-w-[200px]"
          >
            <div className="flex items-center justify-between border-b border-[#2E2F33] pb-1">
              <span className="font-extrabold text-[#00E599]">{hoveredCoin.symbol}</span>
              <span className="text-[8.5px] text-[#A0A0A0] font-sans font-medium">{hoveredCoin.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B6B6B]">Price:</span>
              <span className="font-bold text-[#EDEDED]">{hoveredCoin.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B6B6B]">Change:</span>
              <span className={`font-bold ${hoveredCoin.change24h > 0 ? "text-[#00E599]" : hoveredCoin.change24h < 0 ? "text-red-500" : "text-[#A0A0A0]"}`}>
                {hoveredCoin.change24h > 0 ? "+" : ""}{hoveredCoin.change24h}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B6B6B]">Market Cap:</span>
              <span className="font-bold text-[#EDEDED]">{hoveredCoin.marketCap}</span>
            </div>
            <div className="flex justify-between border-t border-[#2E2F33]/40 pt-1 mt-0.5">
              <span className="text-[#6B6B6B]">Dominance:</span>
              <span className="font-bold text-[#00E599]">{hoveredCoin.dominance}</span>
            </div>
          </div>
        )}

      </div>

      {/* Description captions */}
      <div className="bg-[#121315]/50 border border-[#2E2F33]/45 rounded-lg p-3.5 font-mono text-[9.5px] text-[#6B6B6B] leading-relaxed select-none">
        <span className="text-[#A0A0A0] font-bold block mb-1">HEATMAP ANALYSIS USER INSTRUCTION:</span>
        The cryptocurrency heatmap represents a visual overview of token market weights and returns. Individual rectangle sizes map proportionally to relative market capitalization. Blocks are color-coded based on 24H performance deltas: green denotes gains, charcoal represents stable/flat levels, and red represents losses. Hover over any sector to inspect precise market cap valuation and dominance telemetry, or click to load a coin in the main workstation.
      </div>
      
    </div>
  );
}
