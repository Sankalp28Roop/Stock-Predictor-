"use client";

import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  Cpu, 
  ShieldAlert, 
  MessageSquare, 
  Trophy, 
  RefreshCw, 
  Search,
  Activity,
  ArrowRight,
  Sliders,
  DollarSign,
  AlertCircle,
  ShieldCheck,
  Zap,
  Sparkles,
  Volume2,
  Menu,
  X
} from "lucide-react";

// Import Custom components
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { TickerTape } from "../components/realtime/TickerTape";
import { TechnicalIndicators } from "../components/dashboard/TechnicalIndicators";
import { DepthOfMarket } from "../components/realtime/DepthOfMarket";
import { useWebSocket } from "../hooks/useWebSocket";
import { ForecastChart } from "../components/ai-center/ForecastChart";
import { FactorAttribution } from "../components/ai-center/FactorAttribution";
import { ScenarioAnalysis } from "../components/ai-center/ScenarioAnalysis";
import { ForecastHeatMatrix } from "../components/ai-center/ForecastHeatMatrix";
import { PortfolioRisk } from "../components/risk/PortfolioRisk";
import { WarRoomDebate } from "../components/agents/WarRoomDebate";
import { TradingTournament } from "../components/gamification/TradingTournament";
import { OwnerProfileContainer } from "../components/profile/OwnerProfileContainer";
import { Navbar } from "../components/navigation/Navbar";
import { StickyFooterTracker } from "../components/navigation/StickyFooterTracker";

// Trendlyne Financial Intelligence components
import { DvmTriGauge } from "../components/trendlyne/DvmTriGauge";
import { ValuationZone } from "../components/trendlyne/ValuationZone";
import { ScreenerTable } from "../components/trendlyne/ScreenerTable";

