import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 170,
  },
  text: {
    color: colors.negative,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
});
