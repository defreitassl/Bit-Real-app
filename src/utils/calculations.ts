const SATS_PER_BTC = 100_000_000;

export function parseBrlAmount(value: string) {
  const cleanedValue = value.trim().replace(/\s/g, '');

  if (!cleanedValue) {
    return 0;
  }

  const normalizedValue =
    cleanedValue.includes(',') && cleanedValue.includes('.')
      ? cleanedValue.replace(/\./g, '').replace(',', '.')
      : cleanedValue.replace(',', '.');
  const numericValue = Number(normalizedValue.replace(/[^0-9.]/g, ''));

  return Number.isFinite(numericValue) ? numericValue : 0;
}

export function calculateCryptoAmount(brlAmount: number, coinPrice?: number) {
  if (
    !Number.isFinite(brlAmount) ||
    !Number.isFinite(coinPrice) ||
    brlAmount <= 0 ||
    !coinPrice ||
    coinPrice <= 0
  ) {
    return 0;
  }

  return brlAmount / coinPrice;
}

export function calculateSats(btcAmount: number) {
  if (!Number.isFinite(btcAmount) || btcAmount <= 0) {
    return 0;
  }

  return Math.round(btcAmount * SATS_PER_BTC);
}
