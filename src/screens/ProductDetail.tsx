import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

type ProductDetailProps = NativeStackScreenProps<
  RootStackParamList,
  "ProductDetail"
>;

const ProductDetail = ({ route, navigation }: ProductDetailProps) => {
  const product = route.params.product;

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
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

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
      </View>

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
        <View style={styles.badgesContainer}>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>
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

        <Text style={styles.name}>{product.display_name}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatPrice(product.unit_price)}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Tamaño</Text>
          <Text style={styles.detailValue}>
            {product.unit_size} {product.size_format.toUpperCase()}
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>ID del Producto</Text>
          <Text style={styles.detailValue}>{product.id}</Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Confianza</Text>
          <Text style={styles.detailValue}>
            {(product.trust * 100).toFixed(1)}%
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Transformaciones</Text>
          {product.transforms.length > 0 ? (
            <View style={styles.transformsContainer}>
              {product.transforms.map((transform, index) => (
                <Text
                  key={index}
                  style={[
                    styles.detailValue,
                    index < product.transforms.length - 1 &&
                      styles.transformItem,
                  ]}
                >
                  {transform.transformId}:{" "}
                  {(transform.transformValue * 100).toFixed(0)}%
                </Text>
              ))}
            </View>
          ) : (
            <Text style={styles.detailValue}>Ninguna</Text>
          )}
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Última actualización</Text>
          <Text style={styles.detailValue}>
            {formatDate(product.fetch_date)}
          </Text>
        </View>

        <View style={styles.detailSection}>
          <Text style={styles.detailLabel}>Fuente</Text>
          <Text style={styles.detailValue} numberOfLines={2}>
            {product.source}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
  },
  imageContainer: {
    backgroundColor: "#ffffff",
    alignItems: "center",
    paddingVertical: 24,
    marginBottom: 16,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    backgroundColor: "#f5f5f5",
  },
  placeholder: {
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#999",
    fontSize: 14,
  },
  content: {
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    marginBottom: 60,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  badgesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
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
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
    lineHeight: 32,
  },
  priceContainer: {
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  price: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2c3e50",
  },
  detailSection: {
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#999",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
    lineHeight: 24,
  },
  transformsContainer: {
    marginTop: 4,
  },
  transformItem: {
    marginBottom: 4,
  },
});

export default ProductDetail;
