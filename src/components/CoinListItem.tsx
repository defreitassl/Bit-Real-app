import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import type { CoinMarket } from '../types/crypto';
import { formatBRL, formatPercentage } from '../utils/formatters';

interface CoinListItemProps {
  coin: CoinMarket;
  isSelected: boolean;
  onPress: () => void;
}

export function CoinListItem({ coin, isSelected, onPress }: CoinListItemProps) {
  const variation = formatPercentage(coin.price_change_percentage_24h);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.coinRow,
        isSelected && styles.coinRowSelected,
        pressed && styles.pressed,
      ]}
    >
      <Image source={{ uri: coin.image }} style={styles.coinImage} />

      <View style={styles.coinInfo}>
        <Text style={styles.coinName}>{coin.name}</Text>
        <Text style={styles.coinSymbol}>{coin.symbol.toUpperCase()}</Text>
      </View>

      <View style={styles.coinPriceBlock}>
        <Text adjustsFontSizeToFit numberOfLines={1} style={styles.coinPrice}>
          {formatBRL(coin.current_price)}
        </Text>
        {variation ? (
          <Text
            style={[
              styles.coinVariation,
              variation.isPositive
                ? styles.coinVariationPositive
                : styles.coinVariationNegative,
            ]}
          >
            {variation.text.replace(' em 24h', '')}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  coinRow: {
    alignItems: 'center',
    borderRadius: 18,
    flexDirection: 'row',
    gap: 12,
    padding: 12,
  },
  coinRowSelected: {
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.8,
  },
  coinImage: {
    borderRadius: 18,
    height: 36,
    width: 36,
  },
  coinInfo: {
    flex: 1,
    minWidth: 0,
  },
  coinName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  coinSymbol: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },
  coinPriceBlock: {
    alignItems: 'flex-end',
    maxWidth: 138,
  },
  coinPrice: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '900',
  },
  coinVariation: {
    fontSize: 12,
    fontWeight: '900',
    marginTop: 4,
  },
  coinVariationPositive: {
    color: colors.green,
  },
  coinVariationNegative: {
    color: colors.negative,
  },
});
