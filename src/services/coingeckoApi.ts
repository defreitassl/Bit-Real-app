import type {
  ChartPeriod,
  ChartPoint,
  CoinMarket,
  MarketChartResponse,
} from '../types/crypto';

const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';

function getHttpErrorMessage(status: number) {
  if (status === 429) {
    return 'Limite de requisicoes da CoinGecko atingido. Tente novamente em alguns minutos.';
  }

  if ([500, 502, 503, 504].includes(status)) {
    return 'A CoinGecko esta indisponivel no momento. Tente novamente em instantes.';
  }

  return 'Nao foi possivel carregar os dados da CoinGecko.';
}

async function requestJson<T>(url: string) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(getHttpErrorMessage(response.status));
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message.includes('CoinGecko') ||
        error.message.includes('Limite')
      ) {
        throw error;
      }

      throw new Error(
        'Falha de conexao. Verifique sua internet e tente novamente.',
      );
    }

    throw new Error('Erro inesperado ao buscar dados da CoinGecko.');
  }
}

export async function getMarketCoins() {
  return requestJson<CoinMarket[]>(
    `${COINGECKO_API_URL}/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`,
  );
}

export async function getCoinMarketChart(
  coinId: string,
  days: ChartPeriod,
): Promise<ChartPoint[]> {
  const data = await requestJson<MarketChartResponse>(
    `${COINGECKO_API_URL}/coins/${coinId}/market_chart?vs_currency=brl&days=${days}`,
  );

  if (!data.prices?.length) {
    throw new Error('Historico indisponivel para esta crypto.');
  }

  return data.prices.map(([timestamp, price]) => ({
    timestamp,
    price,
  }));
}
