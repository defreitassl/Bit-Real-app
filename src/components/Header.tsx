import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

export function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.logoMark}>
        <Text style={styles.logoMarkText}>B</Text>
      </View>
      <Text style={styles.logoText}>BitReal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  logoMark: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: 17,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  logoMarkText: {
    color: colors.card,
    fontSize: 18,
    fontWeight: '900',
  },
  logoText: {
    color: colors.primaryGreen,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0,
  },
});
