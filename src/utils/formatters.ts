const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const cryptoFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 8,
  maximumFractionDigits: 8,
});

const satsFormatter = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 0,
});

export function formatBRL(value?: number | null) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 'Carregando...';
  }

  return brlFormatter.format(value);
}

export function formatCryptoAmount(value: number, symbol?: string) {
  const formattedValue = cryptoFormatter.format(
    Number.isFinite(value) ? value : 0,
  );

  return symbol ? `${formattedValue} ${symbol.toUpperCase()}` : formattedValue;
}

export function formatSats(value: number) {
  return satsFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatPercentage(value?: number | null) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return null;
  }

  const formattedValue = Math.abs(value).toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return {
    isPositive: value >= 0,
    text: `${value >= 0 ? '↑ +' : '↓ -'}${formattedValue}% em 24h`,
  };
}

export function formatUpdatedAt(value?: string | Date | null) {
  if (!value) {
    return 'Aguardando cotacao';
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Aguardando cotacao';
  }

  return `Atualizado as ${new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)}`;
}
