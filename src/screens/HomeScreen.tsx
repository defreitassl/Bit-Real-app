import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { CoinList } from '../components/CoinList';
import { ConversionResult } from '../components/ConversionResult';
import { CurrencyInput } from '../components/CurrencyInput';
import { Header } from '../components/Header';
import { PriceCard } from '../components/PriceCard';
import { PriceChart } from '../components/PriceChart';
import { colors } from '../constants/colors';
import { useCryptoMarket } from '../hooks/useCryptoMarket';
import {
  calculateCryptoAmount,
  calculateSats,
  parseBrlAmount,
} from '../utils/calculations';

const BITCOIN_ID = 'bitcoin';

export function HomeScreen() {
  const [brlAmount, setBrlAmount] = useState('100');
  const {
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
  } = useCryptoMarket();

  const brlValue = useMemo(() => parseBrlAmount(brlAmount), [brlAmount]);
  const cryptoAmount = useMemo(
    () => calculateCryptoAmount(brlValue, selectedCoin?.current_price),
    [brlValue, selectedCoin?.current_price],
  );
  const sats = useMemo(() => calculateSats(cryptoAmount), [cryptoAmount]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refresh}
              tintColor={colors.primaryGreen}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          <Header />

          <PriceCard
            coin={selectedCoin}
            error={coinsError}
            isLoading={isLoadingCoins}
            isRefreshing={isRefreshing}
            onRefresh={refresh}
          />

          <View style={styles.converterCard}>
            <Text style={styles.cardTitle}>Quanto voce quer converter?</Text>
            <CurrencyInput value={brlAmount} onChangeText={setBrlAmount} />
            <ConversionResult
              cryptoAmount={cryptoAmount}
              sats={sats}
              showSats={selectedCoin?.id === BITCOIN_ID}
              symbol={selectedCoin?.symbol}
            />
          </View>

          <PriceChart
            chartPoints={chartPoints}
            error={chartError}
            isLoading={isLoadingChart}
            onPeriodChange={setSelectedPeriod}
            selectedPeriod={selectedPeriod}
          />

          <CoinList
            coins={coins}
            isLoading={isLoadingCoins}
            onSelectCoin={setSelectedCoinId}
            selectedCoinId={selectedCoinId}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 28,
  },
  converterCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 26,
    borderWidth: 1,
    marginBottom: 14,
    padding: 18,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 14,
  },
});
