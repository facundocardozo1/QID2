import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

interface ProductProps {
  product: SimplifiedProduct;
}

const Product = ({ product }: ProductProps) => {
  return (
    <View>
      <Text>{product.display_name}</Text>
      {product.share_url ? (
        <Image
          source={{ uri: product.share_url }}
          style={styles.image}
          resizeMode="contain"
        />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text>No image</Text>
        </View>
      )}
      <Text>{product.unit_price}</Text>
      <Text>{product.unit_size}</Text>
      <Text>{product.size_format}</Text>
      <Text>{product.category}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
  },
  placeholder: {
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Product;
