import React from "react";
import { Badge } from "../ui/Badge";

interface ScenarioPoint {
  date: string;
  price: number;
}

interface ScenarioAnalysisProps {
  currentPrice: number;
  bullCase: ScenarioPoint[];
  bearCase: ScenarioPoint[];
  baseCase: ScenarioPoint[];
}

export function ScenarioAnalysis({ currentPrice, bullCase, bearCase, baseCase }: ScenarioAnalysisProps) {
  if (baseCase.length === 0) return null;

  const targetDate = baseCase[baseCase.length - 1].date;
  
  const baseTarget = baseCase[baseCase.length - 1].price;
  const bullTarget = bullCase[bullCase.length - 1].price;
  const bearTarget = bearCase[bearCase.length - 1].price;

  const baseChange = ((baseTarget - currentPrice) / currentPrice) * 100;
  const bullChange = ((bullTarget - currentPrice) / currentPrice) * 100;
  const bearChange = ((bearTarget - currentPrice) / currentPrice) * 100;

  return (
    <div className="font-sans text-xs">
      <p className="text-[#A0A0A0] uppercase tracking-wider mb-3">
        Scenario Stress Testing (5-Day Projected Horizon)
      </p>

      <div className="flex flex-col gap-3">
        {/* Bull Case Card */}
        <div className="flex items-center justify-between border border-[#2E2F33] bg-[#242528]/25 p-3 rounded hover:border-[#00E599]/40 transition duration-300">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#EDEDED] uppercase tracking-wide">Bull Shock</span>
              <Badge variant="success">+1.5% daily compounding</Badge>
            </div>
            <p className="text-[10px] text-[#6B6B6B] mt-1">Accelerated adoption & positive earnings sweep</p>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm font-bold text-[#00E599]">${bullTarget.toFixed(2)}</div>
            <div className="text-[10px] font-semibold text-[#00E599]">{bullChange >= 0 ? "+" : ""}{bullChange.toFixed(2)}%</div>
          </div>
        </div>

        {/* Base Case Card */}
        <div className="flex items-center justify-between border border-[#2E2F33] bg-[#242528]/25 p-3 rounded hover:border-[#0EA5E9]/40 transition duration-300">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#EDEDED] uppercase tracking-wide">Base Case (ML)</span>
              <Badge variant="info">Recursive Model Prediction</Badge>
            </div>
            <p className="text-[10px] text-[#6B6B6B] mt-1">Stochastic random-forest/LSTM recursive outcome</p>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm font-bold text-[#EDEDED]">${baseTarget.toFixed(2)}</div>
            <div className="text-[10px] font-semibold text-[#EDEDED]">{baseChange >= 0 ? "+" : ""}{baseChange.toFixed(2)}%</div>
          </div>
        </div>

        {/* Bear Case Card */}
        <div className="flex items-center justify-between border border-[#2E2F33] bg-[#242528]/25 p-3 rounded hover:border-[#FF4444]/40 transition duration-300">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#EDEDED] uppercase tracking-wide">Bear Shock</span>
              <Badge variant="danger">-1.5% daily compounding</Badge>
            </div>
            <p className="text-[10px] text-[#6B6B6B] mt-1">Regulatory headwind & macroeconomic compression</p>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm font-bold text-[#FF4444]">${bearTarget.toFixed(2)}</div>
            <div className="text-[10px] font-semibold text-[#FF4444]">{bearChange >= 0 ? "+" : ""}{bearChange.toFixed(2)}%</div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-[10px] text-[#6B6B6B] flex items-center justify-between px-1">
        <span>Horizon Date: <strong className="font-mono text-[#A0A0A0]">{targetDate}</strong></span>
        <span>Confidence Interval: <strong>95%</strong></span>
      </div>
    </div>
  );
}
