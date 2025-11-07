import { Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { CATEGORIES_MAP } from "../constants";
import { Category } from "../types/category";

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

const CategoryFilter = ({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  const formatCategoryName = (category: Category): string => {
    return CATEGORIES_MAP[category];
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {Object.keys(CATEGORIES_MAP).map((category) => {
        const categoryKey = category as Category;
        const isSelected = selectedCategory === category;
        return (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryCard,
              isSelected && styles.categoryCardSelected,
            ]}
            onPress={() => onSelectCategory(categoryKey)}
          >
            <Text
              style={[
                styles.categoryText,
                isSelected && styles.categoryTextSelected,
              ]}
            >
              {formatCategoryName(categoryKey)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryCardSelected: {
    borderColor: "#2c3e50",
    backgroundColor: "#f8f9fa",
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  categoryTextSelected: {
    color: "#2c3e50",
    fontWeight: "700",
  },
});

export default CategoryFilter;
