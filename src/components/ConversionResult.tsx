import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';
import { formatCryptoAmount, formatSats } from '../utils/formatters';

interface ConversionResultProps {
  cryptoAmount: number;
  sats: number;
  symbol?: string;
  showSats: boolean;
}

export function ConversionResult({
  cryptoAmount,
  sats,
  symbol,
  showSats,
}: ConversionResultProps) {
  return (
    <View style={styles.resultsBox}>
      <Text style={styles.receiveLabel}>Voce recebe:</Text>

      <View style={styles.resultRow}>
        <Text style={styles.resultName}>{symbol?.toUpperCase() ?? '--'}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={styles.cryptoValue}>
          {formatCryptoAmount(cryptoAmount)}
        </Text>
      </View>

      {showSats ? (
        <View style={styles.resultRow}>
          <Text style={styles.resultName}>sats</Text>
          <Text adjustsFontSizeToFit numberOfLines={1} style={styles.satsValue}>
            {formatSats(sats)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  resultsBox: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  receiveLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  resultRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginTop: 8,
  },
  resultName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '900',
  },
  cryptoValue: {
    color: colors.orange,
    flex: 1,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'right',
  },
  satsValue: {
    color: colors.orange,
    flex: 1,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
    textAlign: 'right',
  },
});
