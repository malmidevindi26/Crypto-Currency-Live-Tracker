import { useState, useEffect } from "react";
import type { CryptoCoin } from "../types/crypto";

export const useCrypto = (page: number, search: string) => {
    const [coins, setCoins] = useState<CryptoCoin[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const fetchCrypto = async () => {
            setLoading(true)
            setError(null)

            try{
                const res = await fetch(
                    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=${page}&sparkline=false`
                )
                if (!res.ok) throw new Error('Failed to fetch crypto market data')
                const data: CryptoCoin[] = await res.json()
                setCoins(data)
            }catch(err){
                setError(err instanceof Error ? err.message : 'An Error Occurred')
            }finally{
                setLoading(false)
            }
        }

        const timer = setTimeout(() => {
            fetchCrypto()
        }, 400)

        return () => clearTimeout(timer)
    }, [page, search])

    return {coins, loading, error}
}