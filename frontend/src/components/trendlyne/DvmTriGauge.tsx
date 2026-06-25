import React from "react";

interface DvmTriGaugeProps {
  durability: number;
  valuation: number;
  momentum: number;
}

export function DvmTriGauge({ durability, valuation, momentum }: DvmTriGaugeProps) {
  
  // Custom SVG Radial Ring component
  const RadialRing = ({ value, label, subLabel, colorClass }: { value: number; label: string; subLabel: string; colorClass: string }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
      <div className="flex flex-col items-center gap-2 p-4 border border-[#2E2F33]/45 bg-[#242528]/15 rounded-lg w-full relative group hover:border-[#00E599]/35 transition duration-300">
        
        {/* SVG Radial circle */}
        <div className="relative h-24 w-24 flex items-center justify-center">
          <svg className="absolute transform -rotate-90 h-20 w-20">
            {/* Background track circle */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="#2E2F33"
              strokeWidth="5"
              fill="transparent"
            />
            {/* Progress circle */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke={colorClass}
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          
          {/* Inner Text value */}
          <span className="font-mono text-lg font-bold text-[#EDEDED]">
            {value}
          </span>
        </div>

        {/* Labels info */}
        <div className="text-center">
          <span className="text-[10px] font-bold text-[#EDEDED] uppercase tracking-wider block font-sans">
            {label}
          </span>
          <span className="text-[8px] text-[#6B6B6B] uppercase font-mono block mt-0.5">
            {subLabel}: {value >= 70 ? "HIGH" : (value < 40 ? "LOW" : "MEDIUM")}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-3 gap-4 w-full">
      <RadialRing 
        value={durability} 
        label="DURABILITY" 
        subLabel="Financial Health" 
        colorClass="#00E599" // Neon Green
      />
      <RadialRing 
        value={valuation} 
        label="VALUATION" 
        subLabel="Multiple bands" 
        colorClass="#0EA5E9" // Electric Blue
      />
      <RadialRing 
        value={momentum} 
        label="MOMENTUM" 
        subLabel="Avg offsets" 
        colorClass="#F59E0B" // Orange
      />
    </div>
  );
}
