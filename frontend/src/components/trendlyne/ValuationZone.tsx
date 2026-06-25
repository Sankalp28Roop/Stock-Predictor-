import React from "react";

interface ValuationZoneProps {
  score: number; // 0 to 100
  peRatio: number;
  pbRatio: number;
  currentPrice: number;
}

export function ValuationZone({ score, peRatio, pbRatio, currentPrice }: ValuationZoneProps) {
  // Determine valuation zone label and color
  let zoneLabel = "FAIR VALUE";
  let zoneColor = "text-yellow-400";
  let description = "Trading within standard historical standard deviation bands.";

  if (score >= 65) {
    zoneLabel = "UNDERVALUED (BUY ZONE)";
    zoneColor = "text-[#00E599]";
    description = "Asset trades below historical multi-year multiples, representing high margin of safety.";
  } else if (score < 45) {
    zoneLabel = "OVERVALUED (PREMIUM ZONE)";
    zoneColor = "text-rose-500";
    description = "Trading at a significant premium to historical multiples. Near-term consolidation risk.";
  }

  // Calculate percentage offset for the moving dot indicator (0% to 100%)
  // Valuation score sits between 0 and 100
  const markerPosition = Math.max(0, Math.min(100, score));

  return (
    <div className="border border-[#2E2F33]/45 bg-[#242528]/15 rounded-lg p-5 flex flex-col gap-4 w-full">
      {/* Title & Valuation Zone Description */}
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] font-bold text-[#A0A0A0] uppercase tracking-wider block font-sans">
            Price Valuation Spectrum
          </span>
          <span className={`text-sm font-bold font-mono tracking-wide mt-1 block ${zoneColor}`}>
            {zoneLabel}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-[#A0A0A0] block font-sans">VALUATION SCORE</span>
          <span className="font-mono text-xl font-bold text-[#EDEDED]">{score}/100</span>
        </div>
      </div>

      <p className="text-[10.5px] text-[#A0A0A0] leading-relaxed font-sans -mt-1">
        {description}
      </p>

      {/* Horizontal Spectrum Bar with Moving Dot */}
      <div className="relative mt-2 select-none">
        {/* Track Label Indicators */}
        <div className="flex justify-between text-[8px] font-bold font-mono text-[#6B6B6B] uppercase tracking-widest mb-1.5 px-1">
          <span>Overvalued (Premium)</span>
          <span>Fair Value</span>
          <span>Undervalued (Discount)</span>
        </div>

        {/* The Color Track */}
        <div className="h-2 w-full rounded-full bg-gradient-to-r from-rose-600 via-yellow-500 to-[#00E599] relative border border-[#2E2F33]">
          {/* Moving Indicator Dot */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-1000 ease-out"
            style={{ left: `${markerPosition}%` }}
          >
            {/* The Dot ring */}
            <div className="h-4.5 w-4.5 rounded-full bg-[#0C0D0D] border-2 border-[#EDEDED] shadow-[0_0_8px_rgba(255,255,255,0.5)] flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-[#00E599]" />
            </div>
          </div>
        </div>

        {/* Under-bar markings */}
        <div className="flex justify-between text-[9px] font-mono text-[#6B6B6B] mt-2 px-0.5">
          <span>0</span>
          <span>45</span>
          <span>65</span>
          <span>100</span>
        </div>
      </div>

      {/* Valuation Multiples Grid */}
      <div className="grid grid-cols-3 gap-3.5 mt-2.5">
        <div className="p-2.5 border border-[#2E2F33]/45 bg-[#242528]/20 rounded font-mono">
          <span className="text-[9px] text-[#6B6B6B] block">TRAILING P/E:</span>
          <span className="text-[#EDEDED] font-bold text-xs block mt-0.5">
            {peRatio > 0 ? `${peRatio.toFixed(2)}x` : "N/A"}
          </span>
          <span className="text-[8px] text-[#6B6B6B] block mt-0.5">
            Sector Avg: ~25.0x
          </span>
        </div>

        <div className="p-2.5 border border-[#2E2F33]/45 bg-[#242528]/20 rounded font-mono">
          <span className="text-[9px] text-[#6B6B6B] block">PRICE-TO-BOOK:</span>
          <span className="text-[#EDEDED] font-bold text-xs block mt-0.5">
            {pbRatio > 0 ? `${pbRatio.toFixed(2)}x` : "N/A"}
          </span>
          <span className="text-[8px] text-[#6B6B6B] block mt-0.5">
            Sector Avg: ~3.5x
          </span>
        </div>

        <div className="p-2.5 border border-[#2E2F33]/45 bg-[#242528]/20 rounded font-mono">
          <span className="text-[9px] text-[#6B6B6B] block">CURRENT SPOT:</span>
          <span className="text-[#00E599] font-bold text-xs block mt-0.5">
            ${currentPrice.toFixed(2)}
          </span>
          <span className="text-[8px] text-[#6B6B6B] block mt-0.5">
            Real-time feed
          </span>
        </div>
      </div>
    </div>
  );
}
