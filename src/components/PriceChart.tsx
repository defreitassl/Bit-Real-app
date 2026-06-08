import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

import { colors } from '../constants/colors';
import type { ChartPeriod, ChartPoint } from '../types/crypto';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';

interface PriceChartProps {
  chartPoints: ChartPoint[];
  selectedPeriod: ChartPeriod;
  isLoading: boolean;
  error: string | null;
  onPeriodChange: (period: ChartPeriod) => void;
}

function sampleChartPoints(points: ChartPoint[]) {
  if (points.length <= 14) {
    return points;
  }

  const step = Math.ceil(points.length / 14);
  return points.filter((_, index) => index % step === 0).slice(-14);
}

function buildChartLabels(points: ChartPoint[]) {
  if (points.length <= 1) {
    return [''];
  }

  return points.map((_, index) => {
    if (index === 0) {
      return 'Inicio';
    }

    if (index === points.length - 1) {
      return 'Hoje';
    }

    return '';
  });
}

export function PriceChart({
  chartPoints,
  selectedPeriod,
  isLoading,
  error,
  onPeriodChange,
}: PriceChartProps) {
  const { width } = useWindowDimensions();
  const chartWidth = Math.max(width - 72, 260);
  const sampledPoints = sampleChartPoints(chartPoints);
  const prices = sampledPoints.map((point) => point.price);

  return (
    <View style={styles.chartCard}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Historico</Text>
        <View style={styles.periodTabs}>
          {(['7', '30'] as ChartPeriod[]).map((period) => (
            <Pressable
              key={period}
              onPress={() => onPeriodChange(period)}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === period && styles.periodButtonTextActive,
                ]}
              >
                {period}D
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {isLoading ? (
        <LoadingState message="Carregando grafico..." />
      ) : error ? (
        <ErrorState message={error} />
      ) : prices.length ? (
        <LineChart
          bezier
          data={{
            labels: buildChartLabels(sampledPoints),
            datasets: [{ data: prices }],
          }}
          width={chartWidth}
          height={190}
          yAxisLabel="R$ "
          chartConfig={{
            backgroundGradientFrom: colors.card,
            backgroundGradientTo: colors.card,
            color: () => colors.orange,
            decimalPlaces: 0,
            labelColor: () => colors.muted,
            propsForBackgroundLines: {
              stroke: colors.border,
            },
            propsForDots: {
              r: '3',
              stroke: colors.orange,
              strokeWidth: '2',
            },
          }}
          style={styles.chart}
        />
      ) : (
        <View style={styles.chartState}>
          <Text style={styles.chartStateText}>Sem dados de historico.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  chartCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 26,
    borderWidth: 1,
    marginBottom: 14,
    overflow: 'hidden',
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
  periodTabs: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 3,
  },
  periodButton: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  periodButtonActive: {
    backgroundColor: colors.primaryGreen,
  },
  periodButtonText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
  },
  periodButtonTextActive: {
    color: colors.card,
  },
  chart: {
    borderRadius: 18,
    marginLeft: -16,
  },
  chartState: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 170,
  },
  chartStateText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 10,
  },
});
