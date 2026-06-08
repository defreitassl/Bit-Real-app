import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import type { CoinMarket } from '../types/crypto';
import { CoinListItem } from './CoinListItem';

interface CoinListProps {
  coins: CoinMarket[];
  selectedCoinId?: string;
  isLoading: boolean;
  onSelectCoin: (coinId: string) => void;
}

export function CoinList({
  coins,
  selectedCoinId,
  isLoading,
  onSelectCoin,
}: CoinListProps) {
  return (
    <View style={styles.coinsCard}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Outras cryptos</Text>
        {isLoading ? (
          <ActivityIndicator color={colors.primaryGreen} size="small" />
        ) : null}
      </View>

      {coins.map((coin) => (
        <CoinListItem
          key={coin.id}
          coin={coin}
          isSelected={coin.id === selectedCoinId}
          onPress={() => onSelectCoin(coin.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  coinsCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 26,
    borderWidth: 1,
    padding: 18,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
  },
});
