import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

interface ProductProps {
  product: SimplifiedProduct;
  onPress?: () => void;
}

const Product = ({ product, onPress }: ProductProps) => {
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const formatPrice = (price: string): string => {
    const numPrice = parseFloat(price);
    return isNaN(numPrice) ? price : `$${numPrice.toFixed(2)}`;
  };

  const getMarket = (source: string): string => {
    if (source.includes("kroger.com")) {
      return "Kroger";
    }
    if (source.includes("mercadona.es")) {
      return "Mercadona";
    }
    return "Unknown";
  };

  const market = getMarket(product.source);

  const content = (
    <>
      <View style={styles.imageContainer}>
        {product.share_url ? (
          <Image
            source={{ uri: product.share_url }}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={styles.placeholderText}>Sin imagen</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.badgesContainer}>
            <Text style={styles.category}>
              {product.category.toUpperCase()}
            </Text>
            <Text
              style={[
                styles.market,
                market === "Mercadona" && styles.marketMercadona,
                market === "Kroger" && styles.marketKroger,
              ]}
            >
              {market}
            </Text>
          </View>
          <Text style={styles.price}>{formatPrice(product.unit_price)}</Text>
        </View>

        <Text style={styles.name} numberOfLines={2}>
          {product.display_name}
        </Text>

        <View style={styles.sizeContainer}>
          <Text style={styles.size}>
            {product.unit_size} {product.size_format.toUpperCase()}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.date}>
            Actualizado: {formatDate(product.fetch_date)}
          </Text>
        </View>
      </View>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={styles.container}
        onPress={onPress}
        activeOpacity={0.7}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.container}>{content}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: "row",
  },
  imageContainer: {
    marginRight: 12,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
  },
  placeholder: {
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#999",
    fontSize: 12,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  badgesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    flex: 1,
    marginRight: 8,
  },
  category: {
    fontSize: 11,
    fontWeight: "600",
    color: "#666",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: "hidden",
    marginRight: 6,
  },
  market: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2c3e50",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: "hidden",
  },
  marketMercadona: {
    backgroundColor: "#d4edda",
    color: "#155724",
  },
  marketKroger: {
    backgroundColor: "#cce5ff",
    color: "#004085",
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 8,
    lineHeight: 22,
  },
  sizeContainer: {
    marginBottom: 8,
  },
  size: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  footer: {
    marginTop: 4,
  },
  date: {
    fontSize: 11,
    color: "#999",
    fontStyle: "italic",
  },
});

export default Product;
