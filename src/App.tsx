import { useState } from "react";
import { useCrypto } from "./hooks/useCrypto";
import { CoinRow } from "./components/CoinRow";
import { Pagination } from "./components/Pagination";
import { Search } from "lucide-react";

export default function App(){
  const [page, setPage] = useState<number>(1)
  const [search, setSearch] = useState<string>('')

  const {coins, loading, error} = useCrypto(page, search)

  const filteredCoins = coins.filter(
    coin => 
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Live Crypto Market</h1>
            <p className="text-slate-500 text-sm mt-1">Real-time market cap ranking and price analytics</p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search coin..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border rounded-lg bg-white outline-none focus:ring-2 focus:ring-slate-900 text-sm"
            />
          </div>
        </header>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-lg text-center font-medium mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Coin</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">24h Change</th>
                <th className="py-3 px-4">Market Cap</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    Loading market data...
                  </td>
                </tr>
              ) : (
                filteredCoins.map(coin => <CoinRow key={coin.id} coin={coin} />)
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} setPage={setPage} />
      </div>
    </div>
  );
}
