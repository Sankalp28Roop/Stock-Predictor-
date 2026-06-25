import React, { useState, useEffect } from "react";
import { ShieldAlert, Cpu, Sparkles, X, Activity, RefreshCw } from "lucide-react";

export function ProfileGateway() {
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState("");
  const [ticker, setTicker] = useState("AAPL");
  const [investment, setInvestment] = useState(10000);
  const [entryDate, setEntryDate] = useState("2026-01-15");
  const [futureDays, setFutureDays] = useState(30);

  // Results & API states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [simData, setSimData] = useState<any>(null);

  // Load token from localStorage if present
  useEffect(() => {
    const savedToken = localStorage.getItem("owner_auth_token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSimData(null);

    // Save token for developer convenience
    localStorage.setItem("owner_auth_token", token);

    try {
      const response = await fetch("http://localhost:8000/api/admin/simulate-pnl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ticker: ticker.toUpperCase(),
          investment_amount: Number(investment),
          entry_date: entryDate,
          future_days: Number(futureDays)
        })
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error("Unauthorized Asset Simulation Access: Insufficient claims or invalid owner token.");
        }
        const errDetail = await response.json();
        throw new Error(errDetail?.detail || "Simulation calculation failed.");
      }

      const resJson = await response.json();
      setSimData(resJson.simulation);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Network connection error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button strictly pinned to bottom-right */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-12 w-12 rounded-full bg-[#1A1B1E] border border-[#2E2F33] hover:border-[#00E599] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
        title="Owner Security Gateway"
      >
        {/* Subtle blinking Neon Green status dot */}
        <span className="absolute top-0.5 right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E599] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E599]"></span>
        </span>
        <Cpu className="h-5 w-5 text-[#A0A0A0] group-hover:text-[#00E599] transition-colors duration-300" />
      </button>

      {/* Slide-out Drawer Panel overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs select-none">
          {/* Backdrop closer click */}
          <div className="flex-1" onClick={() => setIsOpen(false)} />

          {/* Core Panel Surfaces */}
          <div className="w-full max-w-md bg-[#0C0D0D] border-l border-[#2E2F33] p-6 flex flex-col h-full overflow-y-auto animate-[slide_0.25s_ease-out]">
            {/* Header section */}
            <div className="flex items-center justify-between border-b border-[#2E2F33] pb-4 mb-5">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-[#00E599] animate-pulse" />
                <div>
                  <h2 className="font-mono text-xs font-bold text-[#EDEDED] uppercase tracking-wider">
                    Owner AI Analytics Hub
                  </h2>
                  <span className="text-[8px] font-mono text-[#6B6B6B]">SECURE OPERATIONS / PORT 8000</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[#6B6B6B] hover:text-[#EDEDED] p-1 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sandbox Simulation Form */}
            <form onSubmit={handleSimulate} className="flex flex-col gap-4">
              {/* JWT Security key input */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-wider">
                  Admin Passkey Token
                </label>
                <input
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="e.g. owner-secret-telemetry-token-2026"
                  className="bg-[#1A1B1E] border border-[#2E2F33] focus:border-[#00E599] rounded px-3 py-2 text-xs font-mono text-[#EDEDED] outline-none transition-colors"
                  required
                />
                <span className="text-[7px] text-[#6B6B6B] font-mono">
                  Access requires verified signature header claims.
                </span>
              </div>

              {/* Ticker & Investment row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-wider">
                    Ticker Symbol
                  </label>
                  <input
                    type="text"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value)}
                    className="bg-[#1A1B1E] border border-[#2E2F33] focus:border-[#00E599] rounded px-3 py-2 text-xs font-mono uppercase text-[#EDEDED] outline-none"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-wider">
                    Entry Purchase Date
                  </label>
                  <input
                    type="text"
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    placeholder="YYYY-MM-DD"
                    className="bg-[#1A1B1E] border border-[#2E2F33] focus:border-[#00E599] rounded px-3 py-2 text-xs font-mono text-[#EDEDED] outline-none"
                    required
                  />
                </div>
              </div>

              {/* Capital and Future Days Slider */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-wider">
                  Capital Invested (USD)
                </label>
                <input
                  type="number"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className="bg-[#1A1B1E] border border-[#2E2F33] focus:border-[#00E599] rounded px-3 py-2 text-xs font-mono text-[#EDEDED] outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5 mt-1">
                <div className="flex items-center justify-between font-mono text-[9px] text-[#A0A0A0]">
                  <span className="uppercase tracking-wider">Forecast Horizon</span>
                  <span className="text-[#00E599] font-bold">{futureDays} Days</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="365"
                  value={futureDays}
                  onChange={(e) => setFutureDays(Number(e.target.value))}
                  className="w-full accent-[#00E599] bg-[#1A1B1E] h-1 rounded-lg cursor-pointer"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-2.5 rounded bg-[#00E599] text-[#0C0D0D] font-mono font-bold text-xs uppercase tracking-wider hover:bg-[#00E599]/90 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Activity className="h-3.5 w-3.5" />}
                Run P&L Simulation
              </button>
            </form>

            {/* Error messaging */}
            {error && (
              <div className="mt-5 p-3 rounded bg-red-500/10 border border-red-500/30 font-mono text-[10px] text-red-500 flex items-start gap-2 select-text">
                <span className="font-bold">SECURITY LOCKOUT:</span>
                <span>{error}</span>
              </div>
            )}

            {/* Outputs simulation results */}
            {simData && (
              <div className="mt-5 flex flex-col gap-4 flex-1">
                {/* Acquisition summary */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] p-3 rounded font-mono text-[9px] text-[#A0A0A0] flex flex-col gap-1 leading-normal">
                  <div className="flex justify-between border-b border-[#2E2F33]/55 pb-1">
                    <span>Acquisition Basis ({simData.ticker})</span>
                    <span className="text-[#EDEDED] font-bold">{simData.entry_date}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span>Asset Purchase Price:</span>
                    <span className="text-[#EDEDED] font-bold">${simData.purchase_price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Allocated Share Quantities:</span>
                    <span className="text-[#EDEDED] font-bold">{simData.shares_purchased.toFixed(4)} shares</span>
                  </div>
                </div>

                {/* Present Value P&L (Standard Green/Red colors) */}
                <div className="bg-[#1A1B1E] border border-[#2E2F33] p-4 rounded-lg flex flex-col gap-2 font-mono">
                  <span className="text-[8px] text-[#6B6B6B] uppercase font-bold tracking-wider">Present State Position P&L</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-[#EDEDED]">${simData.present_state.current_value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    <span className={`text-xs font-bold ${simData.present_state.pnl_usd >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                      {simData.present_state.pnl_usd >= 0 ? "+" : ""}{simData.present_state.pnl_pct.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between text-[9px] text-[#6B6B6B] border-t border-[#2E2F33] pt-1.5">
                    <span>Present Unrealized Gain:</span>
                    <span className={`font-bold ${simData.present_state.pnl_usd >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                      {simData.present_state.pnl_usd >= 0 ? "+" : ""}${simData.present_state.pnl_usd.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Future State AI P&L (Glow neon Green border effect) */}
                <div className="bg-[#1A1B1E] p-4 rounded-lg flex flex-col gap-2 font-mono relative border border-[#00E599]/40 shadow-[0_0_15px_rgba(0,229,153,0.15)] overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#00E599]/15 border-l border-b border-[#00E599]/30 px-2 py-0.5 text-[7px] text-[#00E599] font-bold uppercase tracking-wider flex items-center gap-0.5">
                    <Sparkles className="h-2 w-2 animate-pulse" />
                    AI Predictive Path
                  </div>
                  
                  <span className="text-[8px] text-[#A0A0A0] uppercase font-bold tracking-wider">
                    Projected Return ({simData.future_ai_state.forecast_days} Days)
                  </span>
                  
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-bold text-[#EDEDED] font-variant-numeric-tabular-nums">
                      ${simData.future_ai_state.projected_value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                    <span className="text-xs font-bold text-[#00E599] font-variant-numeric-tabular-nums animate-pulse">
                      {simData.future_ai_state.projected_pnl_usd >= 0 ? "+" : ""}{simData.future_ai_state.projected_pnl_pct.toFixed(2)}%
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-[9px] text-[#A0A0A0] border-t border-[#2E2F33] pt-1.5">
                    <span>Projected Target P&L:</span>
                    <span className="font-bold text-[#00E599] font-variant-numeric-tabular-nums">
                      {simData.future_ai_state.projected_pnl_usd >= 0 ? "+" : ""}${simData.future_ai_state.projected_pnl_usd.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sliding Animation Styling */}
      <style jsx global>{`
        @keyframes slide {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0%);
          }
        }
      `}</style>
    </>
  );
}
