import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../constants/colors';

interface CurrencyInputProps {
  value: string;
  onChangeText: (value: string) => void;
}

export function CurrencyInput({ value, onChangeText }: CurrencyInputProps) {
  return (
    <View style={styles.inputBox}>
      <Text style={styles.currencyPrefix}>R$</Text>
      <TextInput
        keyboardType="decimal-pad"
        onChangeText={onChangeText}
        placeholder="0,00"
        placeholderTextColor="#8DA395"
        selectionColor={colors.green}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputBox: {
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.green,
    borderRadius: 20,
    borderWidth: 1.5,
    flexDirection: 'row',
    marginBottom: 16,
    minHeight: 68,
    paddingHorizontal: 16,
  },
  currencyPrefix: {
    color: colors.green,
    fontSize: 24,
    fontWeight: '900',
    marginRight: 10,
  },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 30,
    fontWeight: '900',
    minHeight: 64,
  },
});
