import React from "react";

interface FactorAttributionProps {
  factors: Record<string, number>;
}

export function FactorAttribution({ factors }: FactorAttributionProps) {
  // Sort factors by importance descending
  const sortedFactors = Object.entries(factors).sort((a, b) => b[1] - a[1]);
  
  // Find maximum weight to scale bars relatively or absolutely
  const maxVal = Math.max(...Object.values(factors), 1.0);

  return (
    <div className="flex flex-col gap-3.5 font-sans">
      <p className="text-xs text-[#A0A0A0] uppercase tracking-wider mb-1">
        Input Factor Impact Breakdown (Sharpley/RF Importances)
      </p>

      <div className="flex flex-col gap-3">
        {sortedFactors.map(([factorName, weight]) => {
          const pct = Math.round(weight * 100);
          // Width based on relative to maximum weight to make smaller differences visible
          const barWidth = `${(weight / maxVal) * 100}%`;
          
          return (
            <div key={factorName} className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono font-medium text-[#EDEDED]">
                  {factorName}
                </span>
                <span className="font-mono text-[#00E599] font-bold">
                  {pct}%
                </span>
              </div>
              
              <div className="h-2 w-full bg-[#242528] rounded border border-[#2E2F33] overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#00B87A] to-[#00E599] rounded transition-all duration-500 ease-out"
                  style={{ width: barWidth }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
