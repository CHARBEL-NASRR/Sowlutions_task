import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Colors, Spacing, FontSize } from "../styles/theme";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
}

export const CustomButton: React.FC<Props> = ({
  title,
  onPress,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={Colors.white} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    padding: Spacing.medium,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: Spacing.small,
  },
  text: {
    color: Colors.white,
    fontSize: FontSize.medium,
    fontWeight: "600",
  },
});