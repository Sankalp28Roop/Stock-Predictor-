"use client";

import React, { useMemo } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";
import { Info, HelpCircle } from "lucide-react";

interface PiCycleDataPoint {
  date: string;
  year: string;
  price: number;
  sma111: number;
  sma350x2: number;
}

export function PiCycleIndicator() {
  
  // Crossover milestone points to render vertical lines
  const crossovers = [
    { label: "1", date: "Q2 2013", fullDate: "Apr 5, 2013" },
    { label: "2", date: "Q4 2013", fullDate: "Dec 5, 2013" },
    { label: "3", date: "Q4 2017", fullDate: "Dec 14, 2017" },
    { label: "4", date: "Q2 2021", fullDate: "Apr 3, 2021" }
  ];

  // Ledger records for the delta comparative table (Screenshot 4 bottom)
  const historicalLedger = [
    { topDate: "Apr 5, 2013", topPrice: "$142.30", highDate: "Apr 9, 2013", highPrice: "$230.00", delta: "4" },
    { topDate: "Dec 5, 2013", topPrice: "$1,056.70", highDate: "Nov 30, 2013", highPrice: "$1,156.10", delta: "5" },
    { topDate: "Dec 14, 2017", topPrice: "$16,941", highDate: "Dec 17, 2017", highPrice: "$19,927", delta: "3" },
    { topDate: "Apr 3, 2021", topPrice: "$58,931", highDate: "Apr 14, 2021", highPrice: "$64,816", delta: "11" }
  ];

  // Pre-seed a highly realistic, smooth historical time-series of cycles
  const chartData = useMemo(() => {
    const rawMilestones = [
      { date: "Q1 2012", price: 5, sma111: 4, sma350x2: 9 },
      { date: "Q2 2012", price: 8, sma111: 7, sma350x2: 12 },
      { date: "Q3 2012", price: 12, sma111: 10, sma350x2: 15 },
      { date: "Q4 2012", price: 25, sma111: 18, sma350x2: 22 },
      
      // Top 1: Apr 2013 crossover Q2 2013
      { date: "Q1 2013", price: 70, sma111: 45, sma350x2: 40 },
      { date: "Q2 2013", price: 210, sma111: 130, sma350x2: 120 }, // crossover!
      { date: "Q3 2013", price: 110, sma111: 150, sma350x2: 180 },
      
      // Top 2: Dec 2013 crossover Q4 2013
      { date: "Q4 2013", price: 1100, sma111: 720, sma350x2: 700 }, // crossover!
      { date: "Q1 2014", price: 650, sma111: 750, sma350x2: 820 },
      { date: "Q2 2014", price: 440, sma111: 520, sma350x2: 690 },
      { date: "Q3 2014", price: 380, sma111: 420, sma350x2: 550 },
      { date: "Q4 2014", price: 310, sma111: 340, sma350x2: 440 },
      { date: "Q1 2015", price: 220, sma111: 240, sma350x2: 320 },
      { date: "Q2 2015", price: 240, sma111: 230, sma350x2: 290 },
      { date: "Q3 2015", price: 270, sma111: 260, sma350x2: 280 },
      { date: "Q4 2015", price: 360, sma111: 310, sma350x2: 320 },
      { date: "Q1 2016", price: 420, sma111: 380, sma350x2: 380 },
      { date: "Q2 2016", price: 580, sma111: 490, sma350x2: 460 },
      { date: "Q3 2016", price: 610, sma111: 580, sma350x2: 570 },
      { date: "Q4 2016", price: 820, sma111: 720, sma350x2: 690 },
      { date: "Q1 2017", price: 1050, sma111: 910, sma350x2: 850 },
      { date: "Q2 2017", price: 2400, sma111: 1750, sma350x2: 1550 },
      { date: "Q3 2017", price: 4200, sma111: 3300, sma350x2: 2800 },
      
      // Top 3: Dec 2017 crossover Q4 2017
      { date: "Q4 2017", price: 18500, sma111: 13200, sma350x2: 12500 }, // crossover!
      { date: "Q1 2018", price: 9200, sma111: 11000, sma350x2: 13500 },
      { date: "Q2 2018", price: 7500, sma111: 8200, sma350x2: 11200 },
      { date: "Q3 2018", price: 6600, sma111: 6900, sma350x2: 8900 },
      { date: "Q4 2018", price: 3800, sma111: 4400, sma350x2: 6800 },
      { date: "Q1 2019", price: 3600, sma111: 3800, sma350x2: 5200 },
      { date: "Q2 2019", price: 8500, sma111: 6200, sma350x2: 6000 },
      { date: "Q3 2019", price: 10200, sma111: 8900, sma350x2: 8100 },
      { date: "Q4 2019", price: 7300, sma111: 8100, sma350x2: 8800 },
      { date: "Q1 2020", price: 8800, sma111: 8400, sma350x2: 9200 },
      { date: "Q2 2020", price: 9200, sma111: 8900, sma350x2: 9500 },
      { date: "Q3 2020", price: 11500, sma111: 10800, sma350x2: 10500 },
      { date: "Q4 2020", price: 23000, sma111: 18500, sma350x2: 16200 },
      
      // Top 4: Apr 2021 crossover Q2 2021
      { date: "Q1 2021", price: 46000, sma111: 37500, sma350x2: 32000 },
      { date: "Q2 2021", price: 62000, sma111: 54000, sma350x2: 51000 }, // crossover!
      { date: "Q3 2021", price: 48000, sma111: 51000, sma350x2: 56000 },
      { date: "Q4 2021", price: 64000, sma111: 58000, sma350x2: 62000 },
      { date: "Q1 2022", price: 41000, sma111: 48000, sma350x2: 55000 },
      { date: "Q2 2022", price: 29000, sma111: 34000, sma350x2: 44000 },
      { date: "Q3 2022", price: 20000, sma111: 22000, sma350x2: 31000 },
      { date: "Q4 2022", price: 16800, sma111: 18500, sma350x2: 24500 },
      { date: "Q1 2023", price: 23000, sma111: 21000, sma350x2: 21500 },
      { date: "Q2 2023", price: 28000, sma111: 26800, sma350x2: 24500 },
      { date: "Q3 2023", price: 26500, sma111: 27200, sma350x2: 27900 },
      { date: "Q4 2023", price: 38000, sma111: 34500, sma350x2: 32000 },
      { date: "Q1 2024", price: 62000, sma111: 51000, sma350x2: 46000 },
      { date: "Q2 2024", price: 66000, sma111: 61000, sma350x2: 58000 },
      { date: "Q3 2024", price: 59000, sma111: 62000, sma350x2: 64000 },
      { date: "Q4 2024", price: 96000, sma111: 82000, sma350x2: 78000 },
      { date: "Q1 2025", price: 88000, sma111: 91000, sma350x2: 89000 },
      { date: "Q2 2025", price: 94000, sma111: 90000, sma350x2: 92000 },
      { date: "Q3 2025", price: 82000, sma111: 85000, sma350x2: 91000 },
      { date: "Q4 2025", price: 74000, sma111: 78000, sma350x2: 86000 },
      { date: "Q1 2026", price: 72000, sma111: 74000, sma350x2: 82000 },
      { date: "Q2 2026", price: 70870, sma111: 71500, sma350x2: 79000 }
    ];

    const data: PiCycleDataPoint[] = [];

    // Interpolate milestones smoothly for charts
    for (let i = 0; i < rawMilestones.length - 1; i++) {
      const start = rawMilestones[i];
      const end = rawMilestones[i + 1];
      const steps = 3;
      
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        
        // Log-linear interpolation
        const price = Math.exp(Math.log(start.price) + (Math.log(end.price) - Math.log(start.price)) * t);
        const sma111 = Math.exp(Math.log(start.sma111) + (Math.log(end.sma111) - Math.log(start.sma111)) * t);
        const sma350x2 = Math.exp(Math.log(start.sma350x2) + (Math.log(end.sma350x2) - Math.log(start.sma350x2)) * t);
        
        data.push({
          date: start.date,
          year: start.date.split(" ")[1],
          price,
          sma111,
          sma350x2
        });
      }
    }

    const last = rawMilestones[rawMilestones.length - 1];
    data.push({
      date: last.date,
      year: last.date.split(" ")[1],
      price: last.price,
      sma111: last.sma111,
      sma350x2: last.sma350x2
    });

    return data;
  }, []);

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-6 shadow-lg flex flex-col gap-6 font-mono select-none">
      
      {/* Header section */}
      <div className="border-b border-[#2E2F33]/55 pb-4">
        <h2 className="text-lg font-black text-[#EDEDED] uppercase tracking-wider">
          Bitcoin Pi Cycle Top Indicator
        </h2>
        <p className="text-[10px] text-[#6B6B6B] mt-0.5 font-sans leading-normal">
          Analyze Bitcoin market peaks with the Pi Cycle Top Indicator chart
        </p>
      </div>

      {/* Primary Technical Line Chart */}
      <div className="h-80 w-full relative pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 15, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.15} />
            <XAxis 
              dataKey="date" 
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false} 
              dy={8}
              tickFormatter={(val, idx) => {
                // Space labels nicely
                return idx % 6 === 0 ? val.split(" ")[1] : "";
              }}
            />
            <YAxis 
              scale="log"
              domain={[1, "auto"]}
              stroke="#6B6B6B" 
              fontSize={8} 
              tickLine={false}
              tickFormatter={(val) => `$${val.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
              labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
              itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
              formatter={(val: any, name: any) => {
                const label = name === "price" ? "Spot Price" : name === "sma111" ? "111-Day SMA" : "350-Day SMA × 2";
                return [`$${Math.round(val).toLocaleString()}`, label];
              }}
            />

            {/* Custom vertical crossover lines (Milestones) */}
            {crossovers.map((cross) => (
              <ReferenceLine
                key={cross.label}
                x={cross.date}
                stroke="#EF4444"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                label={{ 
                  value: cross.label, 
                  position: "top", 
                  fill: "#EF4444", 
                  fontFamily: "monospace", 
                  fontSize: 10, 
                  fontWeight: "bold",
                  offset: 8
                }}
              />
            ))}

            {/* Lines plotting */}
            <Line type="monotone" dataKey="price" stroke="#EDEDED" strokeWidth={1.8} dot={false} connectNulls />
            <Line type="monotone" dataKey="sma111" stroke="#F59E0B" strokeWidth={1.5} dot={false} connectNulls /> {/* 111SMA (Orange) */}
            <Line type="monotone" dataKey="sma350x2" stroke="#3B82F6" strokeWidth={1.5} dot={false} connectNulls /> {/* 350SMA*2 (Blue) */}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Description details block */}
      <div className="text-[10px] text-[#6B6B6B] border-t border-[#2E2F33]/45 pt-4 leading-relaxed font-sans select-none">
        <p className="mb-2">
          The Pi Cycle Top Indicator is a technical analysis tool designed to identify potential Bitcoin market tops, which are periods when the <strong className="text-[#EDEDED] font-mono">price of Bitcoin</strong> might be at its highest point before a significant downturn.
        </p>
        <p className="mb-2">
          The indicator uses two moving averages of Bitcoin's price:
        </p>
        <ul className="flex flex-col gap-1 list-disc pl-4 font-mono text-[9px] mb-3">
          <li>
            <strong className="text-[#EDEDED]">111-day moving average (111SMA)</strong>: A shorter-term moving average that represents the average price of Bitcoin over the past 111 days.
          </li>
          <li>
            <strong className="text-[#EDEDED]">350-day moving average times 2 (350SMA*2)</strong>: A longer-term moving average modified by multiplying the average price over the past 350 days by 2.
          </li>
        </ul>
        <p>
          The Pi Cycle Top Indicator suggests that a Bitcoin market top could be near when these two moving averages cross. Historically, such crossovers have correlated with peaks in Bitcoin's price, making it a helpful tool for traders to consider when deciding to sell.
        </p>
      </div>

      {/* Comparative Ledger Table (Screenshot 4 bottom) */}
      <div className="flex flex-col gap-3 mt-2">
        <h3 className="text-xs font-black text-[#EDEDED] uppercase border-b border-[#2E2F33]/45 pb-1.5 flex items-center gap-1">
          Historical Pi Cycle Top Indicator Data for Bitcoin
        </h3>
        <p className="text-[10px] text-[#6B6B6B] font-sans">
          The table below includes data on when the two moving averages used in the Pi Cycle Top Indicator crossed in the past and the date and price for predicted cycle highs and actual cycle highs.
        </p>

        <div className="overflow-x-auto max-h-[300px] border border-[#2E2F33] rounded-xl bg-[#0C0D0D]/30 pr-1 pl-0.5 mt-1 select-none">
          <table className="w-full text-left font-mono text-[10.5px] border-collapse min-w-[500px]">
            <thead>
              <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2.5 uppercase font-bold">
                <th className="py-2.5 px-4">PI Cycle Top Date</th>
                <th className="py-2.5 text-right">BTC Price</th>
                <th className="py-2.5 px-4 text-center">Cycle High</th>
                <th className="py-2.5 text-right">BTC Price</th>
                <th className="py-2.5 text-right pr-6 flex items-center gap-1 justify-end">
                  Δ Days <HelpCircle className="h-3 w-3 text-[#6B6B6B]" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2F33]/25 font-mono">
              {historicalLedger.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#0C0D0D]/40 transition">
                  <td className="py-3 px-4 font-bold text-[#EDEDED]">{row.topDate}</td>
                  <td className="py-3 text-right font-black text-[#A0A0A0]">{row.topPrice}</td>
                  <td className="py-3 px-4 text-center text-[#EDEDED] font-bold font-sans text-[10px]">{row.highDate}</td>
                  <td className="py-3 text-right font-black text-[#00E599]">{row.highPrice}</td>
                  <td className="py-3 text-right pr-6 font-black text-[#EDEDED]">{row.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
