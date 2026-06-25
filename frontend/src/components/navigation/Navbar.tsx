import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ChevronDown, Search, Cpu, RefreshCw, Sparkles, X, 
  Coins, LineChart, TrendingUp, ShieldAlert, Award, 
  BookOpen, HelpCircle, FileText, Settings, Wallet, 
  Calculator, Calendar, Info, BarChart3, Database, AlertCircle,
  Activity, ArrowDownUp, Globe, Percent, ShieldCheck, Landmark,
  TrendingDown, Globe2, Flame
} from "lucide-react";
import { Badge } from "../ui/Badge";
import { trendingCoins, newCoins, volatileCoins } from "../hotspot/hotspotData";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  activeTicker: string;
  activeModel: string;
  setActiveModel: (model: string) => void;
  loading: boolean;
  predictionData: any;
  handleManualRetrain: () => Promise<void>;
  tickerSearchInput: string;
  setTickerSearchInput: (val: string) => void;
  handleSearchSubmit: (e: React.FormEvent) => void;
}

export function Navbar({
  activeTab,
  setActiveTab,
  activeTicker,
  activeModel,
  setActiveModel,
  loading,
  predictionData,
  handleManualRetrain,
  tickerSearchInput,
  setTickerSearchInput,
  handleSearchSubmit
}: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<"crypto" | "stocks" | "forex" | "metals" | "exchanges" | "token_sales" | "hotspot" | null>(null);
  const [isFooterHidden, setIsFooterHidden] = useState(false);

  useEffect(() => {
    setIsFooterHidden(localStorage.getItem("is_footer_hidden") === "true");

    const handleHidden = () => setIsFooterHidden(true);
    const handleRestore = () => setIsFooterHidden(false);

    window.addEventListener("sticky-footer-hidden", handleHidden);
    window.addEventListener("restore-sticky-footer", handleRestore);

    return () => {
      window.removeEventListener("sticky-footer-hidden", handleHidden);
      window.removeEventListener("restore-sticky-footer", handleRestore);
    };
  }, []);

  const toggleDropdown = (menu: "crypto" | "stocks" | "forex" | "metals" | "exchanges" | "token_sales" | "hotspot") => {
    if (activeDropdown === menu) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(menu);
    }
  };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };

  return (
    <div className="relative w-full z-50 select-none">
      
      {/* ==================================================== */}
      {/* TOP ROW: GLOBAL HORIZONTAL NAVIGATION LINKS & SEARCH */}
      {/* ==================================================== */}
      <nav className="h-[52px] bg-[#111213] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between font-sans">
        
        {/* Navigation Categories */}
        <div className="flex items-center gap-1 md:gap-2.5 text-[10px] font-mono font-bold tracking-wider text-[#A0A0A0]">
          
          <button 
            onClick={() => toggleDropdown("crypto")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "crypto" ? "text-[#00E599]" : ""}`}
          >
            CRYPTO <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
          
          <button 
            onClick={() => toggleDropdown("stocks")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "stocks" ? "text-[#00E599]" : ""}`}
          >
            STOCKS <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
          
          <button 
            onClick={() => toggleDropdown("forex")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "forex" ? "text-[#00E599]" : ""}`}
          >
            FOREX <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
          
          <button 
            onClick={() => toggleDropdown("metals")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "metals" ? "text-[#00E599]" : ""}`}
          >
            METALS <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
          
          <button 
            onClick={() => { closeDropdown(); setActiveTab("risk"); }}
            className={`px-1.5 py-1 transition hover:text-[#00E599] ${activeTab === "risk" ? "text-[#00E599]" : ""}`}
          >
            PORTFOLIO
          </button>
          
          <button 
            onClick={() => toggleDropdown("exchanges")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "exchanges" ? "text-[#00E599]" : ""}`}
          >
            EXCHANGES <ChevronDown className="h-3 w-3 shrink-0" />
          </button>

          <button 
            onClick={() => toggleDropdown("token_sales")}
            className={`flex items-center gap-0.5 px-1.5 py-1 rounded transition hover:text-[#00E599] ${activeDropdown === "token_sales" ? "text-[#00E599]" : ""}`}
          >
            TOKEN SALES <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
          
          <button 
            onClick={() => { closeDropdown(); setActiveTab("agents"); }}
            className={`px-1.5 py-1 transition hover:text-[#00E599] ${activeTab === "agents" ? "text-[#00E599]" : ""}`}
          >
            NEWS
          </button>

          <a 
            href="/tools" 
            onClick={closeDropdown}
            className="px-1.5 py-1 transition hover:text-[#00E599]"
          >
            TOOLS
          </a>
          
          <button 
            onClick={() => toggleDropdown("hotspot")}
            className={`hidden xl:flex items-center gap-1 text-[#00E599] font-extrabold px-1.5 animate-pulse shrink-0 hover:scale-105 transition-all outline-none ${activeDropdown === "hotspot" ? "scale-105 font-black text-[#00ffaa]" : ""}`}
          >
            🔥 HOTSPOT <ChevronDown className="h-3 w-3 shrink-0" />
          </button>
        </div>

        {/* Search Bar & Neon CTA Button */}
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearchSubmit} className="relative min-w-[180px] md:min-w-[280px]">
            <input
              type="text"
              value={tickerSearchInput}
              onChange={(e) => setTickerSearchInput(e.target.value)}
              placeholder="Search for crypto, stocks, forex..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#2E2F33] bg-[#0C0D0D] font-mono text-[10px] text-[#EDEDED] placeholder-[#6B6B6B] focus:border-[#00E599] focus:outline-none transition"
            />
            <Search className="h-3.5 w-3.5 text-[#6B6B6B] absolute left-2.5 top-2" />
          </form>

          {isFooterHidden && (
            <button
              onClick={() => {
                localStorage.setItem("is_footer_hidden", "false");
                window.dispatchEvent(new Event("restore-sticky-footer"));
              }}
              className="flex items-center justify-center gap-1 px-2.5 py-1.5 border border-[#2E2F33] hover:border-[#00E599]/50 text-[#A0A0A0] hover:text-[#00E599] font-mono text-[9px] font-bold uppercase tracking-wider rounded-lg transition duration-200 cursor-pointer"
              style={{ minHeight: "44px" }}
              title="Restore dismissed sticky footer"
              type="button"
            >
              Restore Footer
            </button>
          )}

          <button className="hidden sm:flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider rounded-lg hover:bg-[#00B87A] transition duration-200 shadow-[0_0_12px_rgba(0,229,153,0.3)]">
            <Sparkles className="h-3 w-3 shrink-0" />
            Neon Premium
          </button>
        </div>
      </nav>

      {/* ==================================================== */}
      {/* FULL-WIDTH MEGA-MENU DROPDOWN PANELS */}
      {/* ==================================================== */}
      {activeDropdown && (
        <div className="absolute top-[52px] left-0 right-0 w-full bg-[#1A1B1E] border-b border-[#00E599]/40 shadow-[0_15px_30px_rgba(0,0,0,0.6)] z-50 animate-[slideDown_0.2s_ease-out] font-sans pb-6">
          <div className="max-w-7xl mx-auto px-8 pt-6 grid grid-cols-1 md:grid-cols-12 gap-8 relative select-none">
            
            {/* Close Button top-right */}
            <button 
              onClick={closeDropdown}
              className="absolute top-4 right-8 flex items-center gap-1 text-[#6B6B6B] hover:text-[#EDEDED] font-mono text-[9.5px] transition"
            >
              <X className="h-3.5 w-3.5" /> Close
            </button>

            {/* ==================== CRYPTO DROPDOWN ==================== */}
            {activeDropdown === "crypto" && (
              <>
                {/* Column 1: Cryptocurrency Market */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Cryptocurrency Market
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <a href="/hotspot" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Coins className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">All Cryptocurrency</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Explore live prices and data for all cryptocurrencies</span>
                      </div>
                    </a>

                    <a href="/#predictions" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Crypto Predictions</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Find out where the crypto market could be headed</span>
                      </div>
                    </a>

                    <a href="/hotspot" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <BarChart3 className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Market Overview</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Track key market data, trends, and performance insights</span>
                      </div>
                    </a>

                    <a href="/hotspot/heatmap" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Cpu className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Crypto Heatmap</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Squarified asset sector matrix tree mapped by relative capitalization</span>
                      </div>
                    </a>

                    <a href="/hotspot" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <TrendingUp className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Gainers & Losers</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">View the top and worst-performing assets in the market</span>
                      </div>
                    </a>

                    <a href="/hotspot" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Info className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Undervalued</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Discover long and short investment opportunities</span>
                      </div>
                    </a>

                    <a href="#token-sales" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Database className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">All Token Sales</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Stay updated on upcoming and ongoing token sales</span>
                      </div>
                    </a>

                    <a href="#exchanges" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <ArrowDownUp className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Exchanges</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Compare trading, security, and listing data across exchanges</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Column 2: Popular Tools */}
                <div className="md:col-span-4 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Tools
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <a href="#portfolio" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Wallet className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Portfolio</span>
                    </a>
                    
                    <a href="#watchlist" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Award className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Watchlist</span>
                    </a>

                    <a href="#alerts" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Crypto Alerts</span>
                    </a>

                    <a href="#profit" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calculator className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Profit Calculator</span>
                    </a>

                    <a href="#apy" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Percent className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">APY Calculator</span>
                    </a>

                    <a href="#dca" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Percent className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">DCA Calculator</span>
                    </a>

                    <a href="#historical" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Database className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Historical Data</span>
                    </a>

                    <a href="#calendar" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calendar className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Event Calendar</span>
                    </a>
                  </div>
                </div>

                {/* Column 3: Popular Articles */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Articles
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3 font-mono text-[10px]">
                    <a href="#best-buy" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Award className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Crypto to Buy</span>
                    </a>
                    
                    <a href="#best-exchanges" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <ArrowDownUp className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Crypto Exchanges</span>
                    </a>

                    <a href="#best-wallets" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Wallet className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Hardware Wallets</span>
                    </a>

                    <a href="#best-casinos" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Globe className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Crypto Casinos</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== STOCKS DROPDOWN ==================== */}
            {activeDropdown === "stocks" && (
              <>
                {/* Column 1: Stock Market */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Stock Market
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <a href="#all-stocks" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Coins className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">All Stocks</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Explore live prices and other market data for all stocks</span>
                      </div>
                    </a>

                    <a href="#stock-forecast" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Stock Forecast</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Find out where the stock market could be headed</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Column 2: Popular Tools */}
                <div className="md:col-span-4 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Tools
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <a href="#portfolio" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Wallet className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Portfolio</span>
                    </a>
                    
                    <a href="#watchlist" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Award className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Watchlist</span>
                    </a>

                    <a href="#dividend-calc" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calculator className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Dividend Calculator</span>
                    </a>

                    <a href="#profit-calc" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calculator className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Stock Profit</span>
                    </a>

                    <a href="#split-calc" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calculator className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Stock Split</span>
                    </a>

                    <a href="#dca" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Percent className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">DCA Calculator</span>
                    </a>
                  </div>
                </div>

                {/* Column 3: Popular Articles */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Articles
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3 font-mono text-[10px]">
                    <a href="#best-stocks" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Award className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Stocks to Buy</span>
                    </a>
                    
                    <a href="#best-dividends" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <LineChart className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Dividend Stocks</span>
                    </a>

                    <a href="#under-5" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Coins className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Stocks Under $5</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== FOREX DROPDOWN ==================== */}
            {activeDropdown === "forex" && (
              <>
                {/* Column 1: Forex Market */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Forex Market
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <a href="#all-forex" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Globe className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">All Forex Pairs</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Explore live exchange rates for all major forex pairs</span>
                      </div>
                    </a>

                    <a href="#forex-forecast" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Forex Forecasts</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Discover algorithmic predictions for upcoming forex movements</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Column 2: Popular Tools */}
                <div className="md:col-span-4 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Tools
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <a href="#portfolio" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Wallet className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Portfolio</span>
                    </a>
                    
                    <a href="#watchlist" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Award className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Watchlist</span>
                    </a>
                  </div>
                </div>

                {/* Column 3: Popular Articles */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Articles
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3 font-mono text-[10px]">
                    <a href="#forex-brokers" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Landmark className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Forex Brokers</span>
                    </a>
                    
                    <a href="#forex-copiers" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <ArrowDownUp className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Forex Trade Copiers</span>
                    </a>

                    <a href="#forex-demo" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Globe className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Forex Demo Trading</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== METALS DROPDOWN ==================== */}
            {activeDropdown === "metals" && (
              <>
                {/* Column 1: Precious Metals Market */}
                <div className="md:col-span-5 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Precious Metals Market
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <a href="#gold-price" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Coins className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Gold Price</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Explore the live price of gold by different weights and units</span>
                      </div>
                    </a>

                    <a href="#gold-forecast" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Gold Forecast</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Discover algorithmic prediction for upcoming gold movements</span>
                      </div>
                    </a>

                    <a href="#silver-price" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Coins className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Silver Price</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Explore the live price of silver by different weights and units</span>
                      </div>
                    </a>

                    <a href="#silver-forecast" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Silver Forecast</span>
                        <span className="text-[9px] text-[#6B6B6B] block mt-0.5 leading-snug">Discover algorithmic prediction for upcoming silver movements</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Column 2: Popular Tools */}
                <div className="md:col-span-4 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Tools
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <a href="#portfolio" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Wallet className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">My Portfolio</span>
                    </a>
                    
                    <a href="#profit-calc" onClick={closeDropdown} className="group flex items-center gap-2 p-1.5 rounded hover:bg-[#0C0D0D]/40 transition text-[#EDEDED] hover:text-[#00E599]">
                      <Calculator className="h-3.5 w-3.5 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="text-[10.5px] font-semibold">Profit Calculator</span>
                    </a>
                  </div>
                </div>

                {/* Column 3: Popular Articles */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Articles
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3 font-mono text-[10px]">
                    <a href="#gold-platforms" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Landmark className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Gold Trading Platforms</span>
                    </a>
                    
                    <a href="#gold-bar" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <BarChart3 className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Gold Bar Value</span>
                    </a>

                    <a href="#silver-bar" onClick={closeDropdown} className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition">
                      <BarChart3 className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Silver Bar Value</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== EXCHANGES DROPDOWN ==================== */}
            {activeDropdown === "exchanges" && (
              <>
                {/* Column 1: Featured Spotlight Exchange (Left) */}
                <div className="md:col-span-6 flex gap-6 p-4 bg-[#0C0D0D]/40 rounded-xl border border-[#2E2F33]/55">
                  <div className="flex flex-col gap-3 flex-1 select-none">
                    <div className="h-10 w-28 bg-[#1A1B1E] border border-[#2E2F33] rounded-lg flex items-center justify-center p-2">
                      <span className="font-sans font-black text-amber-500 text-xs uppercase tracking-widest">
                        ◇ BINANCE
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#EDEDED] font-mono">Binance</h4>
                      <p className="text-[10px] text-[#6B6B6B] leading-snug mt-1 max-w-xs">
                        Trade, earn and stake: Institutional All-in-One advanced crypto assets management platform
                      </p>
                    </div>
                    <button className="w-fit px-4 py-1.5 border border-[#2E2F33] hover:border-[#00E599] hover:bg-[#00E599]/10 text-[9px] font-mono font-bold text-[#A0A0A0] hover:text-[#00E599] transition duration-200 uppercase rounded">
                      START EARNING
                    </button>
                  </div>
                  
                  <div className="w-px bg-[#2E2F33]/80" />

                  <div className="flex flex-col gap-2 flex-1 justify-center">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      All Exchanges
                    </span>
                    <p className="text-[10px] text-[#6B6B6B] leading-normal">
                      We support <strong className="text-[#EDEDED]">417</strong> institutional exchanges with a combined 24h trading volume of <strong className="text-[#00E599] font-mono">$105.61B</strong>.
                    </p>
                    <button onClick={closeDropdown} className="w-full mt-2 py-2 rounded bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider hover:bg-[#00B87A] transition active:scale-95">
                      View All Exchanges (417)
                    </button>
                  </div>
                </div>

                {/* Column 2: Quick Links (Right) */}
                <div className="md:col-span-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Exchange Venues
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <a href="#exchanges" onClick={closeDropdown} className="group p-2 rounded hover:bg-[#0C0D0D]/50 border border-transparent hover:border-[#2E2F33]/40 transition">
                      <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Coinbase Pro</span>
                      <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5">Top North American regulated fiat ramp</span>
                    </a>
                    <a href="#exchanges" onClick={closeDropdown} className="group p-2 rounded hover:bg-[#0C0D0D]/50 border border-transparent hover:border-[#2E2F33]/40 transition">
                      <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">OKX Spot</span>
                      <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5">Advanced global derivative exchange pools</span>
                    </a>
                    <a href="#exchanges" onClick={closeDropdown} className="group p-2 rounded hover:bg-[#0C0D0D]/50 border border-transparent hover:border-[#2E2F33]/40 transition">
                      <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">Kraken Terminal</span>
                      <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5">High liquidity margins & secure staking</span>
                    </a>
                    <a href="#exchanges" onClick={closeDropdown} className="group p-2 rounded hover:bg-[#0C0D0D]/50 border border-transparent hover:border-[#2E2F33]/40 transition">
                      <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">KuCoin Core</span>
                      <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5">Fast matching systems for low cap gems</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== TOKEN SALES DROPDOWN ==================== */}
            {activeDropdown === "token_sales" && (
              <>
                {/* Column 1: Token Sales Categories */}
                <div className="md:col-span-8 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Token Sale Listings
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <a href="#token-sales" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Database className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">All Token Sales</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Comprehensive list of all upcoming/completed sales</span>
                      </div>
                    </a>

                    <a href="#ico" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Sparkles className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">ICO List</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Catch the hottest upcoming Initial Coin Offerings</span>
                      </div>
                    </a>

                    <a href="#ieo" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Coins className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">IEO List</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Token sales organized directly inside active exchanges</span>
                      </div>
                    </a>

                    <a href="#sto" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <ShieldCheck className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">STO List</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Track fully regulated security token offerings</span>
                      </div>
                    </a>

                    <a href="#ido" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Globe2 className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#00E599] transition block">IDO List</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Follow Initial DEX Offerings with our IDO calendars</span>
                      </div>
                    </a>

                    <a href="#parachains" onClick={closeDropdown} className="group flex gap-2.5 p-2 rounded hover:bg-[#0C0D0D]/50 transition">
                      <Cpu className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10.5px] font-bold text-[#EDEDED] group-hover:text-[#0EA5E9] transition block">Parachain Auctions</span>
                        <span className="text-[8.5px] text-[#6B6B6B] block mt-0.5 leading-snug">Crowdloans tracking on Polkadot, Kusama, and more</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Column 2: Popular Articles */}
                <div className="md:col-span-4 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      Popular Articles
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3.5 font-mono text-[10px]">
                    <a href="#best-presales" onClick={closeDropdown} className="group flex items-center gap-2 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Award className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best Crypto Presales</span>
                    </a>
                    
                    <a href="#best-new" onClick={closeDropdown} className="group flex items-center gap-2 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Sparkles className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">Best New Crypto Projects</span>
                    </a>

                    <a href="#find-meme" onClick={closeDropdown} className="group flex items-center gap-2 text-[#EDEDED] hover:text-[#00E599] transition">
                      <Coins className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <span className="font-bold">How to Find New Meme Coins Early</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* ==================== HOTSPOT DROPDOWN ==================== */}
            {activeDropdown === "hotspot" && (
              <>
                {/* Column 1: Trending Today */}
                <div className="md:col-span-3 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#00E599] uppercase tracking-wider flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                      Trending Cryptos
                    </span>
                    <Badge variant="neutral" className="text-[8px] bg-[#00E599]/10 text-[#00E599] border-none font-mono">POPULAR</Badge>
                  </div>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[160px] overflow-y-auto scroller-subtle pr-1">
                    {trendingCoins.slice(0, 5).map((coin) => (
                      <li key={coin.rank} className="flex items-center justify-between font-mono text-[10px] py-1 border-b border-[#2E2F33]/20 last:border-b-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#6B6B6B] text-[8px]">{coin.rank}</span>
                          <span className="font-extrabold text-[#EDEDED]">{coin.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[70px]">{coin.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="font-bold text-[#EDEDED]">{coin.price}</span>
                          <span className={`text-[8.5px] font-bold ${coin.change24h > 0 ? "text-[#00E599]" : "text-red-500"}`}>
                            {coin.change24h > 0 ? "+" : ""}{coin.change24h}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/hotspot/trending" 
                    onClick={closeDropdown} 
                    className="mt-2 text-center text-[10px] font-mono font-bold text-[#0C0D0D] bg-[#00E599] hover:bg-[#00B87A] py-2 rounded-lg transition min-h-[44px] flex items-center justify-center font-sans tracking-wide"
                  >
                    View Top 200 Trending
                  </Link>
                </div>

                {/* Column 2: New Listings */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#0EA5E9] uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      New Crypto Releases
                    </span>
                    <Badge variant="neutral" className="text-[8px] bg-[#0EA5E9]/10 text-[#0EA5E9] border-none font-mono">NEW</Badge>
                  </div>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[160px] overflow-y-auto scroller-subtle pr-1">
                    {newCoins.slice(0, 5).map((coin) => (
                      <li key={coin.rank} className="flex items-center justify-between font-mono text-[10px] py-1 border-b border-[#2E2F33]/20 last:border-b-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#6B6B6B] text-[8px]">{coin.rank}</span>
                          <span className="font-extrabold text-[#EDEDED]">{coin.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[70px]">{coin.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="font-bold text-[#EDEDED]">{coin.price}</span>
                          <span className={`text-[8.5px] font-bold ${coin.change24h > 0 ? "text-[#00E599]" : coin.change24h < 0 ? "text-red-500" : "text-[#A0A0A0]"}`}>
                            {coin.change24h > 0 ? "+" : ""}{coin.change24h}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/hotspot/new" 
                    onClick={closeDropdown} 
                    className="mt-2 text-center text-[10px] font-mono font-bold text-[#0C0D0D] bg-[#0EA5E9] hover:bg-[#0284C7] py-2 rounded-lg transition min-h-[44px] flex items-center justify-center font-sans tracking-wide"
                  >
                    View 200 New Listings
                  </Link>
                </div>

                {/* Column 3: Volatile */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-wider flex items-center gap-1">
                      <Activity className="h-3.5 w-3.5 text-red-500" />
                      Volatility Index
                    </span>
                    <Badge variant="neutral" className="text-[8px] bg-red-500/10 text-red-500 border-none font-mono">RISKY</Badge>
                  </div>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[160px] overflow-y-auto scroller-subtle pr-1">
                    {volatileCoins.slice(0, 5).map((coin) => (
                      <li key={coin.rank} className="flex items-center justify-between font-mono text-[10px] py-1 border-b border-[#2E2F33]/20 last:border-b-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#6B6B6B] text-[8px]">{coin.rank}</span>
                          <span className="font-extrabold text-[#EDEDED]">{coin.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[70px]">{coin.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="font-bold text-[#0EA5E9]">{coin.volatility}%</span>
                          <span className={`text-[8.5px] font-bold ${coin.change24h > 0 ? "text-[#00E599]" : "text-red-500"}`}>
                            {coin.change24h > 0 ? "+" : ""}{coin.change24h}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/hotspot/volatile" 
                    onClick={closeDropdown} 
                    className="mt-2 text-center text-[10px] font-mono font-bold text-[#0C0D0D] bg-red-500 hover:bg-red-600 py-2 rounded-lg transition min-h-[44px] flex items-center justify-center font-sans tracking-wide"
                  >
                    View Volatility Index
                  </Link>
                </div>

                {/* Column 4: More Analytics */}
                <div className="md:col-span-3 border-l border-[#2E2F33]/60 pl-6 flex flex-col gap-4">
                  <div className="border-b border-[#2E2F33] pb-2">
                    <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                      More Analytics
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-3 font-mono text-[10.5px]">
                    <Link 
                      href="/hotspot/heatmap" 
                      onClick={closeDropdown} 
                      className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition min-h-[44px] px-1 rounded hover:bg-[#0C0D0D]/30"
                    >
                      <Cpu className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#0EA5E9] transition shrink-0" />
                      <div>
                        <span className="font-bold block">Crypto Heatmap</span>
                        <span className="text-[8px] text-[#6B6B6B] block font-sans mt-0.5">Market Cap weighted treemap</span>
                      </div>
                    </Link>
                    
                    <Link 
                      href="/hotspot/indicators" 
                      onClick={closeDropdown} 
                      className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition min-h-[44px] px-1 rounded hover:bg-[#0C0D0D]/30"
                    >
                      <Activity className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <div>
                        <span className="font-bold block">More Indicators</span>
                        <span className="text-[8px] text-[#6B6B6B] block font-sans mt-0.5">Sentiment & Rainbow models</span>
                      </div>
                    </Link>

                    <Link 
                      href="/hotspot" 
                      onClick={closeDropdown} 
                      className="group flex items-center gap-2.5 text-[#EDEDED] hover:text-[#00E599] transition min-h-[44px] px-1 rounded hover:bg-[#0C0D0D]/30"
                    >
                      <BarChart3 className="h-4 w-4 text-[#6B6B6B] group-hover:text-[#00E599] transition shrink-0" />
                      <div>
                        <span className="font-bold block">Market Overview</span>
                        <span className="text-[8px] text-[#6B6B6B] block font-sans mt-0.5">Overview Matrix & Gauges</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* BOTTOM ROW: TAB TITLE, DRIFT TELEMETRY & MODEL PIPELINE SWITCH */}
      {/* ==================================================== */}
      <header className="h-[56px] border-b border-[#2E2F33]/80 px-6 flex items-center justify-between bg-[#0C0D0D]">
        <div className="flex items-center gap-4">
          <h1 className="font-sans text-sm font-bold text-[#EDEDED] uppercase tracking-wide">
            {activeTab === "dashboard" && `${activeTicker} // Analytics Workstation`}
            {activeTab === "ai-center" && `${activeTicker} // Deep Neural Forecaster`}
            {activeTab === "risk" && "Fund Portfolio Risk Telemetry"}
            {activeTab === "agents" && `${activeTicker} // NLP Debate Room`}
            {activeTab === "gamification" && "Neon Capital Tournament"}
            {activeTab === "trendlyne" && `${activeTicker} // Trendlyne Financial Intelligence`}
          </h1>

          {/* Drift Telemetry Banner */}
          {activeTab === "ai-center" && predictionData && (
            <div className="flex items-center gap-2 bg-[#242528] border border-[#2E2F33] rounded px-3 py-1 text-[10px] font-mono">
              <span className="text-[#6B6B6B]">DRIFT TELEMETRY:</span>
              <span className={predictionData.r2_score > 0.65 ? "text-[#00E599]" : "text-[#F59E0B]"}>
                MAE {predictionData.r2_score > 0.65 ? "0.854 (STABLE)" : "2.842 (DRIFTING)"}
              </span>
              <button 
                onClick={handleManualRetrain}
                className="ml-2 hover:text-[#00E599] transition flex items-center gap-1 border-l border-[#2E2F33] pl-2 text-[#A0A0A0]"
              >
                <RefreshCw className="h-3 w-3 animate-spin-slow" /> RETRAIN MODEL
              </button>
            </div>
          )}
        </div>

        {/* Pipeline Controls */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#A0A0A0] font-mono uppercase tracking-wider">MODEL PIPELINE:</span>
          <div className="flex rounded border border-[#2E2F33] bg-[#242528]/45 p-0.5 font-mono text-[9px] font-bold">
            <button
              onClick={() => setActiveModel("random_forest")}
              className={`px-2 py-1 rounded transition duration-200 ${
                activeModel === "random_forest" ? "bg-[#00E599] text-[#0C0D0D]" : "text-[#A0A0A0] hover:text-[#EDEDED]"
              }`}
            >
              RANDOM FOREST
            </button>
            <button
              onClick={() => setActiveModel("lstm")}
              className={`px-2 py-1 rounded transition duration-200 ${
                activeModel === "lstm" ? "bg-[#00E599] text-[#0C0D0D]" : "text-[#A0A0A0] hover:text-[#EDEDED]"
              }`}
            >
              LSTM RNN
            </button>
          </div>
          
          <button 
            onClick={handleManualRetrain}
            disabled={loading}
            className="p-1.5 rounded border border-[#2E2F33] hover:border-[#EDEDED] bg-[#242528]/20 transition flex items-center justify-center disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[#EDEDED] ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </header>

    </div>
  );
}
