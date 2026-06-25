import React, { useEffect, useState } from "react";

interface OrderBookProps {
  currentPrice: number;
}

interface OrderRow {
  price: number;
  size: number;
  total: number;
}

export function OrderBook({ currentPrice }: OrderBookProps) {
  const [bids, setBids] = useState<OrderRow[]>([]);
  const [asks, setAsks] = useState<OrderRow[]>([]);

  useEffect(() => {
    // Generate standard order book centered on currentPrice
    const generateOrders = () => {
      const tempBids: OrderRow[] = [];
      const tempAsks: OrderRow[] = [];
      
      let bidTotal = 0;
      let askTotal = 0;
      
      for (let i = 0; i < 5; i++) {
        // Asks (above market, sorted descending/ascending)
        const askPrice = currentPrice + (i + 1) * (currentPrice * 0.0005);
        const askSize = Math.floor(Math.random() * 500) + 50;
        askTotal += askSize;
        tempAsks.unshift({ price: askPrice, size: askSize, total: askTotal });

        // Bids (below market)
        const bidPrice = currentPrice - (i + 1) * (currentPrice * 0.0005);
        const bidSize = Math.floor(Math.random() * 500) + 50;
        bidTotal += bidSize;
        tempBids.push({ price: bidPrice, size: bidSize, total: bidTotal });
      }

      setBids(tempBids);
      setAsks(tempAsks);
    };

    generateOrders();

    // Trigger subtle size updates every 2 seconds to simulate live matching
    const interval = setInterval(() => {
      setBids(prev => prev.map(b => ({
        ...b,
        size: Math.max(10, b.size + (Math.random() > 0.5 ? 15 : -15))
      })));
      setAsks(prev => prev.map(a => ({
        ...a,
        size: Math.max(10, a.size + (Math.random() > 0.5 ? 15 : -15))
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [currentPrice]);

  const spread = asks.length > 0 && bids.length > 0 
    ? asks[asks.length - 1].price - bids[0].price 
    : 0.05;
  const spreadPct = (spread / currentPrice) * 100;

  return (
    <div className="font-mono text-[11px] leading-tight select-none">
      {/* Header */}
      <div className="grid grid-cols-3 text-[#6B6B6B] border-b border-[#2E2F33] pb-1 font-semibold">
        <span>PRICE ($)</span>
        <span className="text-right">SIZE (SHARES)</span>
        <span className="text-right">TOTAL</span>
      </div>

      {/* Asks (Sells, Red) */}
      <div className="flex flex-col gap-0.5 my-1">
        {asks.map((ask, idx) => {
          const percentage = Math.min(100, (ask.size / 500) * 100);
          return (
            <div 
              key={`ask-${idx}`} 
              className="grid grid-cols-3 text-[#FF4444] hover:bg-[#FF4444]/5 py-0.5 rounded transition relative"
              style={{
                background: `linear-gradient(to left, rgba(255, 68, 68, 0.05) ${percentage}%, transparent ${percentage}%)`
              }}
            >
              <span>{ask.price.toFixed(2)}</span>
              <span className="text-right text-[#EDEDED]">{ask.size}</span>
              <span className="text-right text-[#6B6B6B]">{ask.total}</span>
            </div>
          );
        })}
      </div>

      {/* Spread Bar */}
      <div className="flex items-center justify-between border-y border-[#2E2F33] py-1 bg-[#242528]/20 my-1 px-1">
        <span className="text-xs font-bold text-[#00E599]">
          ${currentPrice.toFixed(2)}
        </span>
        <span className="text-[10px] text-[#A0A0A0]">
          SPREAD: ${spread.toFixed(2)} ({spreadPct.toFixed(3)}%)
        </span>
      </div>

      {/* Bids (Buys, Green) */}
      <div className="flex flex-col gap-0.5 my-1">
        {bids.map((bid, idx) => {
          const percentage = Math.min(100, (bid.size / 500) * 100);
          return (
            <div 
              key={`bid-${idx}`} 
              className="grid grid-cols-3 text-[#00E599] hover:bg-[#00E599]/5 py-0.5 rounded transition relative"
              style={{
                background: `linear-gradient(to left, rgba(0, 229, 153, 0.05) ${percentage}%, transparent ${percentage}%)`
              }}
            >
              <span>{bid.price.toFixed(2)}</span>
              <span className="text-right text-[#EDEDED]">{bid.size}</span>
              <span className="text-right text-[#6B6B6B]">{bid.total}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
