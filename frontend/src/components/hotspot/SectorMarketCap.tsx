"use client";

import React from "react";

interface SectorMarketCapItem {
  sector: string;
  marketCap: string;
  largestCoin: string;
  coinMarketCap: string;
}

export function SectorMarketCap() {
  const data: SectorMarketCapItem[] = [
    { sector: "Layer-1", marketCap: "$2.04T", largestCoin: "Bitcoin", coinMarketCap: "$1.43T" },
    { sector: "Proof-of-work", marketCap: "$1.48T", largestCoin: "Bitcoin", coinMarketCap: "$1.43T" },
    { sector: "Proof-of-stake", marketCap: "$442.34B", largestCoin: "Ethereum", coinMarketCap: "$241.12B" },
    { sector: "Stablecoins", marketCap: "$296.96B", largestCoin: "Tether", coinMarketCap: "$187.98B" },
    { sector: "Us-coins", marketCap: "$275.16B", largestCoin: "XRP", coinMarketCap: "$79.96B" },
    { sector: "Exchange-tokens", marketCap: "$133.65B", largestCoin: "Binance Coin", coinMarketCap: "$93.43B" },
    { sector: "Binance-smart-chain", marketCap: "$128.59B", largestCoin: "Binance Coin", coinMarketCap: "$93.43B" },
    { sector: "Ethereum-erc20", marketCap: "$95.05B", largestCoin: "LEO Token", coinMarketCap: "$8.95B" },
    { sector: "Defi", marketCap: "$48.32B", largestCoin: "Hyperliquid", coinMarketCap: "$18.63B" },
    { sector: "Tron-network", marketCap: "$41.56B", largestCoin: "TRON", coinMarketCap: "$32.60B" },
    { sector: "Meme", marketCap: "$26.68B", largestCoin: "Dogecoin", coinMarketCap: "$17.03B" },
    { sector: "Privacy-coins", marketCap: "$17.26B", largestCoin: "Zcash", coinMarketCap: "$9.15B" },
    { sector: "Solana-coins", marketCap: "$16.53B", largestCoin: "Chainlink", coinMarketCap: "$6.55B" },
    { sector: "AI", marketCap: "$15.90B", largestCoin: "Chainlink", coinMarketCap: "$6.55B" },
    { sector: "Yield-farming", marketCap: "$9.97B", largestCoin: "Chainlink", coinMarketCap: "$6.55B" },
    { sector: "Gaming", marketCap: "$9.08B", largestCoin: "Chainlink", coinMarketCap: "$6.55B" },
    { sector: "Us-strategic-crypto-reserve", marketCap: "$6.55B", largestCoin: "Chainlink", coinMarketCap: "$6.55B" },
    { sector: "NFT", marketCap: "$4.50B", largestCoin: "Render Token", coinMarketCap: "$1.10B" },
    { sector: "Layer-2", marketCap: "$4.26B", largestCoin: "Mantle", coinMarketCap: "$2.10B" },
    { sector: "Metaverse", marketCap: "$2.80B", largestCoin: "Render Token", coinMarketCap: "$1.10B" },
    { sector: "Bitcoin-brc20", marketCap: "$150.03M", largestCoin: "Ordinals", coinMarketCap: "$79.71M" },
    { sector: "Gambling", marketCap: "$56.88M", largestCoin: "CoinPoker", coinMarketCap: "$16.88M" },
    { sector: "Sol-meme-coins", marketCap: "$6.93M", largestCoin: "LOFI", coinMarketCap: "$3.77M" },
    { sector: "Wrapped-coins", marketCap: "$4.34M", largestCoin: "Wrapped Huobi Token", coinMarketCap: "$3.73M" }
  ];

  return (
    <div className="bg-[#1A1B1E] border border-[#2E2F33] rounded-xl p-5 shadow-lg flex flex-col gap-4 font-mono select-none">
      <div className="border-b border-[#2E2F33]/55 pb-3">
        <h3 className="text-xs font-mono font-bold text-[#EDEDED] uppercase tracking-wider flex items-center gap-1.5">
          <span>◇ Biggest Market Cap Cryptos by Sector</span>
        </h3>
        <p className="text-[10px] text-[#6B6B6B] mt-1 font-sans leading-relaxed">
          Cryptocurrency has evolved significantly since Bitcoin was first released in 2009. Below is a comparative sector breakdown mapping total sector caps, major proxies, and individual asset caps.
        </p>
      </div>

      <div className="overflow-x-auto max-h-[380px] scroller-subtle pr-2 pl-0.5">
        <table className="w-full text-left font-mono text-[10.5px] border-collapse min-w-[550px]">
          <thead>
            <tr className="text-[8px] text-[#6B6B6B] border-b border-[#2E2F33]/40 pb-2 uppercase font-bold">
              <th className="pb-2">Sector</th>
              <th className="pb-2 text-right">Sector Market Cap</th>
              <th className="pb-2 pl-6">Largest Coin</th>
              <th className="pb-2 text-right">Coin Market Cap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2E2F33]/25">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-[#0C0D0D]/40 transition group">
                <td className="py-2.5 font-extrabold text-[#EDEDED] group-hover:text-[#00E599] transition">
                  {row.sector}
                </td>
                <td className="py-2.5 text-right font-bold text-[#EDEDED] text-[10.5px]">
                  {row.marketCap}
                </td>
                <td className="py-2.5 pl-6 text-[#A0A0A0] font-sans text-[10px] font-bold">
                  {row.largestCoin}
                </td>
                <td className="py-2.5 text-right font-black text-[#00E599]">
                  {row.coinMarketCap}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
