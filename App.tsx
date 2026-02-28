import React from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import { HomeScreen } from "./src/screens/HomeScreen";
import { Colors } from "./src/styles/theme";

function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <HomeScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default App;