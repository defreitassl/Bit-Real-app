import { useCallback, useEffect, useMemo, useState } from 'react';

import { getCoinMarketChart, getMarketCoins } from '../services/coingeckoApi';
import type { ChartPeriod, ChartPoint, CoinMarket } from '../types/crypto';

const DEFAULT_COIN_ID = 'bitcoin';

export function useCryptoMarket() {
  const [coins, setCoins] = useState<CoinMarket[]>([]);
  const [selectedCoinId, setSelectedCoinId] = useState(DEFAULT_COIN_ID);
  const [selectedPeriod, setSelectedPeriod] = useState<ChartPeriod>('7');
  const [chartPoints, setChartPoints] = useState<ChartPoint[]>([]);
  const [isLoadingCoins, setIsLoadingCoins] = useState(true);
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [coinsError, setCoinsError] = useState<string | null>(null);
  const [chartError, setChartError] = useState<string | null>(null);

  const selectedCoin = useMemo(
    () => coins.find((coin) => coin.id === selectedCoinId) ?? coins[0],
    [coins, selectedCoinId],
  );

  const loadCoins = useCallback(async () => {
    try {
      setCoinsError(null);
      const marketCoins = await getMarketCoins();

      setCoins(marketCoins);
      setSelectedCoinId((currentCoinId) =>
        marketCoins.some((coin) => coin.id === currentCoinId)
          ? currentCoinId
          : marketCoins[0]?.id ?? DEFAULT_COIN_ID,
      );
    } catch (error) {
      setCoinsError(
        error instanceof Error
          ? error.message
          : 'Nao foi possivel atualizar as cryptos.',
      );
    } finally {
      setIsLoadingCoins(false);
    }
  }, []);

  const loadChart = useCallback(async (coinId: string, period: ChartPeriod) => {
    try {
      setIsLoadingChart(true);
      setChartError(null);
      setChartPoints(await getCoinMarketChart(coinId, period));
    } catch (error) {
      setChartError(
        error instanceof Error
          ? error.message
          : 'Nao foi possivel carregar o grafico.',
      );
      setChartPoints([]);
    } finally {
      setIsLoadingChart(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);

    try {
      await loadCoins();
      await loadChart(selectedCoinId, selectedPeriod);
    } finally {
      setIsRefreshing(false);
    }
  }, [loadChart, loadCoins, selectedCoinId, selectedPeriod]);

  useEffect(() => {
    loadCoins();
  }, [loadCoins]);

  useEffect(() => {
    loadChart(selectedCoinId, selectedPeriod);
  }, [loadChart, selectedCoinId, selectedPeriod]);

  return {
    coins,
    selectedCoin,
    selectedCoinId,
    selectedPeriod,
    chartPoints,
    isLoadingCoins,
    isLoadingChart,
    isRefreshing,
    coinsError,
    chartError,
    setSelectedCoinId,
    setSelectedPeriod,
    refresh,
  };
}