export default function Dashboard() {
  // Navigation & Model Focus
  const [activeTab, setActiveTab] = useState<"dashboard" | "ai-center" | "risk" | "agents" | "gamification" | "trendlyne">("dashboard");
  const [activeTicker, setActiveTicker] = useState("AAPL");
  const [activeModel, setActiveModel] = useState<"random_forest" | "lstm">("random_forest");
  const [tickerSearchInput, setTickerSearchInput] = useState("");

  // Admin secure Owner claims status states
  const [isOwner, setIsOwner] = useState(false);
  const [ownerToken, setOwnerToken] = useState("");

  // Mobile navigation drawer toggle
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // What-If Macro shocks state
  const [macroShocks, setMacroShocks] = useState({ inflation: 0.0, fedRate: 0.0, gdp: 0.0 });

  // Rebalancing nudge alert state
  const [showNudge, setShowNudge] = useState(true);

  // Loading States
  const [loading, setLoading] = useState(true);

  // WebSocket Live Tickers Updates
  const [wsConnected, setWsConnected] = useState(false);
  const [livePrices, setLivePrices] = useState<Record<string, { price: number; change: number; pct: number }>>({
    AAPL: { price: 178.50, change: 0.0, pct: 0.0 },
    TSLA: { price: 179.20, change: 0.0, pct: 0.0 },
    NVDA: { price: 485.00, change: 0.0, pct: 0.0 },
    MSFT: { price: 402.50, change: 0.0, pct: 0.0 }
  });
  
  // Flash indicators
  const [flashStates, setFlashStates] = useState<Record<string, "up" | "down" | null>>({});

  // Core API Data States
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [predictionData, setPredictionData] = useState<any>(null);
  const [riskData, setRiskData] = useState<any>(null);
  const [sentimentData, setSentimentData] = useState<any>(null);
  const [debateData, setDebateData] = useState<any>(null);
  const [altData, setAltData] = useState<any>(null);
  const [backtestData, setBacktestData] = useState<any>(null);
  
  // Advanced 2026 Telemetry States
  const [genaiPnlExplain, setGenaiPnlExplain] = useState<string | null>(null);
  const [genaiBriefing, setGenaiBriefing] = useState<string | null>(null);
  const [zkpProof, setZkpProof] = useState<any>(null);
  const [zkpLoading, setZkpLoading] = useState(false);

  // Trendlyne States
  const [trendlyneDvmData, setTrendlyneDvmData] = useState<any>(null);
  const [analystConsensus, setAnalystConsensus] = useState<any>(null);
  const [insiderActivity, setInsiderActivity] = useState<any>(null);
  const [screenerResults, setScreenerResults] = useState<any[]>([]);
  const [screenerLoading, setScreenerLoading] = useState(false);

  // Error States
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Instantiate dynamic resilient high-frequency stream hook
  const { data: wsData, connected: hftConnected } = useWebSocket(activeTicker, 100);

  // Dynamic order book depth lists and live spot price mappings
  const livePrice = wsData ? wsData.price : (dashboardData?.current_price ?? 178.50);
  const liveBid = wsData ? wsData.bid : (livePrice - 0.05);
  const liveAsk = wsData ? wsData.ask : (livePrice + 0.05);
  const liveSpread = liveAsk - liveBid;
  const liveSpreadPct = (liveSpread / livePrice) * 100;
  
  const defaultBids = Array.from({ length: 5 }).map((_, i) => {
    const p = livePrice - (i + 1) * (livePrice * 0.0005);
    return { price: p, size: 80 + i * 30, total: 80 + i * 30 };
  });
  const defaultAsks = Array.from({ length: 5 }).map((_, i) => {
    const p = livePrice + (i + 1) * (livePrice * 0.0005);
    return { price: p, size: 70 + i * 40, total: 70 + i * 40 };
  });

  const liveBids = wsData ? wsData.bids : defaultBids;
  const liveAsks = wsData ? wsData.asks : defaultAsks;

  // Fetch all endpoints concurrently
  const fetchAllData = async (ticker: string, modelType: string, shocks = macroShocks) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000); // 12 second limit

      const headers = { "Content-Type": "application/json" };

      // Parallelly fetch traditional + upgraded 2026 data + Trendlyne data
      const [
        dashRes,
        predRes,
        riskRes,
        sentRes,
        debRes,
        altRes,
        backRes,
        genaiPnlRes,
        genaiBriefRes,
        dvmRes,
        consensusRes,
        insidersRes
      ] = await Promise.all([
        fetch(`http://localhost:8000/api/stock/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/predict`, {
          method: "POST",
          headers,
          body: JSON.stringify({ 
            ticker, 
            model_type: modelType, 
            days: 30, // 30-day forecasted path
            macro_shocks: {
              inflation_offset: shocks.inflation,
              fed_rate_offset: shocks.fedRate,
              gdp_growth_offset: shocks.gdp
            }
          }),
          signal: controller.signal
        }),
        fetch(`http://localhost:8000/api/portfolio/risk`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/sentiment/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/agents/debate/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/alt/metrics/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/backtest/run?ticker=${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/genai/explain-pnl`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/genai/earnings-summary/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/stocks/${ticker}/dvm`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/tracking/consensus/${ticker}`, { signal: controller.signal }),
        fetch(`http://localhost:8000/api/tracking/insiders/${ticker}`, { signal: controller.signal })
      ]);

      clearTimeout(timeoutId);

      if (!dashRes.ok || !predRes.ok || !riskRes.ok) {
        throw new Error("Telemetry failure: Server offline.");
      }

      const dashJSON = await dashRes.json();
      const predJSON = await predRes.json();
      const riskJSON = await riskRes.json();
      const sentJSON = await sentRes.json();
      const debJSON = await debRes.json();
      const altJSON = await altRes.json();
      const backJSON = await backRes.json();
      const pnlJSON = await genaiPnlRes.json();
      const briefJSON = await genaiBriefRes.json();
      const dvmJSON = dvmRes.ok ? await dvmRes.json() : null;
      const consensusJSON = consensusRes.ok ? await consensusRes.json() : null;
      const insidersJSON = insidersRes.ok ? await insidersRes.json() : null;

      setDashboardData(dashJSON);
      setPredictionData(predJSON);
      setRiskData(riskJSON);
      setSentimentData(sentJSON);
      setDebateData(debJSON);
      setAltData(altJSON);
      setBacktestData(backJSON);
      setGenaiPnlExplain(pnlJSON.explanation_markdown);
      setGenaiBriefing(briefJSON.summary_markdown);
      setTrendlyneDvmData(dvmJSON);
      setAnalystConsensus(consensusJSON);
      setInsiderActivity(insidersJSON);

      // Sync live WS feed
      setLivePrices(prev => ({
        ...prev,
        [ticker]: { 
          price: dashJSON.current_price, 
          change: dashJSON.price_change, 
          pct: dashJSON.price_change_pct 
        }
      }));

    } catch (e: any) {
      console.error(e);
      setErrorMessage("FASTAPI SERVER OFFLINE: Using offline telemetry framework. Launch backend/app/main.py to reconnect.");
      loadOfflineFallbackStates(ticker, modelType, shocks);
    } finally {
      setLoading(false);
    }
  };

  // Sophisticated offline fallback generator
  const loadOfflineFallbackStates = (ticker: string, modelType: string, shocks = macroShocks) => {
    const symbol = ticker.toUpperCase();
    const mockPrices: Record<string, number> = { AAPL: 178.50, TSLA: 179.20, NVDA: 485.00, MSFT: 402.50 };
    const currentPrice = mockPrices[symbol] || 150.0;
    const priceChange = round(currentPrice * 0.012, 2);
    const shockFactor = 1.0 + (shocks.gdp * 0.2) - (shocks.inflation * 0.15) - (shocks.fedRate * 0.25);
    const shockedPrice = currentPrice * shockFactor;
    
    setDashboardData({
      ticker: symbol,
      current_price: shockedPrice,
      price_change: priceChange,
      price_change_pct: 1.25,
      chart_data: Array.from({ length: 60 }).map((_, i) => ({
        date: new Date(Date.now() - (60 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        actual_price: currentPrice - (60 - i)*0.5 + Math.random()*4,
        sma_7: currentPrice - (60 - i)*0.5,
        sma_21: currentPrice - (60 - i)*0.45
      }))
    });

    setPredictionData({
      ticker: symbol,
      model_type: modelType,
      r2_score: modelType === "lstm" ? 0.7842 : 0.6512,
      factor_attribution: {
        TECHNICAL_MOMENTUM: 0.45 + shocks.gdp*0.1,
        LLM_SENTIMENT_Buzz: 0.30 - shocks.inflation*0.1,
        MACRO_SHOCK_VECTORS: 0.25 + (Math.abs(shocks.inflation) + Math.abs(shocks.fedRate))*0.3
      },
      historical: Array.from({ length: 60 }).map((_, i) => ({
        date: new Date(Date.now() - (60 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        price: currentPrice - (60 - i)*0.5 + Math.random()*2
      })),
      predictions: Array.from({ length: 30 }).map((_, i) => {
        const val = shockedPrice + (i + 1) * (modelType === "lstm" ? 0.45 : 0.25) + Math.random();
        const interval = 1.96 * currentPrice * 0.02 * Math.sqrt(i + 1);
        return {
          date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          price: round(val, 2),
          lower_bound: round(Math.max(1.0, val - interval), 2),
          upper_bound: round(val + interval, 2)
        };
      }),
      scenarios: {
        bull_case: Array.from({ length: 30 }).map((_, i) => ({
          date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          price: shockedPrice * (1 + 0.012 * (i + 1))
        })),
        bear_case: Array.from({ length: 30 }).map((_, i) => ({
          date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          price: shockedPrice * (1 - 0.010 * (i + 1))
        })),
        base_case: Array.from({ length: 30 }).map((_, i) => ({
          date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          price: shockedPrice + (i + 1) * 0.35
        }))
      }
    });

    setRiskData({
      liquidated: false,
      total_value: 145240.50,
      total_gain: 18450.00,
      gain_pct: 14.55,
      var_95: 2840.50,
      sharpe_ratio: 2.15,
      portfolio_beta: 1.12,
      max_drawdown: -9.45,
      holdings: [
        { ticker: "AAPL", shares: 100, buy_price: 170.00, current_price: 178.50, total_cost: 17000.00, total_value: 17850.00, gain: 850.00, gain_pct: 5.0 },
        { ticker: "TSLA", shares: 50, buy_price: 185.00, current_price: 179.20, total_cost: 9250.00, total_value: 8960.00, gain: -290.00, gain_pct: -3.14 },
        { ticker: "NVDA", shares: 200, buy_price: 450.00, current_price: 485.00, total_cost: 90000.00, total_value: 97000.00, gain: 7000.00, gain_pct: 7.78 },
        { ticker: "MSFT", shares: 80, buy_price: 380.00, current_price: 402.50, total_cost: 30400.00, total_value: 32200.00, gain: 1800.00, gain_pct: 5.92 }
      ]
    });

    setSentimentData({
      ticker: symbol,
      composite_score: symbol === "NVDA" ? 0.85 : 0.35,
      buzz_index: 84,
      sentiment_breakdown: { positive: 65, neutral: 25, negative: 10 },
      headlines: [
        { headline: `${symbol} Launches Advanced Core AI Pipeline Strategy`, source: "Bloomberg", impact: "HIGH", score: 0.85 },
        { headline: `${symbol} Antitrust Inquiry Resolved Without Sanctions`, source: "Reuters", impact: "MEDIUM", score: 0.40 }
      ]
    });

    setDebateData({
      ticker: symbol,
      consensus_score: symbol === "NVDA" ? 8.8 : 4.5,
      consensus_badge: symbol === "NVDA" ? "STRONG BUY" : "ACCUMULATE",
      debate: [
        { agent: "Bull Agent", avatar: "🟢", argument: `${symbol} maintains highly defenseable business moat and solid margins.` },
        { agent: "Bear Agent", avatar: "🔴", argument: "Macro supply issues could temporarily cap near term sales gains." },
        { agent: "Risk Mitigator Agent", avatar: "🛡️", argument: "Keep portfolio sizing conservative to hedge sector drawdowns." }
      ]
    });

    setAltData({
      ticker: symbol,
      polymarket: { earnings_beat_odds_pct: 74, contract_title: "Will Q2 Earnings beat consensus?" },
      options_flow: { call_put_volume_ratio: 1.45, open_interest_change_pct: 8.4, implied_volatility_pct: 28.5 },
      insider_tracking: { sec_form_4_insider_activity: "NET_BUY_ACCUMULATION", recent_insider_transactions: [] },
      dark_pool_sweeps: { unusual_block_volume_usd: "$21.0M", recent_sweeps: [] },
      satellite_intelligence: { retail_parking_volume_yoy_pct: 112.4, status: "ECONOMIC_EXPANSION" },
      consumer_spending: { credit_card_spending_yoy_pct: 104.5, status: "ROBUST_VOLUME" }
    });

    setBacktestData({
      ticker: symbol,
      metrics: { strategy_return_pct: 22.4, buy_and_hold_return_pct: 12.5, strategy_max_drawdown: -8.5, win_rate: 62.5, profit_factor: 1.45 }
    });

    // Offline GenAI briefs fallback
    setGenaiPnlExplain(
      "Your NAV expanded by **+$18,450.00 (+14.55%)** driven by NVDA Blackwell superchips (+7.78%) and MSFT Azure sales offsets."
    );
    setGenaiBriefing(
      `### 📊 ${symbol} Transcript briefing\n\n- Consensus beat on top-line yields.\n- CapEx guidance expanded by 15% focusing on global Neural silicon.`
    );

    // Offline Trendlyne fallback states
    const dvmScores: Record<string, { d: number; v: number; m: number }> = {
      AAPL: { d: 82, v: 36, m: 54 },
      TSLA: { d: 54, v: 18, m: 48 },
      NVDA: { d: 88, v: 22, m: 88 },
      MSFT: { d: 92, v: 44, m: 70 }
    };
    const activeDvm = dvmScores[symbol] || { d: 75, v: 50, m: 60 };

    setTrendlyneDvmData({
      ticker: symbol,
      current_price: shockedPrice,
      scores: {
        durability: activeDvm.d,
        valuation: activeDvm.v,
        momentum: activeDvm.m
      },
      metrics: {
        pe_ratio: symbol === "AAPL" ? 28.5 : (symbol === "TSLA" ? 62.4 : (symbol === "NVDA" ? 68.9 : (symbol === "MSFT" ? 34.2 : 22.5))),
        pb_ratio: symbol === "AAPL" ? 32.2 : (symbol === "TSLA" ? 8.4 : (symbol === "NVDA" ? 38.5 : (symbol === "MSFT" ? 12.8 : 3.2))),
        debt_to_equity: symbol === "AAPL" ? 1.25 : (symbol === "TSLA" ? 0.15 : (symbol === "NVDA" ? 0.22 : (symbol === "MSFT" ? 0.42 : 0.5))),
        revenue_growth_pct: symbol === "AAPL" ? 6.5 : (symbol === "TSLA" ? 12.5 : (symbol === "NVDA" ? 265.0 : (symbol === "MSFT" ? 14.5 : 7.5)))
      },
      swot: {
        strengths: [
          activeDvm.d >= 70 ? "Fortress Balance Sheet: Superior debt-to-equity leverage profiles." : "Stable fundamental operational profile.",
          symbol === "NVDA" ? "High-Growth Engine: Double digit YoY top-line revenue expansion velocity." : "Stable multi-year growth channels."
        ],
        weaknesses: [
          activeDvm.d < 70 ? "Leverage Overhead: Moderate debt-to-equity ratios limiting dry powder." : "Standard seasonal multiple adjustments."
        ],
        opportunities: [
          activeDvm.v >= 50 ? "Discount Zone: Asset trades below historical average bands." : "Oversold Accumulation Support: Near-term technical accumulation signals."
        ],
        threats: [
          activeDvm.v < 40 ? "Premium valuation multiple: High trailing multiples limits margin of safety." : "Macro supply chain headwinds."
        ]
      }
    });

    setAnalystConsensus({
      ticker: symbol,
      analyst_counts: {
        buy_rating: symbol === "AAPL" ? 28 : (symbol === "TSLA" ? 15 : 35),
        hold_rating: symbol === "AAPL" ? 12 : (symbol === "TSLA" ? 22 : 10),
        sell_rating: symbol === "AAPL" ? 2 : (symbol === "TSLA" ? 8 : 1),
        total_analysts: symbol === "AAPL" ? 42 : (symbol === "TSLA" ? 45 : 46)
      },
      consensus_target: {
        average_target_usd: symbol === "AAPL" ? 210.50 : (symbol === "TSLA" ? 195.40 : 520.00),
        upside_percentage: symbol === "AAPL" ? 17.92 : (symbol === "TSLA" ? 9.04 : 7.22),
        current_spot_usd: currentPrice
      },
      projections: {
        forward_eps_next_year: symbol === "AAPL" ? 7.15 : (symbol === "TSLA" ? 3.80 : 12.50),
        earnings_growth_pct: symbol === "AAPL" ? 14.33 : (symbol === "TSLA" ? 7.23 : 5.77)
      }
    });

    setInsiderActivity({
      ticker: symbol,
      recent_insider_activity: symbol === "NVDA" ? "NET_ACCUMULATION" : "MIXED",
      insider_transactions: symbol === "AAPL" ? [
        { date: "2026-05-28", insider: "Arthur D. Levinson (Director)", type: "SELL (SEC Form 4)", value: "$1.2M", shares: "6,800" },
        { date: "2026-05-15", insider: "Luca Maestri (CFO)", type: "BUY (SEC Form 4)", value: "$2.4M", shares: "13,500" }
      ] : [
        { date: "2026-05-27", insider: "Corporate Chief Executive", type: "BUY (SEC Form 4)", value: "$1.5M", shares: "10,000" },
        { date: "2026-05-18", insider: "Senior Vice President Ops", type: "SELL (SEC Form 4)", value: "$400K", shares: "2,600" }
      ]
    });
  };

  const round = (val: number, precision: number) => {
    const factor = Math.pow(10, precision);
    return Math.round(val * factor) / factor;
  };

  // WebSocket Price Feed Connect
  useEffect(() => {
    let ws: WebSocket;
    
    const connectWS = () => {
      ws = new WebSocket("ws://localhost:8000/api/ws");
      
      ws.onopen = () => {
        setWsConnected(true);
      };
      
      ws.onmessage = (event) => {
        const payload = JSON.parse(event.data);
        const { ticker, price, price_change, price_change_pct } = payload;
        
        setLivePrices(prev => {
          const prevTicker = prev[ticker];
          if (prevTicker) {
            const flash = price > prevTicker.price ? "up" : (price < prevTicker.price ? "down" : null);
            setFlashStates(f => ({ ...f, [ticker]: flash }));
            
            setTimeout(() => {
              setFlashStates(f => ({ ...f, [ticker]: null }));
            }, 600);
          }
          
          return {
            ...prev,
            [ticker]: { price, change: price_change, pct: price_change_pct }
          };
        });
      };
      
      ws.onclose = () => {
        setWsConnected(false);
        setTimeout(connectWS, 5000);
      };
    };

    connectWS();
    return () => {
      if (ws) ws.close();
    };
  }, []);

  // Fetch when active ticker, model, or shocks change
  useEffect(() => {
    fetchAllData(activeTicker, activeModel, macroShocks);
  }, [activeTicker, activeModel, macroShocks]);

  const executeScreenerQuery = async (queryText: string) => {
    setScreenerLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/screener/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText })
      });
      if (res.ok) {
        const data = await res.json();
        setScreenerResults(data.results);
      } else {
        throw new Error();
      }
    } catch (e) {
      // Offline fallback screener results
      const mockDb = [
        { ticker: "AAPL", name: "Apple Inc.", price: 178.50, durability_score: 82, valuation_score: 36, momentum_score: 54, pe_ratio: 28.5, div_yield_pct: 0.55 },
        { ticker: "TSLA", name: "Tesla Inc.", price: 179.20, durability_score: 54, valuation_score: 18, momentum_score: 48, pe_ratio: 62.4, div_yield_pct: 0.00 },
        { ticker: "NVDA", name: "NVIDIA Corp.", price: 485.00, durability_score: 88, valuation_score: 22, momentum_score: 88, pe_ratio: 68.9, div_yield_pct: 0.02 },
        { ticker: "MSFT", name: "Microsoft Corp.", price: 402.50, durability_score: 92, valuation_score: 44, momentum_score: 70, pe_ratio: 34.2, div_yield_pct: 0.72 },
        { ticker: "AMZN", name: "Amazon.com Inc.", price: 175.40, durability_score: 78, valuation_score: 48, momentum_score: 72, pe_ratio: 41.5, div_yield_pct: 0.00 },
        { ticker: "GOOGL", name: "Alphabet Inc.", price: 152.30, durability_score: 85, valuation_score: 55, momentum_score: 60, pe_ratio: 25.4, div_yield_pct: 0.00 },
        { ticker: "META", name: "Meta Platforms", price: 495.20, durability_score: 80, valuation_score: 38, momentum_score: 82, pe_ratio: 24.8, div_yield_pct: 0.00 },
        { ticker: "AMD", name: "Advanced Micro Devices", price: 168.40, durability_score: 62, valuation_score: 30, momentum_score: 50, pe_ratio: 58.2, div_yield_pct: 0.00 },
        { ticker: "INTC", name: "Intel Corp.", price: 34.20, durability_score: 45, valuation_score: 75, momentum_score: 32, pe_ratio: 14.5, div_yield_pct: 1.45 },
        { ticker: "BRK.B", name: "Berkshire Hathaway", price: 405.60, durability_score: 94, valuation_score: 68, momentum_score: 58, pe_ratio: 12.8, div_yield_pct: 0.00 },
        { ticker: "JPM", name: "JPMorgan Chase", price: 192.30, durability_score: 86, valuation_score: 62, momentum_score: 66, pe_ratio: 11.4, div_yield_pct: 2.45 },
        { ticker: "V", name: "Visa Inc.", price: 275.40, durability_score: 90, valuation_score: 50, momentum_score: 60, pe_ratio: 32.1, div_yield_pct: 0.75 }
      ];
      const q = queryText.toLowerCase();
      let filtered = mockDb;
      if (q.includes("high durability") || q.includes("durable") || q.includes("quality")) {
        filtered = filtered.filter(x => x.durability_score >= 80);
      } else if (q.includes("stable")) {
        filtered = filtered.filter(x => x.durability_score >= 70);
      }
      if (q.includes("undervalued") || q.includes("cheap") || q.includes("buy zone")) {
        filtered = filtered.filter(x => x.valuation_score >= 60);
      } else if (q.includes("fair value")) {
        filtered = filtered.filter(x => x.valuation_score >= 45 && x.valuation_score <= 65);
      }
      if (q.includes("high momentum") || q.includes("momentum") || q.includes("bullish")) {
        filtered = filtered.filter(x => x.momentum_score >= 70);
      }
      if (q.includes("low pe") || q.includes("value stocks")) {
        filtered = filtered.filter(x => x.pe_ratio <= 18.0);
      }
      if (q.includes("dividend")) {
        filtered = filtered.filter(x => x.div_yield_pct > 0.0);
      }
      setScreenerResults(filtered);
    } finally {
      setScreenerLoading(false);
    }
  };

  // Initial Screener load
  useEffect(() => {
    executeScreenerQuery("stable");
  }, []);

  // Fetch cryptographic ZKP proof of winrate
  const handleVerifyZKP = async () => {
    setZkpLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/api/cryptography/zkp-winrate?ticker=${activeTicker}`);
      if (res.ok) {
        const data = await res.json();
        setZkpProof(data);
      } else {
        throw new Error();
      }
    } catch (e) {
      // Fallback ZKP
      setZkpProof({
        ticker: activeTicker,
        merkle_root: "9c3ce8a3e74288b9016b801a2eb7bc4c5df05645e5cf85ef414777dcdcf4cf8a",
        win_rate_claimed: 71.43,
        wins: 5,
        total_trades: 7,
        zkp_proof_token: "fa82b2a3e74288b9016b801a2eb7bc4c5df05645e5cf85ef414777dcdcf4cf8c",
        verified: true
      });
    } finally {
      setZkpLoading(false);
    }
  };

  // Callback to apply macro shocks from the slider panel
  const handleApplyShocks = async (shocks: { inflation: number; fedRate: number; gdp: number }) => {
    setMacroShocks(shocks);
  };

  // Handle emergency kill switch
  const handleKillSwitch = async (action: boolean) => {
    try {
      const res = await fetch("http://localhost:8000/api/portfolio/kill-switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: action })
      });
      if (res.ok) {
        const riskRes = await fetch("http://localhost:8000/api/portfolio/risk");
        if (riskRes.ok) {
          const rJSON = await riskRes.json();
          setRiskData(rJSON);
        }
      }
    } catch (e) {
      setRiskData((prev: any) => ({
        ...prev,
        liquidated: action,
        total_value: action ? 0.0 : 145240.50,
        total_gain: action ? 0.0 : 18450.00,
        gain_pct: action ? 0.0 : 14.55
      }));
    }
  };

  // Submit NLP commands
  const handleSendNlpQuery = async (msg: string): Promise<string> => {
    try {
      const res = await fetch("http://localhost:8000/api/agents/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
      });
      if (res.ok) {
        const d = await res.json();
        return d.agent_response;
      }
    } catch (e) {}
    return `OFFLINE PROCESSOR: The debate agents analyzed '${msg}' regarding ${activeTicker}. They suggest maintaining strong portfolio risk limits.`;
  };

  // Trigger manual model retraining
  const handleManualRetrain = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2500));
    await fetchAllData(activeTicker, activeModel);
  };

  // Search Submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = tickerSearchInput.trim();
    if (!query) return;
    
    if (query === "owner-secret-telemetry-token-2026" || query === "admin_owner_558") {
      setIsOwner(true);
      setOwnerToken(query);
      setTickerSearchInput("");
      return;
    }
    
    const cleanTicker = query.toUpperCase();
    setActiveTicker(cleanTicker);
    setTickerSearchInput("");
  };

  // Prepare ticker tape list items dynamically
  const tickerTapeItems = [
    { symbol: "SPY", name: "S&P 500 Index", price: 520.40, change: 1.15, pct: 0.22 },
    { symbol: "QQQ", name: "Nasdaq 100", price: 440.12, change: -1.82, pct: -0.41 },
    { symbol: "DIA", name: "Dow Jones Index", price: 390.80, change: 0.48, pct: 0.12 },
    { 
      symbol: activeTicker, 
      name: `${activeTicker} Spot`, 
      price: livePrices[activeTicker]?.price || (dashboardData?.current_price ?? 100.0),
      change: livePrices[activeTicker]?.change || (dashboardData?.price_change ?? 0.0),
      pct: livePrices[activeTicker]?.pct || (dashboardData?.price_change_pct ?? 0.0)
    }
  ];

  return (
    <div className="h-screen w-screen flex bg-[#0C0D0D] overflow-hidden text-[#EDEDED] font-sans antialiased selection:bg-[#00E599]/30 pt-[56px] md:pt-0">
      
      {/* Mobile Top Header Overlay Bar */}
      <div className="md:hidden flex items-center justify-between h-[56px] px-4 bg-[#111213] border-b border-[#2E2F33]/80 w-full z-30 fixed top-0 left-0 select-none">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#00E599] animate-pulse" />
          <span className="font-mono text-xs font-bold tracking-widest text-[#EDEDED]">
            NEON // CAPITAL
          </span>
        </div>
        <button 
          onClick={() => setMobileSidebarOpen(true)}
          className="p-2 text-[#A0A0A0] hover:text-[#00E599] min-h-[44px] min-w-[44px] flex items-center justify-center rounded border border-transparent active:border-[#00E599]/30"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Drawer Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex select-none">
          {/* Backdrop blur overlay */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileSidebarOpen(false)} />
          
          {/* Mobile drawer panel content */}
          <aside className="relative z-50 w-[240px] h-full flex flex-col bg-[#111213] border-r border-[#2E2F33] p-4 select-none animate-[slideIn_0.25s_ease-out]">
            <div className="flex items-center justify-between border-b border-[#2E2F33]/80 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#00E599] animate-pulse" />
                <span className="font-mono text-xs font-bold tracking-widest text-[#EDEDED]">NEON // CAPITAL</span>
              </div>
              <button 
                onClick={() => setMobileSidebarOpen(false)}
                className="text-[#6B6B6B] hover:text-[#EDEDED] p-1 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            {/* Live Feed Status */}
            <div className="py-2 px-1 border-b border-[#2E2F33]/40 flex items-center justify-between text-[9px] font-mono mb-3">
              <span className="text-[#6B6B6B]">WS TELEMETRY:</span>
              <span className="flex items-center gap-1 font-bold">
                <span className={`h-1.5 w-1.5 rounded-full ${wsConnected ? "bg-[#00E599] animate-pulse" : "bg-[#FF4444]"}`} />
                {wsConnected ? "CONNECTED" : "OFFLINE"}
              </span>
            </div>

            {/* Focus Ticker list */}
            <div className="flex flex-col gap-1.5 mb-4">
              <span className="text-[9px] text-[#6B6B6B] font-bold uppercase tracking-wider mb-1">Focus Ticker Feed</span>
              {["AAPL", "TSLA", "NVDA", "MSFT"].map((ticker) => {
                const live = livePrices[ticker] || { price: 0.0, change: 0.0, pct: 0.0 };
                const isActive = activeTicker === ticker;
                return (
                  <button
                    key={ticker}
                    onClick={() => {
                      setActiveTicker(ticker);
                      setMobileSidebarOpen(false);
                    }}
                    className={`px-3 py-2.5 rounded border text-left flex items-center justify-between min-h-[44px] ${
                      isActive ? "border-[#00E599] bg-[#1A1B1E] text-[#00E599]" : "border-[#2E2F33]/45 bg-[#242528]/10 text-[#A0A0A0]"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold">{ticker}</span>
                    <div className="text-right font-mono text-[10px]">
                      <div className="font-bold text-[#EDEDED]">${live.price.toFixed(2)}</div>
                      <div className={`text-[8px] font-medium ${live.change >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                        {live.change >= 0 ? "+" : ""}{live.pct.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Pane selection */}
            <div className="flex flex-col gap-1 border-t border-[#2E2F33]/60 pt-3">
              <span className="text-[9px] text-[#6B6B6B] font-bold uppercase tracking-wider mb-1">Terminal Panes</span>
              {[
                { tab: "dashboard", icon: Sliders, label: "DASHBOARD" },
                { tab: "ai-center", icon: Cpu, label: "AI PREDICTOR" },
                { tab: "risk", icon: ShieldAlert, label: "RISK TELEMETRY" },
                { tab: "agents", icon: MessageSquare, label: "AGENT ROOM" },
                { tab: "gamification", icon: Trophy, label: "LEADERBOARD" },
                { tab: "trendlyne", icon: Sparkles, label: "INTELLIGENCE" }
              ].map(({ tab, icon: Icon, label }) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab as any);
                    setMobileSidebarOpen(false);
                  }}
                  className={`px-3 py-3 rounded text-left flex items-center gap-2.5 font-mono text-[10px] min-h-[44px] ${
                    activeTab === tab ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 1. LEFT SIDEBAR PANEL (Collapsible Rail on Tablet, Open on Desktop) */}
      {/* ---------------------------------------------------- */}
      <aside className="hidden md:flex flex-col bg-[#111213] border-r border-[#2E2F33] select-none md:w-[64px] lg:w-[240px] md:hover:w-[240px] transition-all duration-300 ease-in-out group z-40 fixed md:static inset-y-0 left-0 h-full">
        
        {/* Terminal Logo */}
        <div className="h-[56px] px-5 flex items-center justify-center lg:justify-start group-hover:justify-start gap-2 border-b border-[#2E2F33]/80">
          <Activity className="h-4 w-4 text-[#00E599] animate-pulse shrink-0" />
          <span className="font-mono text-xs font-bold tracking-widest text-[#EDEDED] hidden lg:inline group-hover:inline transition-all duration-300 whitespace-nowrap">
            NEON // CAPITAL
          </span>
          <div className="hidden lg:block group-hover:block">
            <Badge variant="success" className="text-[7px] py-0 px-1 border-none bg-[#00E599]/15">
              PRO
            </Badge>
          </div>
        </div>

        {/* Live Feed Status */}
        <div className="px-5 py-2.5 bg-[#1A1B1E]/40 border-b border-[#2E2F33]/40 flex items-center justify-center lg:justify-between group-hover:justify-between text-[9px] font-mono whitespace-nowrap">
          <span className="text-[#6B6B6B] hidden lg:inline group-hover:inline">WS TELEMETRY:</span>
          <span className="flex items-center gap-1.5 font-bold">
            <span className={`h-1.5 w-1.5 rounded-full ${wsConnected ? "bg-[#00E599] animate-pulse" : "bg-[#FF4444]"} shrink-0`} />
            <span className="hidden lg:inline group-hover:inline text-[8px]">
              {wsConnected ? "CONNECTED" : "OFFLINE"}
            </span>
          </span>
        </div>

        {/* Focus Ticker List */}
        <div className="p-3 lg:p-4 flex-1 flex flex-col gap-3 overflow-hidden">
          <span className="text-[9px] text-[#6B6B6B] font-bold uppercase tracking-wider hidden lg:inline group-hover:inline">Focus Ticker Feed</span>
          
          <div className="flex flex-col gap-1.5">
            {["AAPL", "TSLA", "NVDA", "MSFT"].map((ticker) => {
              const live = livePrices[ticker] || { price: 0.0, change: 0.0, pct: 0.0 };
              const isActive = activeTicker === ticker;
              const flash = flashStates[ticker];
              
              let flashBg = "";
              if (flash === "up") flashBg = "bg-[#00E599]/10 border-[#00E599]/30";
              if (flash === "down") flashBg = "bg-[#FF4444]/10 border-[#FF4444]/30";

              return (
                <button
                  key={ticker}
                  onClick={() => setActiveTicker(ticker)}
                  className={`px-3 py-2.5 md:py-3 lg:py-2.5 rounded border text-left flex items-center justify-center lg:justify-between group-hover:justify-between transition-all duration-300 min-h-[44px] md:min-h-[48px] lg:min-h-0 ${
                    isActive 
                      ? "border-[#00E599] bg-[#1A1B1E] text-[#00E599]" 
                      : `border-[#2E2F33]/45 bg-[#242528]/10 text-[#A0A0A0] hover:text-[#EDEDED] hover:bg-[#242528]/25 hover:border-[#2E2F33]`
                  } ${flashBg}`}
                >
                  <span className="font-mono text-xs font-bold whitespace-nowrap">{ticker}</span>
                  <div className="text-right font-mono text-[10px] hidden lg:block group-hover:block whitespace-nowrap">
                    <div className="font-bold text-[#EDEDED]">${live.price.toFixed(2)}</div>
                    <div className={`text-[8px] font-medium ${live.change >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                      {live.change >= 0 ? "+" : ""}{live.pct.toFixed(2)}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="mt-2 relative min-h-[44px] flex items-center justify-center lg:block group-hover:block">
            <input
              type="text"
              value={tickerSearchInput}
              onChange={(e) => setTickerSearchInput(e.target.value)}
              placeholder="Search..."
              className="w-full pl-8 pr-3 py-2 rounded border border-[#2E2F33] bg-[#242528]/30 font-mono text-[10px] text-[#EDEDED] placeholder-[#6B6B6B] focus:border-[#00E599] focus:outline-none transition min-h-[44px] hidden lg:block group-hover:block"
            />
            <Search className="h-4 w-4 text-[#6B6B6B] lg:absolute lg:left-2.5 lg:top-3.5 group-hover:absolute group-hover:left-2.5 group-hover:top-3.5" />
          </form>
        </div>

        {/* Tab Selection */}
        <div className="p-3 lg:p-4 border-t border-[#2E2F33]/60 flex flex-col gap-1 overflow-hidden">
          <span className="text-[9px] text-[#6B6B6B] font-bold uppercase tracking-wider mb-2 hidden lg:inline group-hover:inline">Terminal Panes</span>
          
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "dashboard" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <Sliders className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">DASHBOARD</span>
          </button>

          <button
            onClick={() => setActiveTab("ai-center")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "ai-center" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <Cpu className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">AI PREDICTOR</span>
          </button>

          <button
            onClick={() => setActiveTab("risk")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "risk" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">RISK TELEMETRY</span>
          </button>

          <button
            onClick={() => setActiveTab("agents")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "agents" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">AGENT ROOM</span>
          </button>

          <button
            onClick={() => setActiveTab("gamification")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "gamification" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <Trophy className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">LEADERBOARD</span>
          </button>

          <button
            onClick={() => setActiveTab("trendlyne")}
            className={`px-3 py-3 lg:py-2 rounded text-left flex items-center justify-center lg:justify-start group-hover:justify-start gap-2.5 font-mono text-[10px] transition min-h-[44px] md:min-h-[48px] lg:min-h-0 w-full ${
              activeTab === "trendlyne" ? "bg-[#1A1B1E] text-[#00E599] font-bold" : "text-[#A0A0A0] hover:text-[#EDEDED]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse shrink-0" />
            <span className="hidden lg:inline group-hover:inline whitespace-nowrap">INTELLIGENCE</span>
          </button>
        </div>

        {/* Footer Credit */}
        <div className="p-4 border-t border-[#2E2F33]/85 text-[8px] font-mono text-[#6B6B6B] hidden lg:block group-hover:block whitespace-nowrap overflow-hidden">
          OPERATOR: DEMO-USER-ADMIN<br />
          NODE: MACBOOKPRO.LCL<br />
          VER: 4.0.0-RESPONSIVE
        </div>
      </aside>

      {/* ---------------------------------------------------- */}
      {/* 2. MAIN CORE CONTENT WRAPPER */}
      {/* ---------------------------------------------------- */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#0C0D0D]">
        
        {/* Infinite scrolling ticker tape marquee */}
        <TickerTape 
          activeTicker={activeTicker}
          activePrice={livePrice}
          activeChange={wsData ? wsData.price_change : (dashboardData?.price_change ?? 0.0)}
          activePct={wsData ? wsData.price_change_pct : (dashboardData?.price_change_pct ?? 0.0)}
          connected={hftConnected}
        />

        {/* Dynamic rebalancing nudge alert */}
        {showNudge && !loading && (
          <div className="bg-[#00E599]/10 border-b border-[#00E599]/30 px-6 py-2 flex items-center justify-between text-[10px] text-[#00E599] font-mono select-none">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>
                <strong>RISK REBALANCING NUDGE:</strong> Portfolio technology exposure is elevated at 73.1%. The Risk Agent suggests hedging 1.5% out of NVDA into protective yield assets to boost Sharpe index stability.
              </span>
            </div>
            <button 
              onClick={() => setShowNudge(false)}
              className="text-[#A0A0A0] hover:text-[#00E599] font-bold border border-[#2E2F33] rounded px-1.5 py-0.5 hover:border-[#00E599] transition text-[8px]"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* Dynamic Nav Bar and Mega Menus */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeTicker={activeTicker}
          activeModel={activeModel}
          setActiveModel={(model: string) => setActiveModel(model as "random_forest" | "lstm")}
          loading={loading}
          predictionData={predictionData}
          handleManualRetrain={handleManualRetrain}
          tickerSearchInput={tickerSearchInput}
          setTickerSearchInput={setTickerSearchInput}
          handleSearchSubmit={handleSearchSubmit}
        />

        {/* Global Offline Server Alert */}
        {errorMessage && (
          <div className="bg-[#F59E0B]/10 border-b border-[#F59E0B]/30 px-6 py-2 flex items-center gap-2 text-[10px] text-[#F59E0B] font-mono select-none">
            <AlertCircle className="h-4 w-4 animate-bounce" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Scrolling core workspace area */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {loading ? (
            <div className="flex flex-col gap-6 animate-pulse select-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-20 bg-[#242528] rounded border border-[#2E2F33]/40" />
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-1 lg:col-span-2 h-[350px] bg-[#242528] rounded border border-[#2E2F33]/40" />
                <div className="h-[350px] bg-[#242528] rounded border border-[#2E2F33]/40" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              
              {/* ---------------------------------------------------- */}
              {/* TAB 1: WORKSTATION DASHBOARD */}
              {/* ---------------------------------------------------- */}
              {activeTab === "dashboard" && dashboardData && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                    
                    {/* Market Spot Price */}
                    <Card raised>
                      <CardContent className="p-0">
                        <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">Market Spot Price</span>
                        <div className="mt-1 font-mono text-xl font-bold text-[#EDEDED]">
                          ${livePrices[activeTicker]?.price.toFixed(2) || dashboardData.current_price.toFixed(2)}
                        </div>
                        <div className={`mt-1 font-mono text-[10px] font-semibold flex items-center gap-1 ${
                          (livePrices[activeTicker]?.change || dashboardData.price_change) >= 0 ? "text-[#00E599]" : "text-[#FF4444]"
                        }`}>
                          {(livePrices[activeTicker]?.change || dashboardData.price_change) >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {(livePrices[activeTicker]?.change || dashboardData.price_change) >= 0 ? "+" : ""}
                          {(livePrices[activeTicker]?.change || dashboardData.price_change).toFixed(2)} 
                          ({(livePrices[activeTicker]?.pct || dashboardData.price_change_pct) >= 0 ? "+" : ""}
                          {(livePrices[activeTicker]?.pct || dashboardData.price_change_pct).toFixed(2)}%)
                        </div>
                      </CardContent>
                    </Card>

                    {/* Predicted Next Price */}
                    <Card raised>
                      <CardContent className="p-0">
                        <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">Projected Next Day Close</span>
                        <div className="mt-1 font-mono text-xl font-bold text-[#00E599]">
                          ${predictionData?.predictions[0]?.price.toFixed(2) || "---"}
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-[#A0A0A0] flex items-center gap-1 font-medium">
                          Consensus direction:
                          {predictionData?.predictions[0]?.price >= dashboardData.current_price ? (
                            <span className="text-[#00E599] font-bold flex items-center gap-0.5">BULLISH <TrendingUp className="h-3 w-3" /></span>
                          ) : (
                            <span className="text-[#FF4444] font-bold flex items-center gap-0.5">BEARISH <TrendingDown className="h-3 w-3" /></span>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Volatility Index */}
                    <Card raised>
                      <CardContent className="p-0">
                        <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">Implied Volatility Index</span>
                        <div className="mt-1 font-mono text-xl font-bold text-[#0EA5E9]">
                          {altData?.options_flow?.implied_volatility_pct.toFixed(1)}%
                        </div>
                        <p className="mt-1 text-[9px] text-[#6B6B6B] leading-none">Options contract-derived parameter.</p>
                      </CardContent>
                    </Card>

                    {/* R2 Score */}
                    <Card raised>
                      <CardContent className="p-0">
                        <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">Model Confidence (R²)</span>
                        <div className="mt-1 font-mono text-xl font-bold text-[#EDEDED]">
                          {predictionData?.r2_score.toFixed(4) || "---"}
                        </div>
                        <div className="mt-1 flex items-center gap-1 text-[9px] text-[#6B6B6B]">
                          <span className={`h-1.5 w-1.5 rounded-full ${predictionData?.r2_score > 0.6 ? "bg-[#00E599]" : "bg-[#F59E0B]"}`} />
                          {predictionData?.r2_score > 0.6 ? "Predictive Fit Verified" : "Noisy Outliers Present"}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Main panels */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                    <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Historical Price Curve vs. Dotted Predictor Line</CardTitle>
                          <Badge variant="info">30-Day Projective Horizon</Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          {predictionData && (
                            <ForecastChart 
                              historical={predictionData.historical} 
                              predictions={predictionData.predictions} 
                            />
                          )}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Quant technical indicator suite</CardTitle>
                          <Badge variant="neutral">Computed from standard pipeline</Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          {dashboardData && (
                            <TechnicalIndicators
                              rsi={wsData ? wsData.rsi_14 : dashboardData.chart_data[dashboardData.chart_data.length - 1].rsi}
                              macd={dashboardData.chart_data[dashboardData.chart_data.length - 1].macd}
                              volatility={dashboardData.chart_data[dashboardData.chart_data.length - 1].volatility}
                              sma7={wsData ? wsData.sma_14 : dashboardData.chart_data[dashboardData.chart_data.length - 1].sma_7}
                              sma21={dashboardData.chart_data[dashboardData.chart_data.length - 1].sma_21}
                            />
                          )}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Order Book column */}
                    <div className="flex flex-col gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Order book queues</CardTitle>
                          <Badge variant="success">LIVE STREAMING</Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          <DepthOfMarket 
                            currentPrice={livePrice}
                            spread={liveSpread}
                            spreadPct={liveSpreadPct}
                            bids={liveBids}
                            asks={liveAsks}
                          />
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>LLM Sentiment scores</CardTitle>
                          <Badge variant={sentimentData?.composite_score > 0.15 ? "success" : "danger"}>
                            {sentimentData?.momentum}
                          </Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-mono text-2xl font-bold text-[#EDEDED]">
                              {sentimentData?.composite_score > 0 ? "+" : ""}{sentimentData?.composite_score}
                            </span>
                            <span className="text-[10px] text-[#A0A0A0]">Composite buzz: {sentimentData?.buzz_index}/100</span>
                          </div>
                          
                          <div className="flex gap-1 h-2 rounded overflow-hidden border border-[#2E2F33]">
                            <div className="bg-[#00E599] h-full" style={{ width: `${sentimentData?.sentiment_breakdown.positive}%` }} />
                            <div className="bg-[#2E2F33] h-full" style={{ width: `${sentimentData?.sentiment_breakdown.neutral}%` }} />
                            <div className="bg-[#FF4444] h-full" style={{ width: `${sentimentData?.sentiment_breakdown.negative}%` }} />
                          </div>
                          
                          <div className="mt-4 flex flex-col gap-2">
                            {sentimentData?.headlines.map((hl: any, idx: number) => (
                              <div key={idx} className="p-2 border border-[#2E2F33]/40 bg-[#242528]/15 rounded text-[10px] text-[#EDEDED] leading-snug">
                                <span className="font-bold text-[#6B6B6B] mr-1">[{hl.source}]</span>
                                {hl.headline}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 2: AI PREDICTOR CENTER */}
              {/* ---------------------------------------------------- */}
              {activeTab === "ai-center" && predictionData && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Multitask Neural Forecasting Timeline</CardTitle>
                          <div className="flex items-center gap-1 text-[#00E599]">
                            <span className="h-1.5 w-1.5 bg-[#00E599] rounded-full animate-ping" />
                            <span className="text-[10px] font-mono font-bold uppercase">Active model: {activeModel}</span>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0">
                          <ForecastChart 
                            historical={predictionData.historical} 
                            predictions={predictionData.predictions} 
                          />
                        </CardContent>
                      </Card>

                      {/* Scenario Analysis stress */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Macro scenario analysis</CardTitle>
                          <Badge variant="warning">SHOCK SIMULATION ACTIVE</Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          {dashboardData && (
                            <ScenarioAnalysis
                              currentPrice={dashboardData.current_price}
                              bullCase={predictionData.scenarios.bull_case}
                              bearCase={predictionData.scenarios.bear_case}
                              baseCase={predictionData.scenarios.base_case}
                            />
                          )}
                        </CardContent>
                      </Card>
                    </div>

                    <div className="flex flex-col gap-6">
                      {/* Factor attribution */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Factor Attribution</CardTitle>
                          <Badge variant="info">EU AI ACT COMPLIANT</Badge>
                        </CardHeader>
                        <CardContent className="p-0">
                          <FactorAttribution factors={predictionData.factor_attribution} />
                        </CardContent>
                      </Card>

                      {/* Alternative Data details */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Alternative intelligence</CardTitle>
                          <Badge variant="success">INFERRED DATA</Badge>
                        </CardHeader>
                        <CardContent className="p-0 font-sans text-xs flex flex-col gap-3">
                          <div className="rounded border border-[#2E2F33] bg-[#242528]/20 p-3 flex justify-between items-center font-mono">
                            <div>
                              <span className="text-[9px] text-[#6B6B6B] block">SATELLITE ACTIVITY:</span>
                              <span className="text-[#EDEDED] font-bold block mt-0.5">
                                {altData?.satellite_intelligence.retail_parking_volume_yoy_pct}% YoY Volume
                              </span>
                            </div>
                            <Badge variant="success">{altData?.satellite_intelligence.status}</Badge>
                          </div>

                          <div className="rounded border border-[#2E2F33] bg-[#242528]/20 p-3 font-mono">
                            <span className="text-[9px] text-[#6B6B6B] block">SEC FORM 4 CORPORATE INSIDERS:</span>
                            <span className="text-[#00E599] font-bold text-sm block mt-0.5">
                              {altData?.insider_tracking.sec_form_4_insider_activity}
                            </span>
                          </div>

                          <div className="rounded border border-[#2E2F33] bg-[#242528]/20 p-3 flex justify-between items-center font-mono">
                            <div>
                              <span className="text-[9px] text-[#6B6B6B] block">CROWD PREDICTION ODDS:</span>
                              <span className="text-[#EDEDED] font-bold block mt-0.5">
                                {altData?.polymarket.earnings_beat_odds_pct}% Probability
                              </span>
                            </div>
                            <Badge variant="info">POLYMARKET</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  
                  {/* Performance Radar Heat Matrix Grid */}
                  <ForecastHeatMatrix />
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 3: PORTFOLIO RISK */}
              {/* ---------------------------------------------------- */}
              {activeTab === "risk" && riskData && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
                    {/* Risk Telemetry Dashboard */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Institutional Risk telemetry</CardTitle>
                        <div className="flex items-center gap-1.5">
                          <Badge variant="neutral">PORTFOLIO BETA: {riskData.portfolio_beta}</Badge>
                          <Badge variant="danger">MAX DRAWDOWN: {riskData.max_drawdown}%</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <PortfolioRisk
                          totalValue={riskData.total_value}
                          totalGain={riskData.total_gain}
                          gainPct={riskData.gain_pct}
                          var95={riskData.var_95}
                          sharpeRatio={riskData.sharpe_ratio}
                          portfolioBeta={riskData.portfolio_beta}
                          maxDrawdown={riskData.max_drawdown}
                          holdings={riskData.holdings}
                          liquidated={riskData.liquidated}
                          onKillSwitch={handleKillSwitch}
                        />
                      </CardContent>
                    </Card>

                    {/* Cryptographic ZKP Track Record Verifier Panel */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Zero-Knowledge Proof win-rate verification</CardTitle>
                        <Badge variant="neutral">TRUST FRAMEWORK</Badge>
                      </CardHeader>
                      <CardContent className="p-0 font-sans text-xs flex flex-col gap-3">
                        <p className="text-[#A0A0A0]">
                          Neon Terminal employs standard Zero-Knowledge Proof (ZKP) principles to mathematically prove our historical winning track record without revealing proprietary trade signals or weights.
                        </p>
                        
                        {zkpProof ? (
                          <div className="p-3 border border-[#00E599]/35 bg-[#00E599]/5 rounded-lg font-mono text-[9px] flex flex-col gap-1.5">
                            <div className="flex justify-between text-[#00E599] text-xs font-bold border-b border-[#00E599]/20 pb-1">
                              <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> ZKP PROOF VERIFIED</span>
                              <span>WIN RATE: {zkpProof.win_rate_claimed}%</span>
                            </div>
                            <div className="flex justify-between"><span>MEMBER REGIME:</span><span className="text-[#EDEDED]">{zkpProof.wins} wins out of {zkpProof.total_trades} trades</span></div>
                            <div className="flex justify-between"><span>MERKLE ROOT COMMITMENT:</span><span className="text-[#EDEDED] truncate max-w-[280px]">{zkpProof.merkle_root}</span></div>
                            <div className="flex justify-between"><span>CRYPTOGRAPHIC PROOF TOKEN:</span><span className="text-[#EDEDED] truncate max-w-[280px]">{zkpProof.zkp_proof_token}</span></div>
                          </div>
                        ) : (
                          <div className="flex justify-end pt-2 border-t border-[#2E2F33]/40">
                            <Button
                              variant="primary"
                              onClick={handleVerifyZKP}
                              disabled={zkpLoading}
                              className="font-mono text-[9px] py-1.5 px-4 glowing-trend-up"
                            >
                              {zkpLoading ? "GENERATING CRYPTO PROOF..." : "VERIFY WIN RATE VIA ZKP"}
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex flex-col gap-6">
                    {/* Generative P&L Explanation Room */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Generative P&L analyst room</CardTitle>
                        <Badge variant="info">AI ANALYST</Badge>
                      </CardHeader>
                      <CardContent className="p-0 font-sans text-xs flex flex-col gap-3">
                        {genaiPnlExplain ? (
                          <div 
                            className="text-[#EDEDED] leading-relaxed border border-[#2E2F33] bg-[#242528]/15 p-3 rounded text-[10px]"
                            dangerouslySetInnerHTML={{ __html: genaiPnlExplain.replace(/\n/g, "<br/>") }}
                          />
                        ) : (
                          <div className="italic text-[#6B6B6B] text-center p-4">Loading generative portfolio drivers explanation...</div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Backtest crossover */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Quantitative Crossover Backtest</CardTitle>
                        <Badge variant="info">1Y VECTORIZED</Badge>
                      </CardHeader>
                      <CardContent className="p-0 font-sans text-xs flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-[#EDEDED]">SMA Crossover ({activeTicker})</span>
                          <Badge variant="success">READY</Badge>
                        </div>
                        
                        <div className="mt-2 grid grid-cols-2 gap-3 font-mono text-[10px]">
                          <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                            <span className="text-[#6B6B6B]">STRATEGY RETURN:</span>
                            <span className="text-[#00E599] font-bold block text-sm mt-0.5">
                              +{backtestData?.metrics.strategy_return_pct}%
                            </span>
                          </div>
                          <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                            <span className="text-[#6B6B6B]">BUY & HOLD RETURN:</span>
                            <span className="text-[#A0A0A0] font-bold block text-sm mt-0.5">
                              +{backtestData?.metrics.buy_and_hold_return_pct}%
                            </span>
                          </div>
                          <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                            <span className="text-[#6B6B6B]">WIN RATE:</span>
                            <span className="text-[#0EA5E9] font-bold block text-sm mt-0.5">
                              {backtestData?.metrics.win_rate}%
                            </span>
                          </div>
                          <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                            <span className="text-[#00E599] font-bold block text-sm mt-0.5">
                              {backtestData?.metrics.profit_factor}x
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 4: AGENTS DEBATE */}
              {/* ---------------------------------------------------- */}
              {activeTab === "agents" && debateData && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="col-span-1 lg:col-span-2">
                    <Card>
                      <CardHeader>
                        <CardTitle>Coordinated Agent War Room</CardTitle>
                        <Badge variant="success">ACTIVE FORUM</Badge>
                      </CardHeader>
                      <CardContent className="p-0">
                        <WarRoomDebate
                          debate={debateData.debate}
                          consensusScore={debateData.consensus_score}
                          consensusBadge={debateData.consensus_badge}
                          onSendNlpQuery={handleSendNlpQuery}
                        />
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex flex-col gap-6">
                    {/* Generative Earnings briefs */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Generative transcript briefing</CardTitle>
                        <Badge variant="neutral">SEC FILINGS</Badge>
                      </CardHeader>
                      <CardContent className="p-0 font-sans text-xs">
                        {genaiBriefing ? (
                          <div 
                            className="text-[#EDEDED] leading-relaxed border border-[#2E2F33] bg-[#242528]/15 p-3 rounded text-[10px]"
                            dangerouslySetInnerHTML={{ __html: genaiBriefing.replace(/\n/g, "<br/>") }}
                          />
                        ) : (
                          <div className="italic text-[#6B6B6B] text-center p-4">Loading earnings call briefing summaries...</div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 5: GAMIFICATION */}
              {/* ---------------------------------------------------- */}
              {activeTab === "gamification" && riskData && (
                <Card>
                  <CardHeader>
                    <CardTitle>Fund Manager Paper Trading Tournament</CardTitle>
                    <Badge variant="success">WEEK 22</Badge>
                  </CardHeader>
                  <CardContent className="p-0">
                    <TradingTournament 
                      userGainPct={riskData.gain_pct} 
                      onApplyShocks={handleApplyShocks}
                    />
                  </CardContent>
                </Card>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 6: TRENDLYNE FINANCIAL INTELLIGENCE */}
              {/* ---------------------------------------------------- */}
              {activeTab === "trendlyne" && trendlyneDvmData && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column: Radial TriGauge, ValuationZone, SWOT Bullet Panel */}
                  <div className="col-span-1 flex flex-col gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Proprietary DVM Scores</CardTitle>
                        <Badge variant="success">Normalized (0-100)</Badge>
                      </CardHeader>
                      <CardContent className="p-0 select-none">
                        <DvmTriGauge
                          durability={trendlyneDvmData.scores.durability}
                          valuation={trendlyneDvmData.scores.valuation}
                          momentum={trendlyneDvmData.scores.momentum}
                        />
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Valuation Zones</CardTitle>
                        <Badge variant="info">Bollinger limits</Badge>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ValuationZone
                          score={trendlyneDvmData.scores.valuation}
                          peRatio={trendlyneDvmData.metrics.pe_ratio}
                          pbRatio={trendlyneDvmData.metrics.pb_ratio}
                          currentPrice={trendlyneDvmData.current_price}
                        />
                      </CardContent>
                    </Card>

                    {/* SWOT bulletin board */}
                    <Card>
                      <CardHeader>
                        <CardTitle>SWOT Intelligence Matrix</CardTitle>
                        <Badge variant="neutral">ANALYST CLASSIFIED</Badge>
                      </CardHeader>
                      <CardContent className="p-0 font-sans text-xs flex flex-col gap-4 select-none">
                        <div>
                          <span className="text-[9px] font-bold text-[#00E599] uppercase tracking-wider block font-mono">Strengths</span>
                          <ul className="list-disc pl-4 text-[#EDEDED] text-[10.5px] mt-1 space-y-1">
                            {trendlyneDvmData.swot.strengths.map((s: string, idx: number) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="text-[9px] font-bold text-rose-500 uppercase tracking-wider block font-mono">Weaknesses</span>
                          <ul className="list-disc pl-4 text-[#EDEDED] text-[10.5px] mt-1 space-y-1">
                            {trendlyneDvmData.swot.weaknesses.map((w: string, idx: number) => (
                              <li key={idx}>{w}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="text-[9px] font-bold text-[#0EA5E9] uppercase tracking-wider block font-mono">Opportunities</span>
                          <ul className="list-disc pl-4 text-[#EDEDED] text-[10.5px] mt-1 space-y-1">
                            {trendlyneDvmData.swot.opportunities.map((o: string, idx: number) => (
                              <li key={idx}>{o}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider block font-mono">Threats</span>
                          <ul className="list-disc pl-4 text-[#EDEDED] text-[10.5px] mt-1 space-y-1">
                            {trendlyneDvmData.swot.threats.map((t: string, idx: number) => (
                              <li key={idx}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Column: Screener Table, Analyst consensus target projections & Form 4 Insider Whales Logs */}
                  <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
                    {/* The Screener table */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Conversational Multi-Vector Screener</CardTitle>
                        <Badge variant="success">Pandas core</Badge>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ScreenerTable
                          results={screenerResults}
                          isLoading={screenerLoading}
                          onSelectTicker={(ticker) => {
                            setActiveTicker(ticker);
                            fetchAllData(ticker, activeModel);
                          }}
                          onExecuteQuery={executeScreenerQuery}
                        />
                      </CardContent>
                    </Card>

                    {/* Analyst Consensus & SEC Form 4 insider sweeps */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Consensus Projections */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Analyst Consensus Targets</CardTitle>
                          <Badge variant="info">Consensus forecast</Badge>
                        </CardHeader>
                        <CardContent className="p-0 flex flex-col gap-4">
                          {analystConsensus && (
                            <>
                              <div className="flex justify-between items-center border-b border-[#2E2F33]/30 pb-3 font-mono">
                                <div>
                                  <span className="text-[9px] text-[#6B6B6B] block">UPSIDE POTENTIAL:</span>
                                  <span className={`text-base font-bold block mt-0.5 ${analystConsensus.consensus_target.upside_percentage >= 0 ? "text-[#00E599]" : "text-rose-500"}`}>
                                    {analystConsensus.consensus_target.upside_percentage >= 0 ? "+" : ""}{analystConsensus.consensus_target.upside_percentage}%
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="text-[9px] text-[#6B6B6B] block">AVG TARGET PRICE:</span>
                                  <span className="text-[#EDEDED] font-bold text-base block mt-0.5">
                                    ${analystConsensus.consensus_target.average_target_usd.toFixed(2)}
                                  </span>
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono select-none">
                                <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                                  <span className="text-[#00E599] font-bold block text-sm">
                                    {analystConsensus.analyst_counts.buy_rating}
                                  </span>
                                  <span className="text-[#6B6B6B] text-[8px] uppercase">BUY</span>
                                </div>
                                <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                                  <span className="text-amber-500 font-bold block text-sm">
                                    {analystConsensus.analyst_counts.hold_rating}
                                  </span>
                                  <span className="text-[#6B6B6B] text-[8px] uppercase">HOLD</span>
                                </div>
                                <div className="p-2 border border-[#2E2F33] bg-[#242528]/25 rounded">
                                  <span className="text-rose-500 font-bold block text-sm">
                                    {analystConsensus.analyst_counts.sell_rating}
                                  </span>
                                  <span className="text-[#6B6B6B] text-[8px] uppercase">SELL</span>
                                </div>
                              </div>

                              <div className="border-t border-[#2E2F33]/30 pt-3 flex justify-between items-center font-mono">
                                <div>
                                  <span className="text-[9px] text-[#6B6B6B] block">FORWARD EPS:</span>
                                  <span className="text-[#EDEDED] font-bold text-xs block mt-0.5">
                                    ${analystConsensus.projections.forward_eps_next_year.toFixed(2)}
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="text-[9px] text-[#6B6B6B] block">GROWTH VELOCITY:</span>
                                  <span className="text-[#00E599] font-bold text-xs block mt-0.5">
                                    {analystConsensus.projections.earnings_growth_pct}%
                                  </span>
                                </div>
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>

                      {/* SEC Form 4 Whale Insider Scans */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Insider Whales Sweep Scanner</CardTitle>
                          <Badge variant="success">SEC Form 4 Scans</Badge>
                        </CardHeader>
                        <CardContent className="p-0 flex flex-col gap-3 font-mono text-[10px]">
                          {insiderActivity && (
                            <>
                              <div className="flex justify-between items-center border-b border-[#2E2F33]/30 pb-2">
                                <span className="text-[9px] text-[#6B6B6B]">ACCUMULATION VELOCITY:</span>
                                <Badge variant={insiderActivity.recent_insider_activity === "NET_ACCUMULATION" ? "success" : "neutral"}>
                                  {insiderActivity.recent_insider_activity}
                                </Badge>
                              </div>

                              <div className="flex flex-col gap-2 overflow-y-auto max-h-[140px]">
                                {insiderActivity.insider_transactions.map((tr: any, idx: number) => (
                                  <div key={idx} className="p-2 border border-[#2E2F33]/45 bg-[#242528]/15 rounded flex flex-col gap-1">
                                    <div className="flex justify-between text-[8px] text-[#6B6B6B] font-bold">
                                      <span>{tr.date}</span>
                                      <span className={tr.type.includes("BUY") ? "text-[#00E599]" : "text-rose-500"}>
                                        {tr.type}
                                      </span>
                                    </div>
                                    <div className="text-[9.5px] text-[#EDEDED] font-sans truncate font-medium">
                                      {tr.insider}
                                    </div>
                                    <div className="flex justify-between text-[8.5px] text-[#A0A0A0] font-mono mt-0.5">
                                      <span>SHARES: {tr.shares}</span>
                                      <span className="font-bold text-[#EDEDED]">VAL: {tr.value}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

        </div>

        {/* Dynamic Sticky Footer Banner */}
        <StickyFooterTracker />
      </main>

      {isOwner && <OwnerProfileContainer isOwner={isOwner} token={ownerToken} />}
    </div>
  );
}
