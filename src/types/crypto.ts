export type ChartPeriod = '7' | '30';

export interface CoinMarket {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h?: number | null;
  last_updated?: string;
}

export interface ChartPoint {
  timestamp: number;
  price: number;
}

export interface MarketChartResponse {
  prices?: Array<[number, number]>;
}
