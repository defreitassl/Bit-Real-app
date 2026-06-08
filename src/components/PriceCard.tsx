import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import type { CoinMarket } from '../types/crypto';
import { formatBRL, formatPercentage, formatUpdatedAt } from '../utils/formatters';

interface PriceCardProps {
  coin?: CoinMarket;
  error: string | null;
  isRefreshing: boolean;
  isLoading: boolean;
  onRefresh: () => void;
}

export function PriceCard({
  coin,
  error,
  isRefreshing,
  isLoading,
  onRefresh,
}: PriceCardProps) {
  const variation = formatPercentage(coin?.price_change_percentage_24h);
  const isBusy = isRefreshing || isLoading;

  return (
    <View style={styles.priceCard}>
      <View style={styles.priceHeader}>
        <View style={styles.assetHeader}>
          {coin?.image ? (
            <Image source={{ uri: coin.image }} style={styles.selectedCoinImage} />
          ) : null}
          <View>
            <Text style={styles.assetLabel}>
              {coin ? `${coin.name} (${coin.symbol.toUpperCase()})` : 'Carregando...'}
            </Text>
            <Text style={styles.updatedAt}>{formatUpdatedAt(coin?.last_updated)}</Text>
          </View>
        </View>

        <Pressable
          disabled={isBusy}
          onPress={onRefresh}
          style={({ pressed }) => [
            styles.refreshButton,
            pressed && styles.pressed,
            isBusy && styles.disabled,
          ]}
        >
          {isBusy ? (
            <ActivityIndicator color={colors.primaryGreen} size="small" />
          ) : (
            <Text style={styles.refreshText}>Atualizar</Text>
          )}
        </Pressable>
      </View>

      <Text adjustsFontSizeToFit numberOfLines={1} style={styles.price}>
        {formatBRL(coin?.current_price)}
      </Text>

      {variation ? (
        <Text
          style={[
            styles.variation,
            variation.isPositive ? styles.variationPositive : styles.variationNegative,
          ]}
        >
          {variation.text}
        </Text>
      ) : null}

      {error ? <Text style={styles.errorMessage}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  priceCard: {
    backgroundColor: colors.primaryGreen,
    borderRadius: 26,
    marginBottom: 16,
    padding: 22,
  },
  priceHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  assetHeader: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
  selectedCoinImage: {
    borderRadius: 15,
    height: 30,
    width: 30,
  },
  assetLabel: {
    color: colors.card,
    fontSize: 17,
    fontWeight: '900',
  },
  updatedAt: {
    color: '#A5C8B6',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  refreshButton: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 88,
    paddingHorizontal: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.65,
  },
  refreshText: {
    color: colors.primaryGreen,
    fontSize: 12,
    fontWeight: '900',
  },
  price: {
    color: colors.card,
    fontSize: 43,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 50,
  },
  variation: {
    fontSize: 14,
    fontWeight: '900',
    marginTop: 12,
  },
  variationPositive: {
    color: colors.chartPositive,
  },
  variationNegative: {
    color: colors.danger,
  },
  errorMessage: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    marginTop: 12,
  },
});
