"use client";

import React from "react";
import { ArrowLeft, Calculator, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

interface CalculatorItem {
  name: string;
  href: string;
}

interface CalculatorCategory {
  title: string;
  items: CalculatorItem[];
}

export default function ToolsHub() {
  const categories: CalculatorCategory[] = [
    {
      title: "Crypto Calculators",
      items: [
        { name: "Crypto Profit Calculator", href: "#" },
        { name: "Crypto Market Cap Calculator", href: "#" },
        { name: "Crypto Position Size Calculator", href: "#" },
        { name: "Crypto APY Calculator", href: "#" },
        { name: "Crypto APR Calculator", href: "#" },
      ],
    },
    {
      title: "Stocks Calculators",
      items: [
        { name: "Stock Profit Calculator", href: "#" },
        { name: "Stock Average Calculator", href: "#" },
        { name: "Stock Split Calculator", href: "#" },
        { name: "Reverse Stock Split Calculator", href: "#" },
      ],
    },
    {
      title: "Dividend Calculators",
      items: [
        { name: "Dividend Calculator", href: "#" },
        { name: "Dividend Payout Ratio Calculator", href: "#" },
      ],
    },
    {
      title: "Earnings Calculators",
      items: [
        { name: "Earnings Per Share Calculator", href: "#" },
        { name: "Price Earnings Ratio Calculator", href: "#" },
      ],
    },
    {
      title: "Sales Calculators",
      items: [
        { name: "Profit Margin Calculator", href: "#" },
        { name: "Markup Calculator", href: "#" },
      ],
    },
    {
      title: "Bond Calculators",
      items: [
        { name: "Bond Value Calculator", href: "#" },
        { name: "Bond Yield Calculator", href: "#" },
        { name: "Bond Yield to Maturity Calculator", href: "#" },
        { name: "Tax Equivalent Yield Calculator", href: "#" },
      ],
    },
    {
      title: "Options Calculators",
      items: [
        { name: "Options Profit Calculator", href: "#" },
      ],
    },
    {
      title: "Mortgage & Loan Calculators",
      items: [
        { name: "Mortgage Calculator", href: "#" },
        { name: "Mortgage Recast Calculator", href: "#" },
        { name: "Mortgage Payoff Calculator", href: "#" },
        { name: "Mortgage Balloon Calculator", href: "#" },
        { name: "Land Loan Calculator", href: "#" },
        { name: "Mobile Home Mortgage Calculator", href: "#" },
        { name: "Payday Loan Calculator", href: "#" },
        { name: "Interest Only Payment Calculator", href: "#" },
      ],
    },
    {
      title: "Portfolio Calculators",
      items: [
        { name: "Dollar Cost Average Calculator", href: "#" },
        { name: "Asset Allocation Calculator", href: "#" },
        { name: "Annualized Return Calculator", href: "#" },
      ],
    },
    {
      title: "Precious Metal Calculators",
      items: [
        { name: "Precious Metal Profit Calculator", href: "#" },
        { name: "Scrap Gold Calculator", href: "#" },
        { name: "Scrap Silver Calculator", href: "#" },
      ],
    },
    {
      title: "More Calculators",
      items: [
        { name: "NPER Calculator", href: "#" },
        { name: "APR to APY Calculator", href: "#" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0C0D0D] text-[#EDEDED] font-sans antialiased selection:bg-[#00E599]/30 pb-16">
      
      {/* Header Bar */}
      <header className="h-[56px] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between bg-[#111213] select-none">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0A0A0] hover:text-[#00E599] transition">
            <ArrowLeft className="h-3.5 w-3.5" /> BACK TO TERMINAL
          </Link>
          <span className="h-4 w-px bg-[#2E2F33]" />
          <h1 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
            <Calculator className="h-4 w-4 text-[#00E599]" />
            Calculators Hub
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="success" className="text-[7px] py-0.5 px-2 bg-[#00E599]/15 border border-[#00E599]/35 text-[#00E599] font-mono">
            QUALIFIED CORE
          </Badge>
        </div>
      </header>

      {/* Main Core View Area */}
      <main className="max-w-7xl mx-auto px-8 mt-8">
        
        {/* Title Area */}
        <div className="border-b border-[#2E2F33]/70 pb-6 mb-8 select-none">
          <h2 className="text-2xl font-bold font-sans tracking-wide text-[#EDEDED]">
            Financial Tools & Calculators
          </h2>
          <p className="text-xs text-[#6B6B6B] mt-1.5 max-w-2xl leading-relaxed">
            Access a comprehensive catalog of professional quantitative math calculators to evaluate and stress-test your asset allocations, compound staking dividends, options spreads, and premium equity holdings.
          </p>
        </div>

        {/* Directory Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              className="bg-[#1A1B1E] border border-[#2E2F33] hover:border-[#00E599]/40 rounded-xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_25px_rgba(0,229,153,0.05)] transition-all duration-300 flex flex-col gap-3 group"
            >
              <h3 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider border-b border-[#2E2F33]/55 pb-2 flex items-center justify-between">
                <span>{cat.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all" />
              </h3>
              
              <ul className="flex flex-col gap-2 pl-0.5 font-sans">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <a 
                      href={item.href}
                      className="text-[11px] text-[#A0A0A0] hover:text-[#00E599] hover:pl-1 transition-all duration-150 flex items-center gap-1.5 leading-normal"
                    >
                      <span className="text-[#6B6B6B] font-mono text-[9px] select-none">•</span>
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </main>

    </div>
  );
}

// Minimal Badge replacement helper since it's Next.js page level imports
function Badge({ children, variant, className }: any) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${className}`}>
      {children}
    </span>
  );
}
