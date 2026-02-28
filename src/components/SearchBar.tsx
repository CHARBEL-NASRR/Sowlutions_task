import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Colors, Spacing } from "../styles/theme";

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
}

export const SearchBar: React.FC<Props> = ({
  value,
  onChange,
  onSubmit,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search news..."
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.medium,
  },
  input: {
    backgroundColor: Colors.white,
    padding: Spacing.medium,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    fontSize: 16,
    color: "#000",
  },
});