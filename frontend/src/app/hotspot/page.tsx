"use client";

import React, { useState, useEffect } from "react";
import { 
  TrendingUp, TrendingDown, ArrowLeft, Coins, Sparkles, Percent, 
  Award, Gauge, Sliders, ChevronDown, Check, AlertCircle, ArrowUpRight, 
  Flame, BarChart3, ShieldCheck, Activity, Target, Zap, DollarSign, Clock,
  Calendar, Info, Landmark, Layers, Grid
} from "lucide-react";
import Link from "next/link";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, Cell, CartesianGrid, ReferenceLine, ReferenceDot
} from "recharts";

// Import Hotspot Analytics Sub-components
import { SectorMarketCap } from "../../components/hotspot/SectorMarketCap";
import { CryptoMarketCapPie } from "../../components/hotspot/CryptoMarketCapPie";
import { BitcoinDominance } from "../../components/hotspot/BitcoinDominance";
import { FearAndGreedSuite } from "../../components/hotspot/FearAndGreedSuite";
import { VolumeTracker } from "../../components/hotspot/VolumeTracker";
import { BtcMarketCapRegime } from "../../components/hotspot/BtcMarketCapRegime";
import { CryptoTreemap } from "../../components/hotspot/CryptoTreemap";
import { trendingCoins, newCoins, volatileCoins } from "../../components/hotspot/hotspotData";


interface TokenOverview {
  symbol: string;
  name: string;
  price: string;
  change24h: number;
}

interface GainersLosersItem {
  rank: number;
  symbol: string;
  name: string;
  price: number;
  change: number;
}

