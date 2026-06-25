import React, { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
  ComposedChart
} from "recharts";
import { Badge } from "../ui/Badge";

interface ChartPoint {
  date: string;
  actual?: number;
  forecast?: number;
  sma?: number;
  ema?: number;
  bbUpper?: number;
  bbLower?: number;
}

interface ForecastChartProps {
  historical: { date: string; price: number }[];
  predictions: { date: string; price: number }[];
}

export function ForecastChart({ historical, predictions }: ForecastChartProps) {
  const [showSMA, setShowSMA] = useState(false);
  const [showEMA, setShowEMA] = useState(false);
  const [showBB, setShowBB] = useState(false);

  // Combine historical and predictions into a unified data array
  const data: ChartPoint[] = [];

  historical.forEach(p => {
    data.push({
      date: p.date,
      actual: p.price
    });
  });

  if (historical.length > 0 && predictions.length > 0) {
    const lastHist = historical[historical.length - 1];
    data.push({
      date: lastHist.date,
      actual: lastHist.price,
      forecast: lastHist.price
    });
  }

  // Add predictions points
  predictions.forEach(p => {
    data.push({
      date: p.date,
      forecast: p.price,
      bbUpper: (p as any).upper_bound,
      bbLower: (p as any).lower_bound
    });
  });

  // ---------------------------------------------
  // Dynamic Client-side Technical Math calculations
  // ---------------------------------------------
  const period = 10;
  for (let i = 0; i < data.length; i++) {
    const currentPoint = data[i];
    const val = currentPoint.actual ?? currentPoint.forecast;
    
    if (val !== undefined) {
      // 1. Simple Moving Average (SMA 10)
      if (i >= period - 1) {
        let sum = 0;
        for (let j = 0; j < period; j++) {
          const prevVal = data[i - j].actual ?? data[i - j].forecast ?? val;
          sum += prevVal;
        }
        currentPoint.sma = sum / period;
      }

      // 2. Exponential Moving Average (EMA 10)
      if (i === 0) {
        currentPoint.ema = val;
      } else {
        const prevEma = data[i - 1].ema ?? val;
        const k = 2 / (period + 1);
        currentPoint.ema = val * k + prevEma * (1.0 - k);
      }

      // 3. Bollinger Bands (10, 2)
      if (i >= period - 1) {
        let sum = 0;
        for (let j = 0; j < period; j++) {
          const prevVal = data[i - j].actual ?? data[i - j].forecast ?? val;
          sum += prevVal;
        }
        const mean = sum / period;
        
        let sumSq = 0;
        for (let j = 0; j < period; j++) {
          const prevVal = data[i - j].actual ?? data[i - j].forecast ?? val;
          sumSq += Math.pow(prevVal - mean, 2);
        }
        const std = Math.sqrt(sumSq / period);
        
        currentPoint.bbUpper = mean + 2.0 * std;
        currentPoint.bbLower = mean - 2.0 * std;
      }
    }
  }

  // Y-axis range padding
  const allPrices = [
    ...historical.map(h => h.price),
    ...predictions.map(p => p.price)
  ];
  if (showBB) {
    data.forEach(d => {
      if (d.bbUpper) allPrices.push(d.bbUpper);
      if (d.bbLower) allPrices.push(d.bbLower);
    });
  }

  const minPrice = allPrices.length > 0 ? Math.min(...allPrices) * 0.97 : 0;
  const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) * 1.03 : 100;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded border border-[#2E2F33] bg-[#1A1B1E] p-3 shadow-lg font-mono text-[10px]">
          <p className="text-[#A0A0A0] mb-1">{payload[0].payload.date}</p>
          
          {payload.map((item: any, idx: number) => {
            if (item.value === undefined || item.name.includes("bb")) return null;
            
            let color = item.color;
            if (item.name === "actual") color = "#0EA5E9";
            if (item.name === "forecast") color = "#00E599";
            
            return (
              <div key={idx} className="flex justify-between gap-4 mt-0.5" style={{ color }}>
                <span className="uppercase font-semibold">{item.name}:</span>
                <span className="font-bold">${item.value.toFixed(2)}</span>
              </div>
            );
          })}
          
          {showBB && payload[0].payload.bbUpper && (
            <div className="text-[#F59E0B] flex flex-col border-t border-[#2E2F33]/45 mt-1.5 pt-1">
              <div className="flex justify-between">
                <span>BB_UPPER:</span>
                <span className="font-bold">${payload[0].payload.bbUpper.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>BB_LOWER:</span>
                <span className="font-bold">${payload[0].payload.bbLower.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-3 font-sans w-full">
      {/* Visual Overlay Toggles */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-[#2E2F33] bg-[#111213] rounded p-3 text-xs">
        <span className="text-[10px] text-[#A0A0A0] font-mono font-bold uppercase tracking-wider">
          Chart Technical Overlays:
        </span>
        <div className="flex flex-wrap gap-2 sm:gap-1.5 font-mono text-[10px] sm:text-[9px] font-bold w-full sm:w-auto">
          <button
            onClick={() => setShowSMA(!showSMA)}
            className={`px-3 py-2 lg:px-2 lg:py-1 rounded transition duration-200 border border-[#2E2F33] min-h-[44px] lg:min-h-0 flex items-center justify-center flex-1 sm:flex-none ${
              showSMA 
                ? "bg-[#00E599]/15 text-[#00E599] border-[#00E599]/40 font-bold" 
                : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            SMA (10)
          </button>
          <button
            onClick={() => setShowEMA(!showEMA)}
            className={`px-3 py-2 lg:px-2 lg:py-1 rounded transition duration-200 border border-[#2E2F33] min-h-[44px] lg:min-h-0 flex items-center justify-center flex-1 sm:flex-none ${
              showEMA 
                ? "bg-[#0EA5E9]/15 text-[#0EA5E9] border-[#0EA5E9]/40 font-bold" 
                : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            EMA (10)
          </button>
          <button
            onClick={() => setShowBB(!showBB)}
            className={`px-3 py-2 lg:px-2 lg:py-1 rounded transition duration-200 border border-[#2E2F33] min-h-[44px] lg:min-h-0 flex items-center justify-center flex-1 sm:flex-none ${
              showBB 
                ? "bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/40 font-bold" 
                : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            BOLLINGER BANDS (10, 2)
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full bg-[#111213]/40 p-2 rounded border border-[#2E2F33]/40">
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={data} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
            <defs>
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.2} vertical={false} />
            
            <XAxis 
              dataKey="date" 
              stroke="#6B6B6B" 
              tick={{ fill: "#6B6B6B", fontSize: 9, fontFamily: "var(--font-mono)" }}
              tickLine={false} 
              axisLine={false}
            />
            <YAxis 
              domain={[minPrice, maxPrice]} 
              stroke="#6B6B6B" 
              tick={{ fill: "#6B6B6B", fontSize: 9, fontFamily: "var(--font-mono)" }}
              tickLine={false} 
              axisLine={false}
              tickFormatter={(val) => `$${val.toFixed(0)}`}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Bollinger Bands Envelop Area Overlay */}
            {showBB && (
              <Area 
                type="monotone" 
                dataKey="bbUpper" 
                stroke="none" 
                fill="#F59E0B" 
                fillOpacity={0.03} 
                activeDot={false}
              />
            )}
            
            {showBB && (
              <Line 
                type="monotone" 
                dataKey="bbUpper" 
                stroke="#F59E0B" 
                strokeWidth={1} 
                strokeDasharray="3 3"
                dot={false}
                activeDot={false}
              />
            )}
            
            {showBB && (
              <Line 
                type="monotone" 
                dataKey="bbLower" 
                stroke="#F59E0B" 
                strokeWidth={1} 
                strokeDasharray="3 3"
                dot={false}
                activeDot={false}
              />
            )}
            
            {/* SMA Overlay */}
            {showSMA && (
              <Line 
                type="monotone" 
                dataKey="sma" 
                stroke="#00E599" 
                strokeWidth={1.5} 
                opacity={0.7}
                dot={false}
                activeDot={false}
              />
            )}

            {/* EMA Overlay */}
            {showEMA && (
              <Line 
                type="monotone" 
                dataKey="ema" 
                stroke="#0EA5E9" 
                strokeWidth={1.5} 
                opacity={0.7}
                dot={false}
                activeDot={false}
              />
            )}

            {/* Actual Curve */}
            <Line 
              name="actual"
              type="monotone" 
              dataKey="actual" 
              stroke="#0EA5E9" 
              strokeWidth={2} 
              dot={false}
              activeDot={{ r: 4, stroke: "#0EA5E9", strokeWidth: 1.5, fill: "#0C0D0D" }}
            />
            
            {/* Forecast Curve (Dotted with Glow) */}
            <Line 
              name="forecast"
              type="monotone" 
              dataKey="forecast" 
              stroke="#00E599" 
              strokeWidth={2} 
              strokeDasharray="4 4"
              dot={{ r: 2.5, stroke: "#00E599", strokeWidth: 1, fill: "#0C0D0D" }}
              filter="url(#neonGlow)"
              activeDot={{ r: 4.5, stroke: "#00E599", strokeWidth: 1.5, fill: "#0C0D0D" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
