import { StyleSheet, View, FlatList, RefreshControl } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAllMercadonaProductsFlat } from "../hooks/useAllMercadonaProducts";
import { useAllKrogerProductsFlat } from "../hooks/useAllKrogerProducts";
import { useMemo, useState } from "react";
import Product from "../components/Product";
import CategoryFilter from "../components/Filters";
import { Category } from "../types/category";

type ProductsListProps = NativeStackScreenProps<
  RootStackParamList,
  "ProductsList"
>;

const ProductsList = ({ navigation }: ProductsListProps) => {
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
        renderItem={({ item }) => (
          <Product
            product={item}
            onPress={() =>
              navigation.navigate("ProductDetail", { product: item })
            }
          />
        )}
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
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 50,
  },
});

export default ProductsList;