export default function HotspotHub() {
  // Main Category Tab Selection
  const [selectedSubTab, setSelectedSubTab] = useState<"Market Overview" | "Gainers & Losers" | "Market Cap" | "Bitcoin Dominance" | "Fear & Greed" | "Oversold Index" | "Crypto Volume" | "Bitcoin Market Cap" | "Crypto Heatmap">("Market Overview");
  const [moreDropdownOpen, setMoreDropdownOpen] = useState<boolean>(false);
  
  // Secondary state toggles
  const [activeInterval, setActiveInterval] = useState<"1H" | "24H" | "7D" | "1M">("24H");
  const [marketCapTimeline, setMarketCapTimeline] = useState<"24H" | "7D" | "1M" | "ALL">("ALL");

  // Twin Interactive Calculators React States
  const [bullInvestment, setBullInvestment] = useState<number>(10.00);
  const [bullDate, setBullDate] = useState<string>("2010-07-17");
  const [bearInvestment, setBearInvestment] = useState<number>(10.00);
  const [bearDate, setBearDate] = useState<string>("2022-04-05");

  // Transaction Modal state
  const [transactionModal, setTransactionModal] = useState<{
    isOpen: boolean;
    symbol: string;
    action: "LONG" | "SHORT";
    price: string;
  } | null>(null);

  const [tradeSuccess, setTradeSuccess] = useState<boolean>(false);

  // Dynamic calculations for Bull Simulation (BTC in July 2010)
  const getBullROI = () => {
    let historicalPrice = 0.08;
    if (bullDate === "2015-01-15") historicalPrice = 250.00;
    if (bullDate === "2020-12-15") historicalPrice = 27000.00;
    
    const currentBTCPrice = 70870.00;
    const shareCount = bullInvestment / historicalPrice;
    const currentValue = shareCount * currentBTCPrice;
    const profit = currentValue - bullInvestment;
    const roiPct = (profit / bullInvestment) * 100;
    
    return { profit, roiPct, currentValue };
  };

  // Dynamic calculations for Bear Simulation (LUNC in April 2022 short)
  const getBearROI = () => {
    let historicalPrice = 119.01;
    if (bearDate === "2022-11-15") historicalPrice = 0.00015;

    const currentLUNCPrice = 0.00008035;
    const priceDeclinePct = ((historicalPrice - currentLUNCPrice) / historicalPrice) * 100;
    const profit = bearInvestment * (priceDeclinePct / 100);
    const roiPct = priceDeclinePct;
    
    return { profit, roiPct, currentValue: bearInvestment + profit };
  };

  const bullROI = getBullROI();
  const bearROI = getBearROI();

  // Helper formatter for figures
  const formatMoney = (val: number) => {
    if (val >= 1000000) {
      return `$${(val / 1000000).toFixed(2)}M`;
    }
    return `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Sparkline-like preseeded timeline charts data (Market Cap & Bitcoin Cap)
  const marketCapChartData = [
    { year: "2013", cap: 10.24, btcCap: 8.5 },
    { year: "2014", cap: 5.23, btcCap: 4.1 },
    { year: "2015", cap: 6.97, btcCap: 5.2 },
    { year: "2016", cap: 17.17, btcCap: 14.5 },
    { year: "2017", cap: 587.79, btcCap: 320.0 },
    { year: "2018", cap: 122.87, btcCap: 85.0 },
    { year: "2019", cap: 187.31, btcCap: 130.0 },
    { year: "2020", cap: 741.31, btcCap: 550.0 },
    { year: "2021", cap: 2180.0, btcCap: 1180.0 },
    { year: "2022", cap: 792.98, btcCap: 380.0 },
    { year: "2023", cap: 1630.0, btcCap: 810.0 },
    { year: "2024", cap: 3260.0, btcCap: 1680.0 },
    { year: "2025", cap: 2970.0, btcCap: 1550.0 },
    { year: "2026", cap: 2430.0, btcCap: 1430.0 }
  ];

  // 13 Historic Marker Flags denoting shaped sector events
  const historicShapedEvents = [
    { id: 1, date: "Nov 28, 2012", title: "First Bitcoin halving", desc: "Block reward drops from 50 to 25 BTC, initiating structural supply squeezes." },
    { id: 2, date: "Feb 7, 2014", title: "Mt. Gox suspends withdrawals", desc: "Top Tokyo exchange collapses after losing 850,000 BTC to cyber hacks." },
    { id: 3, date: "Jun 17, 2016", title: "The DAO gets hacked", desc: "Ethereum smart contract vulnerability leads to 3.6M ETH drain and fork." },
    { id: 4, date: "Jul 9, 2016", title: "Second Bitcoin halving", desc: "Block rewards drop to 12.5 BTC, tightening supply factor bounds." },
    { id: 5, date: "Aug 1, 2017", title: "Bitcoin Cash hard fork", desc: "Scalability split maps blocks sizes expansion to 8MB in chain fork." },
    { id: 6, date: "May 11, 2020", title: "Third Bitcoin halving", desc: "Rewards decrease to 6.25 BTC amidst macro liquidity expansions." },
    { id: 7, date: "Oct 21, 2020", title: "PayPal integrates crypto", desc: "Provides millions of retail accounts access to buy/sell digital assets." },
    { id: 8, date: "Feb 8, 2021", title: "Tesla allocates to Bitcoin", desc: "Tesla records a massive $1.5B balance sheet cash allocation into BTC." },
    { id: 9, date: "Sep 15, 2021", title: "Ethereum proof-of-stake merge", desc: "Consensus shifts to PoS, slashing network energy use by 99.95%." },
    { id: 10, date: "May 9, 2022", title: "UST peg collapse", desc: "Algorithmic stablecoin falls, erasing $40B in Terra ecosystem value." },
    { id: 11, date: "Nov 8, 2022", title: "FTX exchange insolvency", desc: "Cascading liquidity deficits trigger rapid international bankruptcy filings." },
    { id: 12, date: "Jan 1, 2024", title: "SEC Spot ETF approvals", desc: "Institutional products open trillions in traditional equity pool gates." },
    { id: 13, date: "Apr 19, 2024", title: "Fourth Bitcoin halving", desc: "Block reward drops to 3.125 BTC, tightening long-term reserves models." }
  ];

  // Asset comparison Bar Chart metrics data
  const comparisonBarData = [
    { name: "U.S. Stocks", cap: 58.00, color: "#EF4444" },
    { name: "U.S. Dollar", cap: 21.35, color: "#10B981" },
    { name: "Gold", cap: 17.85, color: "#F59E0B" },
    { name: "Crypto", cap: 2.43, color: "#3B82F6" },
    { name: "Bitcoin", cap: 1.43, color: "#F97316" }
  ];

  // Year-over-year Change Tracker Timeline
  const yearlyChangeList = [
    { year: "2013", cap: "$10.24B", change: "—" },
    { year: "2014", cap: "$5.23B", change: "-49.82%" },
    { year: "2015", cap: "$6.97B", change: "+31.77%" },
    { year: "2016", cap: "$17.17B", change: "+144.54%" },
    { year: "2017", cap: "$587.79B", change: "+2,971.14%" },
    { year: "2018", cap: "$122.87B", change: "-77.93%" },
    { year: "2019", cap: "$187.31B", change: "+55.66%" },
    { year: "2020", cap: "$741.31B", change: "+300.82%" },
    { year: "2021", cap: "$2.18T", change: "+184.53%" },
    { year: "2022", cap: "$792.98B", change: "-63.93%" },
    { year: "2023", cap: "$1.63T", change: "+105.24%" },
    { year: "2024", cap: "$3.26T", change: "+97.73%" },
    { year: "2025", cap: "$2.97T", change: "-9.67%" }
  ];

  // Multi-Asset Sovereignty Matrix Rankings
  const sovereigntyRankings = [
    { rank: 1, name: "US Dollar", price: "$1.00", cap: "$23.37T", change: "0.00%" },
    { rank: 2, name: "Georgian Lari", price: "$0.3760", cap: "$8.79T", change: "0.13%" },
    { rank: 3, name: "NVIDIA", price: "$224.36", cap: "$5.43T", change: "6.26%" },
    { rank: 4, name: "Alphabet Class A", price: "$376.37", cap: "$4.55T", change: "-1.04%" },
    { rank: 5, name: "Alphabet Inc", price: "$372.58", cap: "$4.51T", change: "-1.02%" },
    { rank: 6, name: "Apple", price: "$306.31", cap: "$4.50T", change: "-1.84%" },
    { rank: 7, name: "Microsoft", price: "$460.52", cap: "$3.42T", change: "2.28%" },
    { rank: 8, name: "Amazon", price: "$261.26", cap: "$2.81T", change: "-3.47%" },
    { rank: 9, name: "TSMC", price: "$435.63", cap: "$2.26T", change: "4.11%" },
    { rank: 10, name: "Broadcom", price: "$459.97", cap: "$2.18T", change: "2.95%" }
  ];

  // Custom data arrays mirroring reference image values
  const trendingList: TokenOverview[] = React.useMemo(() => {
    return trendingCoins.map(coin => ({
      symbol: coin.symbol,
      name: coin.name,
      price: coin.price || "-",
      change24h: coin.change24h
    }));
  }, []);

  const subGainersList: TokenOverview[] = [
    { symbol: "HOME", name: "DeFi.app", price: "$0.05039", change24h: 31.04 },
    { symbol: "WLD", name: "Worldcoin", price: "$0.4293", change24h: 24.24 },
    { symbol: "NEAR", name: "NEAR Protocol", price: "$2.65", change24h: 14.23 },
    { symbol: "TON", name: "Toncoin", price: "$2.09", change24h: 11.65 },
    { symbol: "W", name: "Wormhole", price: "$0.01295", change24h: 10.13 }
  ];

  const subLosersList: TokenOverview[] = [
    { symbol: "STG", name: "Stargate Finance", price: "$0.3184", change24h: -21.04 },
    { symbol: "CFG", name: "Centrifuge", price: "$0.2442", change24h: -7.75 },
    { symbol: "ALGO", name: "Algorand", price: "$0.1181", change24h: -7.02 },
    { symbol: "LUNC", name: "Terra Classic", price: "$0.00008035", change24h: -6.43 },
    { symbol: "HNT", name: "Helium", price: "$0.6710", change24h: -7.00 }
  ];

  const recentlyAddedList: TokenOverview[] = React.useMemo(() => {
    return newCoins.map(coin => ({
      symbol: coin.symbol,
      name: coin.name,
      price: coin.price || "-",
      change24h: coin.change24h
    }));
  }, []);

  const subUndervaluedList = [
    { symbol: "WMT", name: "Walmart Token", status: "Undervalued", color: "text-emerald-400 bg-emerald-500/10" },
    { symbol: "PAXG", name: "PAX Gold", status: "Overbought", color: "text-red-400 bg-red-500/10" },
    { symbol: "SIS", name: "Symbiosis", status: "Undervalued", color: "text-emerald-400 bg-emerald-500/10" },
    { symbol: "BCH", name: "Bitcoin Cash", status: "Undervalued", color: "text-emerald-400 bg-emerald-500/10" },
    { symbol: "LAT", name: "PlatON", status: "Undervalued", color: "text-emerald-400 bg-emerald-500/10" }
  ];

  const subVolatileList: TokenOverview[] = React.useMemo(() => {
    return volatileCoins.map(coin => ({
      symbol: coin.symbol,
      name: coin.name,
      price: `${coin.volatility}% Vol`,
      change24h: coin.change24h
    }));
  }, []);

  // Top 10 Gainers & Losers details with interval variations
  const getGainersData = (): GainersLosersItem[] => {
    const factor = activeInterval === "1H" ? 0.15 : activeInterval === "7D" ? 2.5 : activeInterval === "1M" ? 8.2 : 1;
    return [
      { rank: 1, symbol: "HOME", name: "DeFi.app", price: 0.05039, change: 31.19 * factor },
      { rank: 2, symbol: "WLD", name: "Worldcoin", price: 0.4293, change: 23.30 * factor },
      { rank: 3, symbol: "NEAR", name: "NEAR Protocol", price: 2.65, change: 13.57 * factor },
      { rank: 4, symbol: "TON", name: "Toncoin", price: 2.09, change: 11.31 * factor },
      { rank: 5, symbol: "RON", name: "Ronin", price: 0.08508, change: 9.69 * factor },
      { rank: 6, symbol: "W", name: "Wormhole", price: 0.01295, change: 9.68 * factor },
      { rank: 7, symbol: "ICP", name: "Internet Computer", price: 2.97, change: 9.55 * factor },
      { rank: 8, symbol: "ORDI", name: "Ordinals", price: 3.72, change: 8.71 * factor },
      { rank: 9, symbol: "ZIG", name: "ZIGChain", price: 0.05684, change: 8.19 * factor },
      { rank: 10, symbol: "CHZ", name: "Chiliz", price: 0.03603, change: 6.86 * factor }
    ];
  };

  const getLosersData = (): GainersLosersItem[] => {
    const factor = activeInterval === "1H" ? 0.12 : activeInterval === "7D" ? 2.1 : activeInterval === "1M" ? 7.6 : 1;
    return [
      { rank: 1, symbol: "STG", name: "Stargate Finance", price: 0.3184, change: -21.15 * factor },
      { rank: 2, symbol: "CFG", name: "Centrifuge", price: 0.2442, change: -7.75 * factor },
      { rank: 3, symbol: "ALGO", name: "Algorand", price: 0.1181, change: -6.93 * factor },
      { rank: 4, symbol: "HNT", name: "Helium", price: 0.6710, change: -6.70 * factor },
      { rank: 5, symbol: "LUNC", name: "Terra Classic", price: 0.00008035, change: -6.50 * factor },
      { rank: 6, symbol: "MON", name: "Monad", price: 0.02230, change: -5.96 * factor },
      { rank: 7, symbol: "XLM", name: "Stellar", price: 0.2416, change: -5.93 * factor },
      { rank: 8, symbol: "PENGU", name: "Pudgy Penguins", price: 0.007476, change: -5.72 * factor },
      { rank: 9, symbol: "VELO", name: "Velo", price: 0.003800, change: -5.56 * factor },
      { rank: 10, symbol: "ASTER", name: "Aster", price: 0.6855, change: -5.47 * factor }
    ];
  };

  const gainersData = getGainersData();
  const losersData = getLosersData();

  // Largest Crypto Rallies and Biggest Declines Database
  const largestRallies = [
    { rank: 1, symbol: "BTC", name: "Bitcoin", price: 70958, change: 141915840.00 },
    { rank: 2, symbol: "SHIB", name: "Shiba Inu", price: 0.00002468, change: 366358.00 },
    { rank: 3, symbol: "ATOM", name: "Cosmos", price: 1.89, change: 241158.00 },
    { rank: 4, symbol: "BNB", name: "Binance Coin", price: 689.37, change: 60695.64 },
    { rank: 5, symbol: "ETH", name: "Ethereum", price: 1985.72, change: 57456.24 }
  ];

  const biggestDeclines = [
    { rank: 1, symbol: "LUNC", name: "Terra Classic", price: 0.00008035, change: -100.00 },
    { rank: 2, symbol: "SUN", name: "Sun Token", price: 0.01822, change: -99.97 },
    { rank: 3, symbol: "JASMY", name: "Jasmy", price: 0.005448, change: -99.89 },
    { rank: 4, symbol: "VELO", name: "Velo", price: 0.003800, change: -99.82 },
    { rank: 5, symbol: "FTT", name: "FTX Token", price: 0.2974, change: -99.65 }
  ];

  // Overbought vs Oversold list (RSI database)
  const rsiDirectory = [
    { rank: 1, name: "Walmart Tokenized Stock", symbol: "WMT", price: 114.48, change: -0.92, cap: "—", opp: "High", rsi: 14, status: "Undervalued", action: "LONG" },
    { rank: 2, name: "PAX Gold", symbol: "PAXG", price: 4477.32, change: -0.88, cap: "$2.09B", opp: "Medium", rsi: 89, status: "Overbought", action: "SHORT" },
    { rank: 3, name: "Symbiosis", symbol: "SIS", price: 0.01516, change: 0.25, cap: "$1.46M", opp: "Medium", rsi: 18, status: "Undervalued", action: "LONG" },
    { rank: 4, name: "Bitcoin Cash", symbol: "BCH", price: 289.32, change: -4.40, cap: "$5.80B", opp: "Low", rsi: 17, status: "Undervalued", action: "LONG" },
    { rank: 5, name: "PlatON", symbol: "LAT", price: 0.001129, change: 0.47, cap: "$7.77M", opp: "Medium", rsi: 20, status: "Undervalued", action: "LONG" },
    { rank: 6, name: "Amp", symbol: "AMP", price: 0.0006965, change: -3.45, cap: "$58.71M", opp: "Low", rsi: 21, status: "Undervalued", action: "LONG" },
    { rank: 7, name: "Stargate Finance", symbol: "STG", price: 0.3190, change: -17.67, cap: "$210.88M", opp: "Low", rsi: 79, status: "Overbought", action: "SHORT" },
    { rank: 8, name: "FC Barcelona Fan Token", symbol: "BAR", price: 0.3455, change: -2.14, cap: "$8.62M", opp: "Low", rsi: 22, status: "Undervalued", action: "LONG" },
    { rank: 9, name: "Ardor", symbol: "ARDR", price: 0.02297, change: -35.51, cap: "$22.93M", opp: "Low", rsi: 23, status: "Undervalued", action: "LONG" },
    { rank: 10, name: "Ampleforth Governance", symbol: "FORTH", price: 0.1816, change: -3.47, cap: "$2.61M", opp: "Low", rsi: 22, status: "Undervalued", action: "LONG" },
    { rank: 11, name: "Metal", symbol: "MTL", price: 0.2796, change: 1.65, cap: "$25.34M", opp: "Low", rsi: 23, status: "Undervalued", action: "LONG" },
    { rank: 12, name: "Arsenal Fan Token", symbol: "AFC", price: 0.2374, change: -6.69, cap: "$5.03M", opp: "Low", rsi: 23, status: "Undervalued", action: "LONG" }
  ];

  const handleExecuteTrade = () => {
    setTradeSuccess(true);
    setTimeout(() => {
      setTradeSuccess(false);
      setTransactionModal(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0C0D0D] text-[#EDEDED] font-sans antialiased selection:bg-[#00E599]/30 pb-20 relative overflow-hidden">
      
      {/* Background visual Matrix falling binary layers */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_center,transparent_35%,#0C0D0D_90%)]" />

      {/* Header telemetry bar */}
      <header className="h-[56px] border-b border-[#2E2F33]/85 px-6 flex items-center justify-between bg-[#111213]/90 backdrop-blur select-none sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0A0A0] hover:text-[#00E599] transition">
            <ArrowLeft className="h-3.5 w-3.5" /> WORKSTATION TERMINAL
          </Link>
          <span className="h-4 w-px bg-[#2E2F33]" />
          <h1 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-[#00E599] animate-pulse" />
            Hotspot Analytics Hub
          </h1>
        </div>
        
        {/* Real-time sync signals */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-[#1A1B1E] border border-[#2E2F33] px-2 py-0.5 rounded text-[8px] font-mono text-[#A0A0A0]">
            <Clock className="h-3 w-3 text-[#00E599]" />
            <span>24H VOLATILITY: HIGH</span>
          </div>
          <span className="h-1.5 w-1.5 bg-[#00E599] rounded-full animate-ping" />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 mt-8 flex flex-col gap-10">
        
        {/* Navigation Categories tab selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/60 pb-4 gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans tracking-wide text-[#EDEDED] flex items-center gap-2">
              Market Intelligence Dashboard
            </h2>
            <p className="text-[11px] text-[#6B6B6B] mt-1 max-w-2xl leading-relaxed">
              Global cryptographic hotspots, micro-factor signals, historical ATH ROI simulators, and tabular oversold indices calculated in real-time.
            </p>
          </div>

          <div className="flex items-center gap-2 border border-[#2E2F33] rounded-lg p-1 bg-[#0C0D0D] overflow-visible self-start md:self-auto max-w-full relative">
            {(["Market Overview", "Gainers & Losers", "Market Cap", "Bitcoin Dominance", "Fear & Greed"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => { setSelectedSubTab(tab); setMoreDropdownOpen(false); }}
                className={`px-3.5 py-1.5 font-mono text-[9px] font-bold rounded-md transition-all whitespace-nowrap ${
                  selectedSubTab === tab
                    ? "bg-[#1A1B1E] text-[#00E599] shadow border border-[#2E2F33]"
                    : "text-[#6B6B6B] hover:text-[#EDEDED]"
                }`}
              >
                {tab}
              </button>
            ))}

            {/* Premium "More" Dropdown selector tab */}
            <div className="relative overflow-visible">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`px-3.5 py-1.5 font-mono text-[9px] font-bold rounded-md transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  ["Oversold Index", "Crypto Volume", "Bitcoin Market Cap", "Crypto Heatmap"].includes(selectedSubTab)
                    ? "bg-[#1A1B1E] text-[#00E599] shadow border border-[#2E2F33]"
                    : "text-[#6B6B6B] hover:text-[#EDEDED]"
                }`}
              >
                More <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${moreDropdownOpen ? "rotate-180 text-[#00E599]" : ""}`} />
              </button>

              {/* Absolute Dropdown list box */}
              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1A1B1E] border border-[#2E2F33] rounded-lg shadow-2xl p-1 z-50 flex flex-col gap-1.5 select-none animate-[fadeIn_0.15s_ease-out]">
                  {(["Oversold Index", "Crypto Volume", "Bitcoin Market Cap", "Crypto Heatmap"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        setSelectedSubTab(tab);
                        setMoreDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 font-mono text-[9px] font-black rounded transition-all ${
                        selectedSubTab === tab
                          ? "bg-[#0C0D0D] text-[#00E599] border border-[#2E2F33]/45"
                          : "text-[#6B6B6B] hover:bg-[#0C0D0D] hover:text-[#EDEDED]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                  <div className="h-px bg-[#2E2F33]/45 my-0.5" />
                  <Link
                    href="/hotspot/indicators"
                    className="w-full text-left px-3 py-2 font-mono text-[9px] font-black rounded text-[#6B6B6B] hover:bg-[#0C0D0D] hover:text-[#00E599] transition-all whitespace-nowrap block"
                  >
                    More Indicators &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* 1. CRYPTO MARKET OVERVIEW GRID & MATRIX */}
        {/* ==================================================================== */}
        {selectedSubTab === "Market Overview" && (
          <>
            <section className="flex flex-col gap-4 animate-[fadeIn_0.3s_ease-out]">
              <div className="flex items-center justify-between border-b border-[#2E2F33]/30 pb-2">
                <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider flex items-center gap-1.5">
                  <BarChart3 className="h-3.5 w-3.5 text-[#00E599]" />
                  Global Crypto Market Overview
                </span>
                <Badge text="LIVE FEED" variant="success" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Card 1: Market Cap */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 relative overflow-hidden group hover:border-[#00E599]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Market Cap</span>
                    <span className="text-[9px] font-mono text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">-2.81%</span>
                  </div>
                  <div className="my-1">
                    <span className="text-xl font-bold font-mono tracking-tight">$2.42T</span>
                  </div>
                  <div className="h-10 w-full mt-1">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M 0,25 C 20,20 40,35 60,30 C 80,25 90,38 100,32" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                      <path d="M 0,25 C 20,20 40,35 60,30 C 80,25 90,38 100,32 L 100,40 L 0,40 Z" fill="url(#redGrad)" opacity="0.05" />
                      <defs>
                        <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#EF4444" />
                          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* Card 2: Bitcoin Price */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 relative overflow-hidden group hover:border-[#00E599]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Bitcoin Price</span>
                    <span className="text-[9px] font-mono text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">-3.83%</span>
                  </div>
                  <div className="my-1">
                    <span className="text-xl font-bold font-mono tracking-tight">$70,870</span>
                  </div>
                  <div className="h-10 w-full mt-1">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M 0,20 C 15,30 30,15 45,28 C 60,18 80,38 100,35" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                      <path d="M 0,20 C 15,30 30,15 45,28 C 60,18 80,38 100,35 L 100,40 L 0,40 Z" fill="url(#redGrad)" opacity="0.05" />
                    </svg>
                  </div>
                </div>

                {/* Card 3: Bitcoin Market Cap */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 relative overflow-hidden group hover:border-[#00E599]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Bitcoin Market Cap</span>
                    <span className="text-[9px] font-mono text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">-3.83%</span>
                  </div>
                  <div className="my-1">
                    <span className="text-xl font-bold font-mono tracking-tight">$1.42T</span>
                  </div>
                  <div className="h-10 w-full mt-1">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M 0,28 C 25,22 50,38 75,32 L 100,35" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                      <path d="M 0,28 C 25,22 50,38 75,32 L 100,35 L 100,40 L 0,40 Z" fill="url(#redGrad)" opacity="0.05" />
                    </svg>
                  </div>
                </div>

                {/* Card 4: Bitcoin Dominance */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 relative overflow-hidden group hover:border-[#00E599]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Bitcoin Dominance</span>
                    <span className="text-[9px] font-mono text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">-0.77%</span>
                  </div>
                  <div className="my-1">
                    <span className="text-xl font-bold font-mono tracking-tight">58.77%</span>
                  </div>
                  <div className="h-10 w-full mt-1">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M 0,15 C 20,35 45,10 70,30 L 100,28" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                      <path d="M 0,15 C 20,35 45,10 70,30 L 100,28 L 100,40 L 0,40 Z" fill="url(#redGrad)" opacity="0.05" />
                    </svg>
                  </div>
                </div>

                {/* Card 5: Trading Volume */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 relative overflow-hidden group hover:border-[#00E599]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Trading Volume</span>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">+54.91%</span>
                  </div>
                  <div className="my-1">
                    <span className="text-xl font-bold font-mono tracking-tight">$179.97B</span>
                  </div>
                  <div className="h-10 w-full mt-1">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path d="M 0,38 C 20,35 40,25 60,18 C 80,10 90,8 100,2" fill="none" stroke="#10B981" strokeWidth="1.5" />
                      <path d="M 0,38 C 20,35 40,25 60,18 C 80,10 90,8 100,2 L 100,40 L 0,40 Z" fill="url(#greenGrad)" opacity="0.05" />
                      <defs>
                        <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* Card 6: Sentiment Index Slider */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 hover:border-[#00E599]/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Sentiment Index</span>
                    <span className="text-[8px] font-mono font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-2 py-0.5 rounded">
                      Bearish
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-1.5 font-mono my-1 text-center">
                    <span className="text-xl font-extrabold text-[#EDEDED]">27 / 100</span>
                    
                    <div className="w-full h-1.5 rounded-full bg-[#2E2F33] relative mt-1.5 overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-yellow-500" style={{ width: "27%" }} />
                      <div className="absolute h-2.5 w-2.5 rounded-full bg-white border border-red-500 -top-0.5" style={{ left: "27%" }} />
                    </div>
                  </div>

                  <div className="text-[8px] font-sans text-[#6B6B6B] text-center leading-normal">
                    Sentiment currently value 27 out of 100.
                  </div>
                </div>

                {/* Card 7: Fear & Greed Slider */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col justify-between h-36 hover:border-[#00E599]/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Fear & Greed Index</span>
                    <span className="text-[8px] font-mono font-bold text-red-400 uppercase tracking-widest bg-red-500/10 px-2 py-0.5 rounded">
                      FEAR
                    </span>
                  </div>
                  
                  <div className="flex flex-col gap-1.5 font-mono my-1 text-center">
                    <span className="text-xl font-extrabold text-[#EDEDED]">29 / 100</span>
                    
                    <div className="w-full h-1.5 rounded-full bg-[#2E2F33] relative mt-1.5 overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-amber-500" style={{ width: "29%" }} />
                      <div className="absolute h-2.5 w-2.5 rounded-full bg-white border border-red-500 -top-0.5" style={{ left: "29%" }} />
                    </div>
                  </div>

                  <div className="text-[8px] font-sans text-[#6B6B6B] text-center leading-normal">
                    Fear & Greed currently value 29 out of 100.
                  </div>
                </div>

                {/* Card 8: Gainers vs Losers Circular chart */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4 flex justify-between items-center h-36 hover:border-[#00E599]/30 transition-all">
                  <div className="flex flex-col justify-between h-full py-1">
                    <span className="font-mono text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider block">Gainers vs Losers</span>
                    <div className="font-mono text-[10px] text-[#A0A0A0] flex flex-col gap-0.5 mt-2">
                      <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 bg-red-500 rounded-full" /> 71% Losers</span>
                      <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 bg-emerald-500 rounded-full" /> 29% Gainers</span>
                    </div>
                  </div>

                  <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#EF4444" strokeWidth="4" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="4.2" strokeDasharray="29 71" strokeDashoffset="0" />
                    </svg>
                    <div className="absolute font-mono text-[9px] font-black text-[#EDEDED] flex flex-col items-center">
                      <span>29 / 71</span>
                      <span className="text-[7px] text-[#6B6B6B] uppercase">SPLIT</span>
                    </div>
                  </div>
                </div>

              </div>

              <div className="bg-[#121315]/50 border border-[#2E2F33]/45 rounded-lg p-3.5 font-mono text-[9px] text-[#6B6B6B] leading-relaxed shadow-inner">
                <span className="text-[#A0A0A0] font-bold block mb-1">CRYPTO HOTSPOT INSIGHTS REPORT:</span>
                The total crypto market capitalization is currently <strong className="text-[#EDEDED] font-black">$2.42T</strong>. The Bitcoin Price is <strong className="text-[#EDEDED] font-black">$70,870</strong> after a <span className="text-red-500 font-bold">-3.83%</span> decrease in the last 24 hours, resulting in a Bitcoin market cap of <strong className="text-[#EDEDED] font-black">$1.42T</strong>. BTC currently has a market dominance of <strong className="text-[#00E599] font-black">58.77%</strong>. The total trading volume of the cryptocurrency market in the last 24 hours was <strong className="text-[#EDEDED] font-black">$179.97B</strong>. The crypto market sentiment is currently estimated as <span className="text-red-500 font-bold uppercase tracking-wider">bearish</span> with the crypto Fear & Greed Index displaying a reading of <span className="text-red-400 font-bold">29 (Fear)</span>. 29% of cryptocurrencies have gained value in the last 24 hours, while 71% of cryptocurrencies have lost value.
              </div>
            </section>

            <section className="flex flex-col gap-4 animate-[fadeIn_0.35s_ease-out]">
              <div className="flex items-center gap-2 border-b border-[#2E2F33]/30 pb-2">
                <Activity className="h-4 w-4 text-[#00E599]" />
                <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                  Sub-Hotspot Market Matrix
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                
                {/* Column 1: Trending */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col gap-3 shadow-md hover:border-[#00E599]/20 transition">
                  <Link href="/hotspot/trending" className="group font-mono text-[9px] font-bold text-[#A0A0A0] hover:text-[#00E599] transition uppercase tracking-widest border-b border-[#2E2F33] pb-1.5 flex items-center justify-between w-full">
                    <span className="flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                      Trending
                    </span>
                    <span className="text-[7.5px] text-[#6B6B6B] group-hover:text-[#00E599] font-sans font-normal lowercase">view all 200 →</span>
                  </Link>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[250px] overflow-y-auto scroller-subtle pr-1">
                    {trendingList.map((token, idx) => (
                      <li key={idx} className="flex items-center justify-between font-mono text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#6B6B6B] text-[8px]">{idx + 1}</span>
                          <span className="font-extrabold text-[#EDEDED]">{token.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[50px]">{token.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="font-bold text-[#EDEDED]">{token.price}</span>
                          <span className={`text-[8.5px] font-bold ${token.change24h > 0 ? "text-[#00E599]" : "text-red-500"}`}>
                            {token.change24h > 0 ? "+" : ""}{token.change24h}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Gainers */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col gap-3 shadow-md hover:border-[#00E599]/20 transition">
                  <h3 className="font-mono text-[9px] font-bold text-[#A0A0A0] uppercase tracking-widest border-b border-[#2E2F33] pb-1.5 flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-[#00E599]" />
                    Gainers
                  </h3>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[250px] overflow-y-auto scroller-subtle pr-1">
                    {subGainersList.map((token, idx) => (
                      <li key={idx} className="flex items-center justify-between font-mono text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-[#EDEDED]">{token.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[50px]">{token.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="text-[#6B6B6B] text-[9px]">{token.price}</span>
                          <span className="font-bold text-[#00E599]">
                            +{token.change24h.toFixed(2)}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Losers */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col gap-3 shadow-md hover:border-[#00E599]/20 transition">
                  <h3 className="font-mono text-[9px] font-bold text-[#A0A0A0] uppercase tracking-widest border-b border-[#2E2F33] pb-1.5 flex items-center gap-1.5">
                    <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                    Losers
                  </h3>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[250px] overflow-y-auto scroller-subtle pr-1">
                    {subLosersList.map((token, idx) => (
                      <li key={idx} className="flex items-center justify-between font-mono text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-[#EDEDED]">{token.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[50px]">{token.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="text-[#6B6B6B] text-[9px]">{token.price}</span>
                          <span className="font-bold text-red-500">
                            {token.change24h.toFixed(2)}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 4: Recently Added */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col gap-3 shadow-md hover:border-[#00E599]/20 transition">
                  <Link href="/hotspot/new" className="group font-mono text-[9px] font-bold text-[#A0A0A0] hover:text-[#0EA5E9] transition uppercase tracking-widest border-b border-[#2E2F33] pb-1.5 flex items-center justify-between w-full">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      New Releases
                    </span>
                    <span className="text-[7.5px] text-[#6B6B6B] group-hover:text-[#0EA5E9] font-sans font-normal lowercase">view all 200 →</span>
                  </Link>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[250px] overflow-y-auto scroller-subtle pr-1">
                    {recentlyAddedList.map((token, idx) => (
                      <li key={idx} className="flex items-center justify-between font-mono text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-[#EDEDED]">{token.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[55px]">{token.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="text-[#6B6B6B] text-[9px]">{token.price}</span>
                          <span className={`text-[8.5px] font-bold ${token.change24h > 0 ? "text-[#00E599]" : token.change24h < 0 ? "text-red-500" : "text-[#A0A0A0]"}`}>
                            {token.change24h > 0 ? "+" : ""}{token.change24h === 0 ? "0.00%" : `${token.change24h}%`}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 5: Most Volatile */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-4.5 flex flex-col gap-3 shadow-md hover:border-[#00E599]/20 transition">
                  <Link href="/hotspot/volatile" className="group font-mono text-[9px] font-bold text-[#A0A0A0] hover:text-red-500 transition uppercase tracking-widest border-b border-[#2E2F33] pb-1.5 flex items-center justify-between w-full">
                    <span className="flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-red-500" />
                      Most Volatile
                    </span>
                    <span className="text-[7.5px] text-[#6B6B6B] group-hover:text-red-500 font-sans font-normal lowercase">view all 200 →</span>
                  </Link>
                  
                  <ul className="flex flex-col gap-2.5 max-h-[250px] overflow-y-auto scroller-subtle pr-1">
                    {subVolatileList.map((token, idx) => (
                      <li key={idx} className="flex items-center justify-between font-mono text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-[#EDEDED]">{token.symbol}</span>
                          <span className="text-[8px] text-[#6B6B6B] font-sans truncate max-w-[55px]">{token.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                          <span className="font-bold text-[#EDEDED]">{token.price}</span>
                          <span className="font-bold text-[#00E599]">
                            {token.change24h}%
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </section>

            {/* Sector Breakdown & Crypto Cap Share Chart */}
            <section className="flex flex-col gap-4 animate-[fadeIn_0.35s_ease-out]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SectorMarketCap />
                <CryptoMarketCapPie />
              </div>
            </section>
          </>
        )}

        {/* ==================================================================== */}
        {/* 2. DYNAMIC COIN GAINERS & LOSERS TRACKER */}
        {/* ==================================================================== */}
        {selectedSubTab === "Gainers & Losers" && (
          <section className="flex flex-col gap-4 animate-[fadeIn_0.4s_ease-out]">
            
            {/* Interval header selection */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#2E2F33]/30 pb-2 gap-3">
              <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#00E599]" />
                Top Crypto Gainers & Losers Today
              </span>

              <div className="flex items-center gap-1.5 border border-[#2E2F33] rounded-lg p-1 bg-[#121315]/80 self-start sm:self-auto">
                {(["1H", "24H", "7D", "1M"] as const).map((interval) => (
                  <button
                    key={interval}
                    onClick={() => setActiveInterval(interval)}
                    className={`px-3 py-1 font-mono text-[8px] font-black tracking-widest rounded transition-all ${
                      activeInterval === interval
                        ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33] shadow-inner"
                        : "text-[#6B6B6B] hover:text-[#EDEDED]"
                    }`}
                  >
                    {interval}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Gainers List */}
              <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#2E2F33]/55 pb-2.5 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#00E599] animate-pulse" />
                    <span className="font-mono text-[10px] font-black tracking-widest uppercase text-emerald-400">
                      ↑ Top Gainers
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-[#6B6B6B] uppercase font-bold">
                    Interval: {activeInterval}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono border-collapse min-w-[380px]">
                    <thead>
                      <tr className="text-[9px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2 uppercase">
                        <th className="pb-2 font-bold w-12 text-center">#</th>
                        <th className="pb-2 font-bold">Asset</th>
                        <th className="pb-2 font-bold text-right">Price</th>
                        <th className="pb-2 font-bold text-right">Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2F33]/25">
                      {gainersData.map((row) => (
                        <tr key={row.rank} className="text-[10px] hover:bg-[#0C0D0D]/30 transition group">
                          <td className="py-2 text-center text-[#6B6B6B]">{row.rank}</td>
                          <td className="py-2 font-extrabold text-[#EDEDED] group-hover:text-[#00E599] transition">
                            <div className="flex items-center gap-1.5">
                              <span>{row.symbol}</span>
                              <span className="text-[8px] text-[#6B6B6B] font-sans font-normal truncate max-w-[70px]">
                                {row.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-2 text-right font-bold text-[#EDEDED] text-[10.5px]">
                            ${row.price < 0.1 ? row.price.toFixed(5) : row.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-2 text-right font-black text-[#00E599] text-[10.5px]">
                            +{row.change.toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Losers List */}
              <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#2E2F33]/55 pb-2.5 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="font-mono text-[10px] font-black tracking-widest uppercase text-red-400">
                      ↓ Top Losers
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-[#6B6B6B] uppercase font-bold">
                    Interval: {activeInterval}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono border-collapse min-w-[380px]">
                    <thead>
                      <tr className="text-[9px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2 uppercase">
                        <th className="pb-2 font-bold w-12 text-center">#</th>
                        <th className="pb-2 font-bold">Asset</th>
                        <th className="pb-2 font-bold text-right">Price</th>
                        <th className="pb-2 font-bold text-right">Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2F33]/25">
                      {losersData.map((row) => (
                        <tr key={row.rank} className="text-[10px] hover:bg-[#0C0D0D]/30 transition group">
                          <td className="py-2 text-center text-[#6B6B6B]">{row.rank}</td>
                          <td className="py-2 font-extrabold text-[#EDEDED] group-hover:text-red-400 transition">
                            <div className="flex items-center gap-1.5">
                              <span>{row.symbol}</span>
                              <span className="text-[8px] text-[#6B6B6B] font-sans font-normal truncate max-w-[70px]">
                                {row.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-2 text-right font-bold text-[#EDEDED] text-[10.5px]">
                            ${row.price < 0.1 ? row.price.toFixed(8) : row.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-2 text-right font-black text-red-500 text-[10.5px]">
                            {row.change.toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* ==================================================================== */}
        {/* 3. DOCK TIMELINE AREA & EVENTS Historic MATRIX & MACRO COMPARISON */}
        {/* ==================================================================== */}
        {selectedSubTab === "Market Cap" && (
          <section className="flex flex-col gap-10 animate-[fadeIn_0.45s_ease-out]">
            
            {/* GLOBAL MARKET CAP TIMELINE RECHARTS ENGINE */}
            <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/55 pb-3 gap-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[#00E599]" />
                  <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider">
                    Global Crypto Market Capitalization Index
                  </span>
                </div>
                
                {/* Timeline filter switches */}
                <div className="flex items-center gap-1 border border-[#2E2F33] rounded p-0.5 bg-[#0C0D0D]">
                  {(["24H", "7D", "1M", "ALL"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setMarketCapTimeline(t)}
                      className={`px-2 py-0.5 font-mono text-[8px] font-bold rounded transition-all ${
                        marketCapTimeline === t
                          ? "bg-[#1A1B1E] text-[#00E599] border border-[#2E2F33]"
                          : "text-[#6B6B6B] hover:text-[#EDEDED]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Total Market Cap values displays */}
              <div className="flex gap-8 px-2 font-mono select-none">
                <div>
                  <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Total Market Cap:</span>
                  <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
                    $2.43T <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-2.47%</span>
                  </span>
                </div>
                <div>
                  <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-widest block">Bitcoin Market Cap:</span>
                  <span className="text-xl font-extrabold text-[#EDEDED] block mt-0.5">
                    $1.43T <span className="text-xs text-red-500 font-bold bg-red-500/10 px-1 py-0.5 rounded ml-1">-3.53%</span>
                  </span>
                </div>
              </div>

              {/* Recharts AreaChart Timeline */}
              <div className="h-72 w-full pt-4 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={marketCapChartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="capGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00E599" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#00E599" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.3} />
                    <XAxis dataKey="year" stroke="#6B6B6B" fontSize={8} tickLine={false} />
                    <YAxis stroke="#6B6B6B" fontSize={8} tickLine={false} tickFormatter={(val) => `$${(val / 1000).toFixed(1)}T`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33", borderRadius: 8 }}
                      labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                      itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                      formatter={(val: any) => [`$${(val / 1000).toFixed(2)}T`, "Market Cap"]}
                    />
                    
                    {/* Dynamic Reference Dots representing shaped milestones */}
                    <ReferenceDot x="2013" y="10.24" r={4} fill="#EF4444" stroke="none" />
                    <ReferenceDot x="2016" y="17.17" r={4} fill="#EF4444" stroke="none" />
                    <ReferenceDot x="2017" y="587.79" r={4} fill="#00E599" stroke="none" />
                    <ReferenceDot x="2020" y="741.31" r={4} fill="#00E599" stroke="none" />
                    <ReferenceDot x="2021" y="2180.0" r={4} fill="#00E599" stroke="none" />
                    <ReferenceDot x="2024" y="3260.0" r={4} fill="#00E599" stroke="none" />

                    <Area type="monotone" dataKey="cap" stroke="#00E599" strokeWidth={2} fillOpacity={1} fill="url(#capGrad)" />
                    <Area type="monotone" dataKey="btcCap" stroke="#0EA5E9" strokeWidth={1} fill="none" opacity={0.4} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* EVENTS THAT SHAPED CRYPTO HISTORIC MATRIX */}
            <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
              <div className="border-b border-[#2E2F33]/55 pb-3">
                <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#00E599]" />
                  Events That Shaped Crypto Market Cap
                </span>
                <p className="text-[10px] text-[#6B6B6B] mt-1 font-sans">
                  Chronological summary logs documenting critical global technical fork and institutional consensus milestones.
                </p>
              </div>

              {/* Vertical list layout with left glows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-h-[380px] overflow-y-auto pr-2 scroller-subtle pl-0.5">
                {historicShapedEvents.map((evt) => (
                  <div key={evt.id} className="flex gap-3 items-start group select-none relative py-1">
                    {/* Glowing Left Indicator */}
                    <div className="flex flex-col items-center shrink-0 mt-1">
                      <div className="h-2 w-2 rounded-full bg-[#2E2F33] border border-[#6B6B6B] group-hover:bg-[#00E599] group-hover:border-[#00E599] group-hover:scale-125 transition-all shadow-[0_0_8px_rgba(0,229,153,0.15)]" />
                      <div className="w-px h-12 bg-[#2E2F33] mt-1 group-hover:bg-[#00E599]/35 transition-colors" />
                    </div>

                    {/* Content body */}
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[8px] font-mono font-black text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/15 px-1.5 py-0.2 rounded">
                          FLAG {evt.id}
                        </span>
                        <span className="text-[9px] font-mono font-bold text-[#6B6B6B]">{evt.date}</span>
                      </div>
                      <h4 className="text-[10.5px] font-mono font-black text-[#EDEDED] group-hover:text-[#00E599] transition mt-0.5">
                        {evt.title}
                      </h4>
                      <p className="text-[9px] text-[#8C8D90] font-sans leading-normal">
                        {evt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MULTI-ASSET CAPITALIZATION COMPARISON GRAPH */}
            <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4">
              <div className="border-b border-[#2E2F33]/55 pb-3">
                <span className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
                  <Landmark className="h-4 w-4 text-[#00E599]" />
                  Crypto Market Cap Comparison with Other Asset Classes
                </span>
                <p className="text-[10px] text-[#6B6B6B] mt-1 font-sans">
                  A side-by-side visualization of macro global asset class valuation pools.
                </p>
              </div>

              {/* Responsive BarChart Comparison */}
              <div className="h-60 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonBarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2E2F33" opacity={0.2} />
                    <XAxis dataKey="name" stroke="#6B6B6B" fontSize={8} tickLine={false} />
                    <YAxis stroke="#6B6B6B" fontSize={8} tickLine={false} tickFormatter={(val) => `$${val}T`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1A1B1E", borderColor: "#2E2F33" }}
                      labelStyle={{ fontFamily: "monospace", fontSize: 9, color: "#A0A0A0" }}
                      itemStyle={{ fontFamily: "monospace", fontSize: 10, color: "#EDEDED" }}
                      formatter={(val: any) => [`$${val}T`, "Capitalization"]}
                    />
                    <Bar dataKey="cap" radius={[4, 4, 0, 0]}>
                      {comparisonBarData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-[#0C0D0D]/50 border border-[#2E2F33]/45 rounded-lg p-3.5 font-mono text-[9px] text-[#6B6B6B] leading-relaxed shadow-inner">
                The market cap of cryptocurrencies is currently <strong className="text-[#EDEDED] font-black">$2.43T</strong>. The estimated market cap of gold is <strong className="text-[#F59E0B] font-black">$17.85T</strong> and the market capitalization of the U.S. stock market is <strong className="text-red-500 font-bold">$58.00T</strong>. Meanwhile, the U.S. dollar market cap is estimated at <strong className="text-emerald-400 font-black">$21.35T</strong>.
              </div>
            </div>

            {/* SYSTEM HISTORICAL TABLES & RANKINGS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Yearly Change Tracker Table */}
              <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-3">
                <span className="font-mono text-[10px] font-bold text-[#A0A0A0] uppercase tracking-wider border-b border-[#2E2F33] pb-2 flex items-center gap-1.5">
                  <Grid className="h-4 w-4 text-[#00E599]" />
                  Historical Market Cap Since 2013
                </span>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-[10.5px]">
                    <thead>
                      <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/30 pb-2 uppercase">
                        <th className="pb-2 font-bold">Year</th>
                        <th className="pb-2 font-bold text-right">Market Cap</th>
                        <th className="pb-2 font-bold text-right">Yearly Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2F33]/25 font-mono">
                      {yearlyChangeList.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#0C0D0D]/40 transition">
                          <td className="py-2.5 font-bold text-[#EDEDED]">{row.year}</td>
                          <td className="py-2.5 text-right text-[#EDEDED]">{row.cap}</td>
                          <td className={`py-2.5 text-right font-black ${
                            row.change.startsWith("+") 
                              ? "text-[#00E599]" 
                              : row.change.startsWith("-")
                              ? "text-red-500" 
                              : "text-[#6B6B6B]"
                          }`}>
                            {row.change}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sovereignty Matrix Table */}
              <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-3">
                <span className="font-mono text-[10px] font-bold text-[#A0A0A0] uppercase tracking-wider border-b border-[#2E2F33] pb-2 flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#00E599]" />
                  Cryptos & Assets by Market Cap Rankings
                </span>

                <div className="overflow-x-auto font-mono">
                  <table className="w-full text-left font-mono text-[10.5px]">
                    <thead>
                      <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/30 pb-2 uppercase font-bold">
                        <th className="pb-2 w-10 text-center">#</th>
                        <th className="pb-2">Name</th>
                        <th className="pb-2 text-right">Price</th>
                        <th className="pb-2 text-right">Market Cap</th>
                        <th className="pb-2 text-right">24H Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2F33]/25">
                      {sovereigntyRankings.map((row) => (
                        <tr key={row.rank} className="hover:bg-[#0C0D0D]/40 transition group">
                          <td className="py-2.5 text-center text-[#6B6B6B]">{row.rank}</td>
                          <td className="py-2.5 font-extrabold text-[#EDEDED] group-hover:text-[#00E599] transition">
                            {row.name}
                          </td>
                          <td className="py-2.5 text-right font-bold text-[#EDEDED]">{row.price}</td>
                          <td className="py-2.5 text-right text-[#A0A0A0] font-bold">{row.cap}</td>
                          <td className={`py-2.5 text-right font-black ${
                            row.change.startsWith("-") 
                              ? "text-red-500" 
                              : row.change === "0.00%" 
                              ? "text-[#6B6B6B]" 
                              : "text-[#00E599]"
                          }`}>
                            {row.change}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* ==================================================================== */}
        {/* 3. BITCOIN DOMINANCE ENGINE */}
        {/* ==================================================================== */}
        {selectedSubTab === "Bitcoin Dominance" && (
          <BitcoinDominance />
        )}

        {/* ==================================================================== */}
        {/* 4. FEAR & GREED INDEX SUITE */}
        {/* ==================================================================== */}
        {selectedSubTab === "Fear & Greed" && (
          <FearAndGreedSuite />
        )}

        {/* ==================================================================== */}
        {/* 5. CRYPTO TRADING VOLUME TRACKER */}
        {/* ==================================================================== */}
        {selectedSubTab === "Crypto Volume" && (
          <VolumeTracker />
        )}

        {/* ==================================================================== */}
        {/* 6. BITCOIN MARKET CAP REGIME */}
        {/* ==================================================================== */}
        {selectedSubTab === "Bitcoin Market Cap" && (
          <BtcMarketCapRegime />
        )}

        {/* ==================================================================== */}
        {/* 7. SQUARIFIED CRYPTO TREEMAP HEATMAP */}
        {/* ==================================================================== */}
        {selectedSubTab === "Crypto Heatmap" && (
          <CryptoTreemap />
        )}

        {/* ==================================================================== */}
        {/* 4. ADVANCED PERFORMANCE SCENARIO RALLIES & DECLINES (Market Cap submenu or Oversold index bottom) */}
        {/* ==================================================================== */}
        {selectedSubTab === "Oversold Index" && (
          <section className="flex flex-col gap-6 animate-[fadeIn_0.45s_ease-out]">
            <div className="flex items-center gap-2 border-b border-[#2E2F33]/30 pb-2">
              <Percent className="h-4 w-4 text-[#00E599]" />
              <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider">
                Advanced Performance Scenarios & ROI Simulators
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Bull Simulator Input Card */}
              <div className="bg-[#1A1B1E] border border-emerald-500/20 hover:border-emerald-500/35 rounded-xl p-5 shadow-lg flex flex-col gap-4 relative overflow-hidden group transition">
                <div className="flex items-center gap-2 border-b border-[#2E2F33]/65 pb-2 select-none">
                  <Zap className="h-4 w-4 text-[#00E599]" />
                  <span className="font-mono text-[9px] font-black uppercase text-emerald-400 tracking-wider">
                    HISTORICAL LONG PROFIT SIMULATOR
                  </span>
                </div>

                <div className="text-[9.5px] font-mono text-[#6B6B6B] leading-relaxed">
                  If you invested <strong className="text-[#EDEDED] font-black">${bullInvestment.toFixed(2)}</strong> in Bitcoin when it started trading on <strong className="text-emerald-400">{bullDate}</strong>, you would have made <strong className="text-[#00E599] font-black">{formatMoney(bullROI.profit)}</strong> in profit, representing a <strong className="text-[#00E599] font-black">{bullROI.roiPct.toLocaleString(undefined, { maximumFractionDigits: 2 })}%</strong> ROI.
                </div>

                <div className="grid grid-cols-2 gap-4 mt-1 font-mono">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">Capital Investment ($)</label>
                    <div className="relative">
                      <input 
                        type="number"
                        value={bullInvestment}
                        onChange={(e) => setBullInvestment(Number(e.target.value))}
                        className="w-full bg-[#0C0D0D] border border-[#2E2F33] rounded px-2.5 py-1.5 text-[10px] text-[#EDEDED] focus:border-[#00E599] focus:outline-none pl-7 font-bold"
                      />
                      <DollarSign className="h-3 w-3 text-[#6B6B6B] absolute left-2.5 top-2.5" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">Purchase Horizon Date</label>
                    <select
                      value={bullDate}
                      onChange={(e) => setBullDate(e.target.value)}
                      className="w-full bg-[#0C0D0D] border border-[#2E2F33] rounded px-2.5 py-1.5 text-[10px] text-[#EDEDED] focus:border-[#00E599] focus:outline-none font-bold"
                    >
                      <option value="2010-07-17">July 2010 (Spot: $0.08)</option>
                      <option value="2015-01-15">January 2015 (Spot: $250.00)</option>
                      <option value="2020-12-15">December 2020 (Spot: $27,000.00)</option>
                    </select>
                  </div>
                </div>

                <div className="bg-[#0C0D0D] border border-[#2E2F33] rounded-lg p-3.5 flex justify-between items-center font-mono">
                  <div>
                    <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest font-bold">SIMULATED VALUE PROJECTION:</span>
                    <span className="text-base font-black text-[#00E599] block mt-0.5">
                      ≈ {formatMoney(bullROI.currentValue)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest font-bold">ROI MULTIPLIER:</span>
                    <span className="text-[10px] font-extrabold text-[#EDEDED] block mt-0.5">
                      {(bullROI.currentValue / bullInvestment).toFixed(1)}x Returns
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => setTransactionModal({ isOpen: true, symbol: "BTC", action: "LONG", price: "$70,870" })}
                  className="w-full py-2 bg-[#00E599] text-[#0C0D0D] font-mono text-[9px] font-bold uppercase tracking-wider rounded hover:bg-[#00B87A] transition active:scale-95 shadow-[0_0_12px_rgba(0,229,153,0.15)]"
                >
                  Buy Now
                </button>
              </div>

              {/* Bear Simulator Input Card */}
              <div className="bg-[#1A1B1E] border border-red-500/25 hover:border-red-500/40 rounded-xl p-5 shadow-lg flex flex-col gap-4 relative overflow-hidden group transition">
                <div className="flex items-center gap-2 border-b border-[#2E2F33]/65 pb-2 select-none">
                  <Zap className="h-4 w-4 text-red-400" />
                  <span className="font-mono text-[9px] font-black uppercase text-red-400 tracking-wider">
                    HISTORICAL SHORT DECLINE SIMULATOR
                  </span>
                </div>

                <div className="text-[9.5px] font-mono text-[#6B6B6B] leading-relaxed">
                  If you shorted <strong className="text-[#EDEDED] font-black">${bearInvestment.toFixed(2)}</strong> worth of Terra Classic at ATH on <strong className="text-red-400">{bearDate}</strong>, you would have made <strong className="text-emerald-400 font-black">{formatMoney(bearROI.profit)}</strong> profit, representing a <strong className="text-emerald-400 font-black">{bearROI.roiPct.toFixed(2)}%</strong> return.
                </div>

                <div className="grid grid-cols-2 gap-4 mt-1 font-mono">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">Short Collateral ($)</label>
                    <div className="relative">
                      <input 
                        type="number"
                        value={bearInvestment}
                        onChange={(e) => setBearInvestment(Number(e.target.value))}
                        className="w-full bg-[#0C0D0D] border border-[#2E2F33] rounded px-2.5 py-1.5 text-[10px] text-[#EDEDED] focus:border-[#EF4444] focus:outline-none pl-7 font-bold"
                      />
                      <DollarSign className="h-3 w-3 text-[#6B6B6B] absolute left-2.5 top-2.5" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">Peak Horizon Date</label>
                    <select
                      value={bearDate}
                      onChange={(e) => setBearDate(e.target.value)}
                      className="w-full bg-[#0C0D0D] border border-[#2E2F33] rounded px-2.5 py-1.5 text-[10px] text-[#EDEDED] focus:border-[#EF4444] focus:outline-none font-bold"
                    >
                      <option value="2022-04-05">April 2022 (ATH Spot: $119.01)</option>
                      <option value="2022-11-15">November 2022 (Spot: $0.00015)</option>
                    </select>
                  </div>
                </div>

                <div className="bg-[#0C0D0D] border border-[#2E2F33] rounded-lg p-3.5 flex justify-between items-center font-mono">
                  <div>
                    <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest font-bold">TOTAL SIMULATED COLLATERAL + PROFIT:</span>
                    <span className="text-base font-black text-emerald-400 block mt-0.5">
                      ≈ {formatMoney(bearROI.currentValue)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest font-bold">RETURN ON RISK:</span>
                    <span className="text-[10px] font-extrabold text-[#EDEDED] block mt-0.5">
                      {(bearROI.currentValue / bearInvestment).toFixed(2)}x Return
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => setTransactionModal({ isOpen: true, symbol: "LUNC", action: "SHORT", price: "$0.00008035" })}
                  className="w-full py-2 bg-[#EF4444] text-[#EDEDED] font-mono text-[9px] font-bold uppercase tracking-wider rounded hover:bg-red-600 transition active:scale-95 shadow-[0_0_12px_rgba(239,68,68,0.15)]"
                >
                  Short Now
                </button>
              </div>

            </div>
          </section>
        )}

        {/* ==================================================================== */}
        {/* 5. OVERBOUGHT / OVERSOLD DIRECTORY */}
        {/* ==================================================================== */}
        {selectedSubTab === "Oversold Index" && (
          <section className="flex flex-col gap-4 animate-[fadeIn_0.5s_ease-out]">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2E2F33]/30 pb-2 gap-3">
              <span className="text-[10px] font-mono font-bold text-[#A0A0A0] uppercase tracking-wider flex items-center gap-1.5">
                <Target className="h-4 w-4 text-[#00E599]" />
                Most Undervalued & Overbought Cryptos (14-Day RSI Bounds)
              </span>
              <span className="text-[8px] font-mono text-[#6B6B6B] uppercase font-bold">
                *RSI &lt; 30 represents extreme undervaluation. RSI &gt; 70 represents extreme overbought risk.
              </span>
            </div>

            <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg font-mono">
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-[10px] min-w-[700px]">
                  <thead>
                    <tr className="text-[9px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2.5 uppercase font-bold">
                      <th className="pb-2.5 w-12 text-center">#</th>
                      <th className="pb-2.5">Name</th>
                      <th className="pb-2.5 text-right">Price</th>
                      <th className="pb-2.5 text-right">24H Change</th>
                      <th className="pb-2.5 text-right">Market Cap</th>
                      <th className="pb-2.5 text-center">Opportunity</th>
                      <th className="pb-2.5 text-center">RSI Status (14D)</th>
                      <th className="pb-2.5 text-right pr-4">Action Trigger</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E2F33]/25 font-mono">
                    {rsiDirectory.map((row) => (
                      <tr key={row.rank} className="hover:bg-[#0C0D0D]/40 transition group">
                        <td className="py-3 text-center text-[#6B6B6B]">{row.rank}</td>
                        <td className="py-3 font-extrabold text-[#EDEDED]">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#00E599]">{row.symbol}</span>
                            <span className="text-[8.5px] font-sans font-normal text-[#6B6B6B]">{row.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-right font-black text-[#EDEDED]">
                          ${row.price < 0.1 ? row.price.toFixed(5) : row.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>
                        <td className={`py-3 text-right font-bold ${row.change > 0 ? "text-[#00E599]" : "text-red-500"}`}>
                          {row.change > 0 ? "+" : ""}{row.change}%
                        </td>
                        <td className="py-3 text-right text-[#A0A0A0]">{row.cap}</td>
                        <td className="py-3 text-center">
                          <span className={`inline-flex items-center gap-1 text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                            row.opp === "High" 
                              ? "text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/15" 
                              : row.opp === "Medium"
                              ? "text-[#0EA5E9] bg-[#0EA5E9]/10 border border-[#0EA5E9]/15"
                              : "text-[#A0A0A0] bg-[#2E2F33]/20"
                          }`}>
                            {row.opp}
                          </span>
                        </td>
                        <td className="py-3 text-center">
                          <span className={`inline-flex items-center gap-1 text-[8.5px] font-bold px-2.5 py-0.5 rounded ${
                            row.status === "Undervalued"
                              ? "text-emerald-400 bg-emerald-500/10"
                              : "text-red-400 bg-red-500/10"
                          }`}>
                            {row.status} <span className="text-[7.5px] opacity-75">({row.rsi})</span>
                          </span>
                        </td>
                        <td className="py-3 text-right pr-4">
                          <button
                            onClick={() => setTransactionModal({
                              isOpen: true,
                              symbol: row.symbol,
                              action: row.action as any,
                              price: `$${row.price.toLocaleString()}`
                            })}
                            className={`px-3 py-1 font-mono text-[8px] font-bold uppercase rounded transition-all active:scale-95 ${
                              row.action === "LONG"
                                ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/25"
                                : "bg-red-500/10 border border-red-500/25 text-red-400 hover:bg-red-500/25"
                            }`}
                          >
                            {row.action === "LONG" ? "Long Asset" : "Short Asset"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* ==================================================================== */}
      {/* 6. TRANSACTION CONFIRMATION MODAL LAYER */}
      {/* ==================================================================== */}
      {transactionModal && transactionModal.isOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[1000] flex items-center justify-center p-4 select-none animate-[fadeIn_0.15s_ease-out]">
          <div className="bg-[#1A1B1E] border border-[#2E2F33] hover:border-[#00E599]/30 rounded-xl p-6 max-w-sm w-full flex flex-col gap-4 shadow-2xl relative overflow-hidden transition-all duration-300">
            
            {tradeSuccess ? (
              <div className="flex flex-col items-center justify-center gap-4 py-6 text-center font-mono">
                <div className="h-12 w-12 rounded-full bg-[#00E599]/15 border border-[#00E599]/35 flex items-center justify-center text-[#00E599] animate-[scaleIn_0.2s_ease-out]">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#EDEDED] uppercase tracking-widest">TRANSACTION SUCCESS</h4>
                  <p className="text-[9px] text-[#6B6B6B] mt-1.5 leading-relaxed">
                    Dynamic order executed. Order ledger recorded under Quant Vault terminal credentials.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-[#2E2F33] pb-2.5 select-none">
                  <span className="font-mono text-[9px] font-bold text-[#A0A0A0] uppercase tracking-widest flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#00E599]" />
                    Order Confirmation
                  </span>
                  <button 
                    onClick={() => setTransactionModal(null)}
                    className="text-[#6B6B6B] hover:text-[#EDEDED] font-mono text-[9px]"
                  >
                    Cancel
                  </button>
                </div>

                <div className="flex flex-col gap-3 font-mono text-[10px]">
                  <div className="rounded bg-[#0C0D0D] border border-[#2E2F33] p-3 flex justify-between items-center">
                    <div>
                      <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest">Target Ticker:</span>
                      <span className="text-xs font-black text-[#EDEDED] block mt-0.5">{transactionModal.symbol}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest">Execution Type:</span>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded mt-0.5 inline-block ${
                        transactionModal.action === "LONG"
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                          : "bg-red-500/10 border border-red-500/20 text-red-400"
                      }`}>
                        {transactionModal.action}
                      </span>
                    </div>
                  </div>

                  <div className="rounded bg-[#0C0D0D] border border-[#2E2F33] p-3 flex justify-between items-center">
                    <div>
                      <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest">Spot Entry Price:</span>
                      <span className="text-xs font-black text-[#EDEDED] block mt-0.5">{transactionModal.price}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7.5px] text-[#6B6B6B] block uppercase tracking-widest">Slippage Tolerance:</span>
                      <span className="text-[9px] font-extrabold text-[#00E599] block mt-0.5">0.05% (Auto)</span>
                    </div>
                  </div>

                  <div className="p-1 rounded flex gap-1.5 text-[8.5px] text-[#6B6B6B] font-sans leading-relaxed mt-1">
                    <AlertCircle className="h-4 w-4 text-[#00E599] shrink-0 mt-0.5" />
                    <span>Executing this order triggers synthetic micro-contract simulations within the client sandbox frame. No real capital risk will be committed.</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5 mt-2 font-mono">
                  <button
                    onClick={() => setTransactionModal(null)}
                    className="py-2 border border-[#2E2F33] hover:bg-[#2E2F33]/25 text-[#A0A0A0] text-[9px] font-bold uppercase rounded tracking-wider"
                  >
                    Decline Order
                  </button>
                  <button
                    onClick={handleExecuteTrade}
                    className={`py-2 text-[#0C0D0D] text-[9px] font-black uppercase rounded tracking-wider ${
                      transactionModal.action === "LONG"
                        ? "bg-[#00E599] hover:bg-[#00B87A]"
                        : "bg-red-500 hover:bg-red-600 text-white"
                    }`}
                  >
                    Confirm Order
                  </button>
                </div>
              </>
            )}

            <div className="absolute top-0 right-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#00E599]/30 to-transparent" />
          </div>
        </div>
      )}

    </div>
  );
}

// Inline badge component helper
function Badge({ text, variant }: { text: string; variant: "success" | "warning" }) {
  const color = variant === "success" 
    ? "bg-[#00E599]/10 border-[#00E599]/20 text-[#00E599]" 
    : "bg-yellow-500/10 border-yellow-500/20 text-yellow-500";
  return (
    <span className={`text-[7px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${color}`}>
      {text}
    </span>
  );
}
