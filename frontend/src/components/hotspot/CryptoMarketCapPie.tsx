"use client";

import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export function CryptoMarketCapPie() {
  const data = [
    { name: "Bitcoin", value: 58.87, color: "#F97316" }, // Orange
    { name: "Ethereum", value: 9.93, color: "#10B981" }, // Emerald Green
    { name: "Stablecoins", value: 5.77, color: "#3B82F6" }, // Blue
    { name: "Others", value: 25.43, color: "#6B7280" } // Gray
  ];

  // Custom Label with connector line
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
    const RADIAN = Math.PI / 185;
    const radius = innerRadius + (outerRadius - innerRadius) * 1.4;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="#EDEDED" 
        textAnchor={x > cx ? "start" : "end"} 
        dominantBaseline="central"
        className="font-mono text-[9px] font-black tracking-tighter"
      >
        {`${name}: ${(percent * 100).toFixed(2)}%`}
      </text>
    );
  };

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
      <div className="border-b border-[#2E2F33]/55 pb-3 select-none">
        <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider">
          ◇ Crypto Market Cap Share Chart
        </h3>
        <p className="text-[10px] text-[#6B6B6B] mt-1 font-sans leading-relaxed">
          Visualizing the relative market cap sizes of the largest cryptocurrencies. Bitcoin's share of the total cryptocurrency market cap is commonly called Bitcoin dominance, currently holding <strong className="text-[#00E599]">58.87%</strong>.
        </p>
      </div>

      {/* Pie Chart container */}
      <div className="h-64 w-full flex items-center justify-center relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={{ stroke: "#6B6B6B", strokeWidth: 1 }}
              label={renderCustomizedLabel}
              outerRadius={75}
              fill="#8884d8"
              dataKey="value"
              stroke="#1A1B1E"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
              itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
              formatter={(val: any) => [`${val}%`, "Dominance Share"]}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontFamily: "monospace", fontSize: 9 }}
              formatter={(value, entry: any) => {
                const item = data.find((d) => d.name === value);
                return <span className="text-[#A0A0A0] ml-1">{value} ({item?.value}%)</span>;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
