import React, { useState } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface DebateTurn {
  agent: string;
  avatar: string;
  argument: string;
}

interface WarRoomDebateProps {
  debate: DebateTurn[];
  consensusScore: number;
  consensusBadge: string;
  onSendNlpQuery: (msg: string) => Promise<string>;
}

export function WarRoomDebate({
  debate,
  consensusScore,
  consensusBadge,
  onSendNlpQuery
}: WarRoomDebateProps) {
  const [nlpInput, setNlpInput] = useState("");
  const [chatResponse, setChatResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlpInput.trim() || loading) return;
    
    setLoading(true);
    setChatResponse(null);
    try {
      const resp = await onSendNlpQuery(nlpInput);
      setChatResponse(resp);
    } catch (err) {
      setChatResponse("COMMUNICATION ERROR: Unable to parse query with coordination agent.");
    } finally {
      setLoading(false);
      setNlpInput("");
    }
  };

  // Map consensusScore (-10 to +10) to progress percentage
  // -10 => 0%, 0 => 50%, +10 => 100%
  const percentage = ((consensusScore + 10) / 20) * 100;

  return (
    <div className="font-sans text-xs flex flex-col gap-4">
      {/* Consensus Telemetry Dial */}
      <div className="rounded border border-[#2E2F33] bg-[#242528]/25 p-4 flex items-center justify-between">
        <div>
          <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">Multi-Agent Consensus Index</span>
          <div className="mt-1 flex items-baseline gap-2 font-mono">
            <span className="text-xl font-bold text-[#EDEDED]">{consensusScore > 0 ? "+" : ""}{consensusScore.toFixed(1)}</span>
            <span className="text-[10px] text-[#6B6B6B]">Scale [-10 to +10]</span>
          </div>
          <p className="text-[10px] text-[#A0A0A0] mt-1">Weighted debate score representing asset conviction.</p>
        </div>
        <div className="text-right">
          <span className="text-[#A0A0A0] uppercase tracking-wider text-[10px]">RECOMMENDATION STATUS</span>
          <div className="mt-1">
            <Badge 
              variant={
                consensusBadge.includes("STRONG BUY") ? "success" :
                consensusBadge.includes("BUY") ? "success" :
                consensusBadge.includes("HOLD") ? "info" : "danger"
              }
              className="text-xs px-2 py-1"
            >
              {consensusBadge}
            </Badge>
          </div>
          {/* Progress bar mapping */}
          <div className="mt-2.5 h-1.5 w-32 bg-[#1A1B1E] rounded-full overflow-hidden border border-[#2E2F33]">
            <div 
              className={`h-full ${
                consensusScore > 3 ? "bg-[#00E599]" : consensusScore < -3 ? "bg-[#FF4444]" : "bg-[#0EA5E9]"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Multi-Agent Dialogue Transcripts */}
      <div className="flex flex-col gap-3">
        <p className="text-[#A0A0A0] uppercase tracking-wider text-[10px] font-semibold">Active Agent War Room Debate</p>
        
        <div className="flex flex-col gap-3 border border-[#2E2F33] bg-[#111213]/40 p-4 rounded-lg">
          {debate.map((turn, idx) => {
            let borderStyle = "border-[#2E2F33]/40";
            let agentColor = "text-[#EDEDED]";
            
            if (turn.agent.includes("Bull")) {
              borderStyle = "border-[#00E599]/20 bg-[#00E599]/2";
              agentColor = "text-[#00E599]";
            } else if (turn.agent.includes("Bear")) {
              borderStyle = "border-[#FF4444]/20 bg-[#FF4444]/2";
              agentColor = "text-[#FF4444]";
            } else if (turn.agent.includes("Risk")) {
              borderStyle = "border-[#0EA5E9]/20 bg-[#0EA5E9]/2";
              agentColor = "text-[#0EA5E9]";
            }

            return (
              <div key={idx} className={`p-3 rounded border ${borderStyle} flex gap-3`}>
                <span className="text-lg select-none leading-none">{turn.avatar}</span>
                <div className="flex flex-col gap-1">
                  <span className={`font-bold font-mono text-[10px] uppercase tracking-wider ${agentColor}`}>
                    {turn.agent}
                  </span>
                  <p className="text-xs text-[#EDEDED] leading-relaxed font-sans">{turn.argument}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NLP Command bar */}
      <div className="border border-[#2E2F33] bg-[#1A1B1E] p-4 rounded-lg">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={nlpInput}
            onChange={(e) => setNlpInput(e.target.value)}
            disabled={loading}
            placeholder="Type query to coordinating agent (e.g. 'Is MSFT cloud solid?' or 'Stress AAPL margin')..."
            className="flex-1 rounded border border-[#2E2F33] bg-[#242528] px-3 py-2 text-xs text-[#EDEDED] font-mono placeholder-[#6B6B6B] focus:border-[#00E599] focus:outline-none transition"
          />
          <Button variant="primary" type="submit" disabled={loading} className="py-2 px-4 font-mono text-[10px]">
            {loading ? "PARSING..." : "SUBMIT QUERY"}
          </Button>
        </form>

        {chatResponse && (
          <div className="mt-3 p-3 bg-[#242528] border border-[#2E2F33] rounded font-mono text-[10px] text-[#00E599] border-l-2 border-l-[#00E599] animate-pulse">
            <span className="font-bold text-[#A0A0A0] uppercase block mb-1">COORDINATING AGENT RESPONSE:</span>
            {chatResponse}
          </div>
        )}
      </div>
    </div>
  );
}
