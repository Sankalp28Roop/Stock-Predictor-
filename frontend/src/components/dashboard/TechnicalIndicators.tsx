import React from "react";
import { Badge } from "../ui/Badge";

interface TechnicalIndicatorsProps {
  rsi: number;
  macd: number;
  volatility: number;
  sma7: number | null;
  sma21: number | null;
}

export function TechnicalIndicators({ rsi, macd, volatility, sma7, sma21 }: TechnicalIndicatorsProps) {
  // Determine RSI status
  let rsiStatus: "neutral" | "success" | "danger" = "neutral";
  let rsiText = "NEUTRAL";
  if (rsi >= 70) {
    rsiStatus = "danger";
    rsiText = "OVERBOUGHT";
  } else if (rsi <= 30) {
    rsiStatus = "success";
    rsiText = "OVERSOLD";
  }

  // Determine SMA crossover signal
  let crossoverStatus: "success" | "danger" | "neutral" = "neutral";
  let crossoverText = "NEUTRAL";
  if (sma7 && sma21) {
    if (sma7 > sma21) {
      crossoverStatus = "success";
      crossoverText = "BULLISH CROSS";
    } else {
      crossoverStatus = "danger";
      crossoverText = "BEARISH CROSS";
    }
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* RSI Panel */}
      <div className="rounded border border-[#2E2F33] bg-[#242528]/45 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A0A0A0] uppercase tracking-wider">RSI (14)</span>
          <Badge variant={rsiStatus}>{rsiText}</Badge>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold text-[#EDEDED]">{rsi}</span>
          <span className="text-[10px] text-[#6B6B6B]">Range [0-100]</span>
        </div>
        <div className="mt-2 h-1 w-full bg-[#1A1B1E] rounded-full overflow-hidden">
          <div 
            className={`h-full ${rsiStatus === "danger" ? "bg-[#FF4444]" : rsiStatus === "success" ? "bg-[#00E599]" : "bg-[#0EA5E9]"}`}
            style={{ width: `${rsi}%` }}
          />
        </div>
      </div>

      {/* MACD Panel */}
      <div className="rounded border border-[#2E2F33] bg-[#242528]/45 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A0A0A0] uppercase tracking-wider">MACD</span>
          <Badge variant={macd >= 0 ? "success" : "danger"}>
            {macd >= 0 ? "BULLISH" : "BEARISH"}
          </Badge>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold text-[#EDEDED]">
            {macd > 0 ? `+${macd}` : macd}
          </span>
          <span className="text-[10px] text-[#6B6B6B]">Signal Delta</span>
        </div>
        <p className="mt-1 text-[10px] text-[#6B6B6B] leading-none">
          {macd >= 0 ? "Upward price momentum building" : "Downward price momentum building"}
        </p>
      </div>

      {/* Volatility Panel */}
      <div className="rounded border border-[#2E2F33] bg-[#242528]/45 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A0A0A0] uppercase tracking-wider">Volatility</span>
          <Badge variant={volatility > 5.0 ? "warning" : "neutral"}>
            {volatility > 5.0 ? "HIGH" : "STANDARD"}
          </Badge>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-xl font-bold text-[#EDEDED]">{volatility}</span>
          <span className="text-[10px] text-[#6B6B6B]">Std Dev (10)</span>
        </div>
        <p className="mt-1 text-[10px] text-[#6B6B6B] leading-none">
          Risk margin: {volatility > 5.0 ? "Heightened slippage risk" : "Liquid spread conditions"}
        </p>
      </div>

      {/* Moving Average Panel */}
      <div className="rounded border border-[#2E2F33] bg-[#242528]/45 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A0A0A0] uppercase tracking-wider">MA Crossover</span>
          <Badge variant={crossoverStatus}>{crossoverText}</Badge>
        </div>
        <div className="mt-2 flex flex-col gap-1 font-mono text-xs text-[#A0A0A0]">
          <div className="flex justify-between">
            <span>SMA (7):</span>
            <span className="text-[#EDEDED] font-semibold">${sma7 ? sma7.toFixed(2) : "N/A"}</span>
          </div>
          <div className="flex justify-between border-t border-[#2E2F33]/40 pt-1">
            <span>SMA (21):</span>
            <span className="text-[#EDEDED] font-semibold">${sma21 ? sma21.toFixed(2) : "N/A"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
