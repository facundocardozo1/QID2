import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button } from "react-native";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./src/config/queryClient";

import { useAllMercadonaProductsFlat } from "./src/hooks/useAllMercadonaProducts";

function AppContent() {
  const { refetch, products } = useAllMercadonaProductsFlat();

  const handleRefetch = () => {
    console.log("Pressing...");
    refetch();
  };

  console.log(JSON.stringify(products, null, 2));

  return (
    <View style={styles.container}>
      <Button title="Refetch" onPress={handleRefetch} />
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
