import React from "react";
import type { CryptoCoin } from "../types/crypto";
import { TrendingUp, TrendingDown } from "lucide-react";

interface CoinRowProps {
    coin: CryptoCoin
}

export const CoinRow: React.FC<CoinRowProps> = ({coin}) => {
    const isPositive = coin.price_change_percentage_24h >= 0

    return (
    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
      <td className="py-4 px-4 text-sm font-medium text-slate-500">#{coin.market_cap_rank}</td>
      <td className="py-4 px-4 flex items-center gap-3">
        <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
        <div>
          <span className="font-bold text-slate-800 block">{coin.name}</span>
          <span className="text-xs text-slate-400 uppercase">{coin.symbol}</span>
        </div>
      </td>
      <td className="py-4 px-4 font-semibold text-slate-900">${coin.current_price.toLocaleString()}</td>
      <td className="py-4 px-4">
        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        }`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {coin.price_change_percentage_24h?.toFixed(2)}%
        </span>
      </td>
      <td className="py-4 px-4 text-sm text-slate-600 font-medium">${coin.market_cap.toLocaleString()}</td>
    </tr>
  );
}