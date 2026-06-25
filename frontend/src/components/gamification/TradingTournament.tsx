import React, { useState } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface TradingTournamentProps {
  userGainPct: number;
  onApplyShocks: (shocks: { inflation: number; fedRate: number; gdp: number }) => Promise<void>;
}

export function TradingTournament({ userGainPct, onApplyShocks }: TradingTournamentProps) {
  // Slider states
  const [inflation, setInflation] = useState(0.0);
  const [fedRate, setFedRate] = useState(0.0);
  const [gdp, setGdp] = useState(0.0);
  const [testing, setTesting] = useState(false);

  const handleStressTest = async () => {
    setTesting(true);
    try {
      await onApplyShocks({
        inflation,
        fedRate,
        gdp
      });
    } catch (e) {
      console.error(e);
    } finally {
      setTesting(false);
    }
  };

  const handleResetShocks = async () => {
    setInflation(0.0);
    setFedRate(0.0);
    setGdp(0.0);
    setTesting(true);
    try {
      await onApplyShocks({ inflation: 0.0, fedRate: 0.0, gdp: 0.0 });
    } catch (e) {
      console.error(e);
    } finally {
      setTesting(false);
    }
  };

  // Mock leaderboard
  const leaderBoard = [
    { rank: 1, name: "WhaleQuant // AlphaFund", returnPct: 45.20, active: false },
    { rank: 2, name: "NeonTech // HFT", returnPct: 32.15, active: false },
    { rank: 3, name: "ArbitrageApex", returnPct: 18.90, active: false },
    { rank: 4, name: "You // Neon Terminal", returnPct: userGainPct, active: true },
    { rank: 5, name: "DeltaHedgeBot", returnPct: 8.45, active: false }
  ];

  const sortedLeaderboard = [...leaderBoard].sort((a, b) => b.returnPct - a.returnPct);
  const userRank = sortedLeaderboard.findIndex(l => l.active) + 1;

  const achievements = [
    {
      title: "SHARPE SHOOTER",
      desc: "Register a portfolio Sharpe Ratio exceeding 2.0.",
      completed: true,
      reward: "Gold Ribbon Badge"
    },
    {
      title: "DRIFT GUARDIAN",
      desc: "Examine model prediction telemetry and trigger manual ML retraining.",
      completed: false,
      reward: "Governance Shield"
    },
    {
      title: "DARK POOL DIVER",
      desc: "Discover whale dark-pool block sweep exceeding $10,000,000.",
      completed: true,
      reward: "Dark Pool Badge"
    }
  ];

  return (
    <div className="font-sans text-xs flex flex-col gap-6">
      
      {/* Interactive What-if Macro Sliders */}
      <div className="rounded border border-[#2E2F33] bg-[#1A1B1E] p-4">
        <div className="flex items-center justify-between border-b border-[#2E2F33]/50 pb-2.5 mb-4">
          <span className="font-bold text-[#EDEDED] uppercase tracking-wide text-[10px]">
            ⚡ &quot;What-If&quot; Global Macro Stress Testing Cockpit
          </span>
          <Badge variant="warning">SHOCK REGULATORS</Badge>
        </div>

        <div className="grid grid-cols-3 gap-6 font-mono text-[10px]">
          {/* Inflation Slider */}
          <div className="flex flex-col gap-2 p-3 border border-[#2E2F33]/40 bg-[#242528]/15 rounded">
            <div className="flex justify-between font-bold">
              <span className="text-[#6B6B6B]">INFLATION SHOCK</span>
              <span className={inflation > 0 ? "text-[#FF4444]" : (inflation < 0 ? "text-[#00E599]" : "text-[#A0A0A0]")}>
                {inflation > 0 ? "+" : ""}{(inflation * 100).toFixed(1)}%
              </span>
            </div>
            <input 
              type="range"
              min="-0.05"
              max="0.05"
              step="0.005"
              value={inflation}
              onChange={(e) => setInflation(parseFloat(e.target.value))}
              className="w-full accent-[#00E599] h-1 bg-[#111213] rounded-lg cursor-pointer"
            />
            <span className="text-[8px] text-[#6B6B6B]">Compound effect: High rates compress target valuations.</span>
          </div>

          {/* Fed Rate Slider */}
          <div className="flex flex-col gap-2 p-3 border border-[#2E2F33]/40 bg-[#242528]/15 rounded">
            <div className="flex justify-between font-bold">
              <span className="text-[#6B6B6B]">FED INTEREST RATE</span>
              <span className={fedRate > 0 ? "text-[#FF4444]" : (fedRate < 0 ? "text-[#00E599]" : "text-[#A0A0A0]")}>
                {fedRate > 0 ? "+" : ""}{(fedRate * 100).toFixed(1)}%
              </span>
            </div>
            <input 
              type="range"
              min="-0.05"
              max="0.05"
              step="0.005"
              value={fedRate}
              onChange={(e) => setFedRate(parseFloat(e.target.value))}
              className="w-full accent-[#00E599] h-1 bg-[#111213] rounded-lg cursor-pointer"
            />
            <span className="text-[8px] text-[#6B6B6B]">Compound effect: Tightens cost of capital on predictions.</span>
          </div>

          {/* GDP Growth Slider */}
          <div className="flex flex-col gap-2 p-3 border border-[#2E2F33]/40 bg-[#242528]/15 rounded">
            <div className="flex justify-between font-bold">
              <span className="text-[#6B6B6B]">GDP GROWTH BIAS</span>
              <span className={gdp > 0 ? "text-[#00E599]" : (gdp < 0 ? "text-[#FF4444]" : "text-[#A0A0A0]")}>
                {gdp > 0 ? "+" : ""}{(gdp * 100).toFixed(1)}%
              </span>
            </div>
            <input 
              type="range"
              min="-0.05"
              max="0.05"
              step="0.005"
              value={gdp}
              onChange={(e) => setGdp(parseFloat(e.target.value))}
              className="w-full accent-[#00E599] h-1 bg-[#111213] rounded-lg cursor-pointer"
            />
            <span className="text-[8px] text-[#6B6B6B]">Compound effect: Expands revenue and earnings margins.</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#2E2F33]/30 pt-3">
          <Button
            variant="secondary"
            onClick={handleResetShocks}
            disabled={testing}
            className="font-mono text-[9px] py-1 border-[#2E2F33]/60 hover:bg-[#242528]"
          >
            RESET TELEMETRY
          </Button>
          <Button
            variant="primary"
            onClick={handleStressTest}
            disabled={testing}
            className="font-mono text-[9px] py-1.5 px-4 glowing-trend-up"
          >
            {testing ? "STRESS TESTING..." : "RUN SYSTEM SHOCK TEST"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Leaderboard */}
        <div className="rounded border border-[#2E2F33] bg-[#111213]/40 p-4">
          <p className="text-[#A0A0A0] uppercase tracking-wider text-[10px] mb-3 font-semibold">
            🏆 Global Paper Trading Leaderboard (Weekly)
          </p>

          <div className="flex flex-col gap-2">
            {sortedLeaderboard.map((player, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between p-2 rounded border transition ${
                  player.active 
                    ? "border-[#00E599]/35 bg-[#00E599]/5 font-bold" 
                    : "border-[#2E2F33]/20 bg-[#242528]/15"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#6B6B6B]">#{idx + 1}</span>
                  <span className={player.active ? "text-[#00E599]" : "text-[#EDEDED]"}>
                    {player.name}
                  </span>
                </div>
                <span className={`font-mono ${player.returnPct >= 0 ? "text-[#00E599]" : "text-[#FF4444]"}`}>
                  {player.returnPct >= 0 ? "+" : ""}{player.returnPct.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 text-[10px] text-[#A0A0A0] leading-relaxed border-t border-[#2E2F33]/30 pt-2 text-center">
            Active Standing: You rank <strong className="text-[#00E599] font-mono">#{userRank}</strong> out of <strong className="text-[#EDEDED]">128</strong> fund managers.
          </div>
        </div>

        {/* Achievements */}
        <div className="rounded border border-[#2E2F33] bg-[#111213]/40 p-4 flex flex-col gap-3">
          <p className="text-[#A0A0A0] uppercase tracking-wider text-[10px] font-semibold">
            🎖️ Quantitative Milestones & Rewards
          </p>

          <div className="flex flex-col gap-3">
            {achievements.map((ach, idx) => (
              <div 
                key={idx} 
                className={`p-3 rounded border flex flex-col gap-1 transition ${
                  ach.completed 
                    ? "border-[#00E599]/20 bg-[#00E599]/2" 
                    : "border-[#2E2F33]/40 bg-[#242528]/15 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-bold font-mono text-[10px] tracking-wider ${ach.completed ? "text-[#00E599]" : "text-[#EDEDED]"}`}>
                    {ach.title}
                  </span>
                  <Badge variant={ach.completed ? "success" : "neutral"}>
                    {ach.completed ? "COMPLETED" : "LOCKED"}
                  </Badge>
                </div>
                
                <p className="text-[10px] text-[#A0A0A0]">{ach.desc}</p>
                
                <div className="mt-1 flex items-center justify-between text-[9px] text-[#6B6B6B] border-t border-[#2E2F33]/10 pt-1">
                  <span>Unlock Item: <strong className="text-[#EDEDED] font-mono">{ach.reward}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
