import React, { useState } from "react";
import { Search, ChevronLeft, ChevronRight, Activity } from "lucide-react";

interface ScreenerRecord {
  ticker: string;
  name: string;
  price: number;
  durability_score: number;
  valuation_score: number;
  momentum_score: number;
  pe_ratio: number;
  div_yield_pct: number;
}

interface ScreenerTableProps {
  results: ScreenerRecord[];
  onSelectTicker: (ticker: string) => void;
  onExecuteQuery: (query: string) => void;
  isLoading: boolean;
}

export function ScreenerTable({ results, onSelectTicker, onExecuteQuery, isLoading }: ScreenerTableProps) {
  const [promptInput, setPromptInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (promptInput.trim()) {
      onExecuteQuery(promptInput.trim());
      setCurrentPage(1);
    }
  };

  // Pagination calculations
  const totalItems = results.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = results.slice(startIndex, startIndex + itemsPerPage);

  const getDvmBadgeColor = (score: number) => {
    if (score >= 70) return "bg-[#00E599]/15 text-[#00E599] border-[#00E599]/35";
    if (score < 40) return "bg-rose-500/15 text-rose-500 border-rose-500/35";
    return "bg-amber-500/15 text-amber-500 border-amber-500/35";
  };

  // Suggestions for user query searches
  const suggestions = [
    "High Durability & Low PE",
    "Undervalued Dividend paying stocks",
    "Durable & high momentum",
    "Stable fair value",
  ];

  return (
    <div className="border border-[#2E2F33]/45 bg-[#242528]/15 rounded-lg p-5 flex flex-col gap-4 w-full">
      {/* Title */}
      <div>
        <span className="text-[10px] font-bold text-[#A0A0A0] uppercase tracking-wider block font-sans">
          Conversational Quantitative Screener
        </span>
        <span className="text-xs text-[#6B6B6B] block mt-0.5 font-sans">
          Query standard asset vectors using native conversational English commands
        </span>
      </div>

      {/* Query Bar */}
      <form onSubmit={handleSubmit} className="flex gap-2 w-full">
        <div className="relative flex-1">
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="Type search command (e.g. 'high durability undervalued value stocks')..."
            className="w-full pl-9 pr-3 py-2 rounded border border-[#2E2F33] bg-[#242528]/45 font-mono text-[11px] text-[#EDEDED] placeholder-[#6B6B6B] focus:border-[#00E599] focus:outline-none transition"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#6B6B6B]" />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#00E599] hover:bg-[#00B87A] text-[#0C0D0D] font-mono text-[10px] font-bold px-4 py-2 rounded transition active:scale-[0.98] select-none disabled:opacity-50"
        >
          {isLoading ? "FILTERING..." : "SCREEN"}
        </button>
      </form>

      {/* Query Suggestions */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-[9px] text-[#6B6B6B] uppercase font-bold tracking-wider">Try:</span>
        {suggestions.map((sug, i) => (
          <button
            key={i}
            onClick={() => {
              setPromptInput(sug);
              onExecuteQuery(sug);
              setCurrentPage(1);
            }}
            className="px-2 py-1 rounded bg-[#242528]/35 border border-[#2E2F33]/60 text-[9px] font-mono text-[#A0A0A0] hover:text-[#00E599] hover:border-[#00E599]/35 transition"
          >
            {sug}
          </button>
        ))}
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto w-full border border-[#2E2F33]/45 rounded bg-[#1A1B1E]/30 mt-1">
        <table className="min-w-full text-left font-mono text-[10px]">
          <thead className="bg-[#242528]/45 border-b border-[#2E2F33] text-[#A0A0A0] uppercase tracking-wider text-[9px]">
            <tr>
              <th className="px-4 py-2.5">Ticker</th>
              <th className="px-4 py-2.5">Company Name</th>
              <th className="px-4 py-2.5 text-center">Durability</th>
              <th className="px-4 py-2.5 text-center">Valuation</th>
              <th className="px-4 py-2.5 text-center">Momentum</th>
              <th className="px-4 py-2.5 text-right">Price</th>
              <th className="px-4 py-2.5 text-right">P/E</th>
              <th className="px-4 py-2.5 text-right">Div Yield</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2E2F33]/30">
            {isLoading ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-[#6B6B6B] italic font-sans">
                  <Activity className="h-4 w-4 animate-spin inline mr-2 text-[#00E599]" />
                  Querying vector database...
                </td>
              </tr>
            ) : paginatedItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-8 text-[#6B6B6B] italic font-sans">
                  No assets matched the provided screening criteria. Try adjusting filters.
                </td>
              </tr>
            ) : (
              paginatedItems.map((rec) => (
                <tr
                  key={rec.ticker}
                  onClick={() => onSelectTicker(rec.ticker)}
                  className="hover:bg-[#242528]/40 cursor-pointer transition select-none group"
                >
                  <td className="px-4 py-2.5 font-bold text-[#00E599] group-hover:text-white transition">
                    {rec.ticker}
                  </td>
                  <td className="px-4 py-2.5 text-[#EDEDED] font-sans truncate max-w-[150px]">
                    {rec.name}
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${getDvmBadgeColor(rec.durability_score)}`}>
                      {rec.durability_score}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${getDvmBadgeColor(rec.valuation_score)}`}>
                      {rec.valuation_score}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold ${getDvmBadgeColor(rec.momentum_score)}`}>
                      {rec.momentum_score}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right font-bold text-[#EDEDED]">
                    ${rec.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5 text-right text-[#EDEDED]">
                    {rec.pe_ratio.toFixed(1)}x
                  </td>
                  <td className="px-4 py-2.5 text-right text-[#6B6B6B]">
                    {rec.div_yield_pct > 0 ? `${rec.div_yield_pct.toFixed(2)}%` : "0.00%"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center text-[9px] text-[#6B6B6B] select-none border-t border-[#2E2F33]/25 pt-3">
          <span>
            Showing <strong className="text-[#EDEDED]">{startIndex + 1}</strong> to{" "}
            <strong className="text-[#EDEDED]">
              {Math.min(startIndex + itemsPerPage, totalItems)}
            </strong>{" "}
            of <strong className="text-[#EDEDED]">{totalItems}</strong> tickers
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded bg-[#242528]/25 border border-[#2E2F33]/50 text-[#A0A0A0] hover:text-[#EDEDED] disabled:opacity-30 disabled:hover:text-[#A0A0A0] transition"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono px-2 text-[#EDEDED]">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded bg-[#242528]/25 border border-[#2E2F33]/50 text-[#A0A0A0] hover:text-[#EDEDED] disabled:opacity-30 disabled:hover:text-[#A0A0A0] transition"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
