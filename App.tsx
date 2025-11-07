import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  RefreshControl,
} from "react-native";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./src/config/queryClient";
import { useAllMercadonaProductsFlat } from "./src/hooks/useAllMercadonaProducts";
import { useAllKrogerProductsFlat } from "./src/hooks/useAllKrogerProducts";
import { useEffect, useMemo, useState } from "react";
import Product from "./src/components/Product";
import CategoryFilter from "./src/components/Filters";
import { Category } from "./src/types/category";

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const mercadonaProductsQuery = useAllMercadonaProductsFlat();
  const krogerProductsQuery = useAllKrogerProductsFlat();

  const products = useMemo(() => {
    return [
      ...mercadonaProductsQuery.products,
      ...krogerProductsQuery.products,
    ];
  }, [mercadonaProductsQuery.products, krogerProductsQuery.products]);

  const filteredProducts = useMemo(() => {
    let sortedProducts = products;
    if (selectedCategory !== "all") {
      sortedProducts = sortedProducts.filter((product) => {
        return product.category === selectedCategory;
      });
    }
    return sortedProducts.sort((a, b) => {
      return parseFloat(a.unit_price) - parseFloat(b.unit_price);
    });
  }, [products, selectedCategory]);

  const handleRefetch = () => {
    krogerProductsQuery.refetch();
    mercadonaProductsQuery.refetch();
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => <Product product={item} />}
        ListHeaderComponent={
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={
              krogerProductsQuery.isFetching ||
              mercadonaProductsQuery.isFetching
            }
            onRefresh={handleRefetch}
          />
        }
      />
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
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 50,
  },
});
