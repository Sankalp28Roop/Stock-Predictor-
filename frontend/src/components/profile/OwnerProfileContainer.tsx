import React, { useState, useEffect, useRef } from "react";
import { ShieldCheck, Cpu, Sparkles, X, Activity, RefreshCw } from "lucide-react";

interface OwnerProfileContainerProps {
  isOwner: boolean;
  token: string;
}

export function OwnerProfileContainer({ isOwner, token }: OwnerProfileContainerProps) {
  // If not owner, completely strip the component from the virtual DOM
  if (!isOwner) return null;

  const [isOpen, setIsOpen] = useState(false);
  const [ticker, setTicker] = useState("AAPL");
  const [investment, setInvestment] = useState(10000);
  
  // Simulation results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [simData, setSimData] = useState<any>(null);

  // Live WebSocket state specifically for Present P&L flash-updates
  const [wsPrice, setWsPrice] = useState<number | null>(null);
  const [wsPrevPrice, setWsPrevPrice] = useState<number | null>(null);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  // Sync WebSocket connection when ticker or isOpen shifts
  useEffect(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    if (!isOpen || !ticker) return;

    const connect = () => {
      const url = `ws://localhost:8000/api/ws/live/${ticker.toLowerCase()}`;
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          const price = Number(payload.price);
          setWsPrice(prev => {
            if (prev !== null && price !== prev) {
              setWsPrevPrice(prev);
              setFlash(price > prev ? "up" : "down");
              const timer = setTimeout(() => setFlash(null), 300);
              return price;
            }
            return price;
          });
        } catch (e) {
          console.error("Owner websocket error:", e);
        }
      };

      ws.onclose = () => {
        wsRef.current = null;
      };
    };

    connect();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [isOpen, ticker]);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSimData(null);

    try {
      const response = await fetch("http://localhost:8000/api/admin/advanced-simulation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ticker: ticker.toUpperCase(),
          investment_amount: Number(investment)
        })
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error("Unauthorized Asset Simulation Access: Token invalid or lacks owner credentials.");
        }
        const errJson = await response.json();
        throw new Error(errJson?.detail || "Advanced P&L calculation crashed.");
      }

      const resJson = await response.json();
      setSimData(resJson);
      
      // Seed initial websocket comparison price
      setWsPrice(resJson.current_price);
      setWsPrevPrice(resJson.current_price);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load simulation.");
    } finally {
      setLoading(false);
    }
  };

  // Dynamically calculate Present P&L based on active WebSocket ticks
  const purchasePrice = simData?.current_price || 150.0;
  const currentWSPrice = wsPrice || purchasePrice;
  const sharesOwned = simData?.shares_owned || (investment / purchasePrice);
  
  const currentLiveValue = sharesOwned * currentWSPrice;
  const livePnLUsd = currentLiveValue - investment;
  const livePnLPct = (livePnLUsd / investment) * 100;

  return (
    <>
      {/* Floating Action Control strictly pinned bottom-right */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 h-12 w-12 rounded-full bg-[#1A1B1E] border border-[#2E2F33] hover:border-[#00E599] hover:shadow-[0_0_15px_rgba(0,229,153,0.3)] transition-all duration-300 z-[1000] flex items-center justify-center group shadow-[0_4px_25px_rgba(0,0,0,0.55)]"
      >
        <span className="absolute top-0.5 right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E599] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E599]"></span>
        </span>
        <ShieldCheck className="h-5 w-5 text-[#A0A0A0] group-hover:text-[#00E599] transition-colors" />
      </button>

      {/* Admin Advanced Drawer overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[1010] flex flex-col justify-end md:flex-row md:justify-end bg-black/60 backdrop-blur-xs select-none">
          <div className="absolute inset-0 z-0" onClick={() => setIsOpen(false)} />

          {/* Drawer surfaces panel */}
          <div className="relative z-10 w-full md:max-w-md bg-[#0C0D0D] border-t border-x border-[#2E2F33] rounded-t-2xl md:rounded-none md:border-l md:border-t-0 md:border-r-0 md:border-x-0 p-6 flex flex-col h-[85vh] md:h-full overflow-y-auto animate-[drawerMobile_0.25s_ease-out] md:animate-[drawer_0.25s_ease-out]">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#2E2F33] pb-4 mb-5">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#00E599] animate-pulse" />
                <div>
                  <h2 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider">
                    Owner Advanced AI Sandbox
                  </h2>
                  <span className="text-[8px] font-mono text-[#6B6B6B]">MULT-HORIZON P&L FORECASTER</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[#6B6B6B] hover:text-[#EDEDED] p-1 transition-colors min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulation Parameter Inputs */}
            <form onSubmit={handleSimulate} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-wider">
                  Target Stock Ticker
                </label>
                <input
                  type="text"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                  className="bg-[#1A1B1E] border border-[#2E2F33] focus:border-[#00E599] rounded px-3 py-2 text-xs font-mono uppercase text-[#EDEDED] outline-none transition-colors min-h-[44px] md:min-h-0 flex items-center"
                  required
                />
              </div>

              {/* Capital Investment Brackets Slider */}
              <div className="flex flex-col gap-2 mt-1">
                <div className="flex justify-between font-mono text-[9px] text-[#A0A0A0]">
                  <span className="uppercase tracking-wider">Investment size</span>
                  <span className="text-[#00E599] font-bold">${investment.toLocaleString()}</span>
                </div>
                
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className="w-full accent-[#00E599] bg-[#1A1B1E] h-2 md:h-1 rounded cursor-pointer min-h-[30px] md:min-h-0 flex items-center"
                />
                
                <div className="flex justify-between font-mono text-[7px] text-[#6B6B6B]">
                  <span>$1,000 (Min)</span>
                  <span>$100,000 (Max)</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-2.5 min-h-[44px] md:min-h-0 rounded bg-[#00E599] text-[#0C0D0D] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00E599]/90 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {loading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Activity className="h-3.5 w-3.5" />}
                Execute Advanced Projections
              </button>
            </form>

            {/* Error alerts */}
            {error && (
              <div className="mt-5 p-3 rounded bg-red-500/10 border border-red-500/30 font-mono text-[10px] text-red-500 leading-normal select-text">
                <span className="font-bold">SIMULATION EXCEPTION:</span> {error}
              </div>
            )}

            {/* Live Outputs Block */}
            {simData && (
              <div className="mt-5 flex flex-col gap-4 flex-1">
                
                {/* WebSocket synchronized live present state card */}
                <div 
                  className={`bg-[#1A1B1E] border border-[#2E2F33] p-4 rounded-lg flex flex-col gap-2 font-mono transition-all duration-300 relative ${
                    flash === "up" ? "bg-[#00E599]/10 border-[#00E599]/40" :
                    flash === "down" ? "bg-[#FF4444]/10 border-[#FF4444]/40" :
                    ""
                  }`}
                >
                  <div className="absolute top-2 right-3 flex items-center gap-1 bg-[#0C0D0D] px-1.5 py-0.5 border border-[#2E2F33] rounded font-mono text-[7px] text-[#6B6B6B]">
                    <span className="h-1 w-1 rounded-full bg-[#00E599] animate-pulse" />
                    WS LIVE FEED
                  </div>
                  
                  <span className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">
                    Present Position P&L ({simData.ticker})
                  </span>
                  
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-bold text-[#EDEDED] font-variant-numeric-tabular-nums">
                      ${currentLiveValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                    <span className={`text-xs font-bold font-variant-numeric-tabular-nums ${livePnLUsd >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                      {livePnLUsd >= 0 ? "+" : ""}{livePnLPct.toFixed(2)}%
                    </span>
                  </div>

                  <div className="flex justify-between text-[9px] text-[#6B6B6B] border-t border-[#2E2F33]/80 pt-1.5 mt-0.5">
                    <span>Spot Cost Basis:</span>
                    <span className="font-bold text-[#EDEDED]">${simData.current_price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[9px] text-[#6B6B6B]">
                    <span>Current WS Spot:</span>
                    <span className="font-bold text-[#EDEDED] font-variant-numeric-tabular-nums">${currentWSPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[9px] text-[#6B6B6B]">
                    <span>Dynamic Present P&L:</span>
                    <span className={`font-bold font-variant-numeric-tabular-nums ${livePnLUsd >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                      {livePnLUsd >= 0 ? "+" : ""}${livePnLUsd.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* AI Horizon Projections displaying in Neon Glowing Typography */}
                <div className="flex flex-col gap-3">
                  
                  {/* +1 Month Forecast Card */}
                  <div className="bg-[#1A1B1E] border border-[#00E599]/30 p-4 rounded-lg flex flex-col gap-2 font-mono relative shadow-[0_0_15px_rgba(0,229,153,0.1)]">
                    <div className="absolute top-2 right-3 bg-[#00E599]/10 border border-[#00E599]/25 px-1.5 py-0.5 rounded text-[7px] text-[#00E599] font-bold uppercase tracking-wider flex items-center gap-0.5">
                      <Sparkles className="h-2 w-2" />
                      +1 Month AI forecast
                    </div>
                    
                    <span className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">
                      Simulated Short Term yield
                    </span>
                    
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-bold text-[#EDEDED] font-variant-numeric-tabular-nums">
                        ${simData.projections.short_term_30d.total_value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                      </span>
                      <span className="text-xs font-bold text-[#00E599] font-variant-numeric-tabular-nums animate-pulse">
                        +{simData.projections.short_term_30d.pnl_pct.toFixed(2)}%
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-[9px] text-[#A0A0A0] border-t border-[#2E2F33]/85 pt-1.5 mt-0.5">
                      <span>Projected Target Value:</span>
                      <span className="font-bold text-[#00E599] font-variant-numeric-tabular-nums">${simData.projections.short_term_30d.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[9px] text-[#A0A0A0]">
                      <span>Projected Capital Gains:</span>
                      <span className="font-bold text-[#00E599] font-variant-numeric-tabular-nums">+${simData.projections.short_term_30d.pnl_usd.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* +1 Year Forecast Card (Double glowing effect) */}
                  <div className="bg-[#1A1B1E] border border-[#00E599]/50 p-4 rounded-lg flex flex-col gap-2 font-mono relative shadow-[0_0_20px_rgba(0,229,153,0.2)]">
                    <div className="absolute top-2 right-3 bg-[#00E599]/15 border border-[#00E599]/35 px-1.5 py-0.5 rounded text-[7px] text-[#00E599] font-bold uppercase tracking-wider flex items-center gap-0.5">
                      <Sparkles className="h-2 w-2 animate-bounce" />
                      +1 Year AI forecast
                    </div>
                    
                    <span className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">
                      Simulated Long Term yield
                    </span>
                    
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-xl font-bold text-[#EDEDED] font-variant-numeric-tabular-nums">
                        ${simData.projections.long_term_365d.total_value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                      </span>
                      <span className="text-xs font-bold text-[#00E599] font-variant-numeric-tabular-nums animate-pulse">
                        +{simData.projections.long_term_365d.pnl_pct.toFixed(2)}%
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-[9px] text-[#A0A0A0] border-t border-[#2E2F33]/85 pt-1.5 mt-0.5">
                      <span>Projected Target Value:</span>
                      <span className="font-bold text-[#00E599] font-variant-numeric-tabular-nums">${simData.projections.long_term_365d.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[9px] text-[#A0A0A0]">
                      <span>Projected Capital Gains:</span>
                      <span className="font-bold text-[#00E599] font-variant-numeric-tabular-nums">+${simData.projections.long_term_365d.pnl_usd.toFixed(2)}</span>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Slide transitions global animations */}
      <style jsx global>{`
        @keyframes drawer {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0%);
          }
        }
        @keyframes drawerMobile {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0%);
          }
        }
      `}</style>
    </>
  );
}
