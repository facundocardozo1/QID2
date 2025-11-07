import { Category } from "./types/category";
import { Transformation } from "./types/transformation";

export const CATEGORIES_MAP: Record<Category, string> = {
  all: "Todos",
  shampoo: "Shampoo",
  water: "Water",
  sugar: "Sugar",
  wine: "Wine",
};

export const MERCADONA_SHAMPOO_CATEGORY_ID = "199";
export const MERCADONA_AGUA_CATEGORY_ID = "156";
export const MERCADONA_AZUCAR_CATEGORY_ID = "89";
export const MERCADONA_VINO_CATEGORY_ID = "169";
export const MERCADONA_CATEGORY_MAP = {
  [Number(MERCADONA_SHAMPOO_CATEGORY_ID)]: "shampoo",
  [Number(MERCADONA_AGUA_CATEGORY_ID)]: "water",
  [Number(MERCADONA_AZUCAR_CATEGORY_ID)]: "sugar",
  [Number(MERCADONA_VINO_CATEGORY_ID)]: "wine",
};

// Array con todos los IDs de categorías
export const MERCADONA_CATEGORY_IDS = [
  MERCADONA_SHAMPOO_CATEGORY_ID,
  MERCADONA_AGUA_CATEGORY_ID,
  MERCADONA_AZUCAR_CATEGORY_ID,
  MERCADONA_VINO_CATEGORY_ID,
];

export const KROGER_SUGAR_TERM = "sugar";
export const KROGER_WATER_TERM = "water";
export const KROGER_WINE_TERM = "wine";
export const KROGER_SHAMPOO_TERM = "shampoo";

// Array con todos los términos de búsqueda de Kroger
export const KROGER_SEARCH_TERMS = [
  KROGER_SUGAR_TERM,
  KROGER_WATER_TERM,
  KROGER_WINE_TERM,
  KROGER_SHAMPOO_TERM,
];

export const UNIT_TRANSFORMATION: Transformation = {
  id: "unit_transformation",
  value: 0.8,
};

export const PRICE_TRANSFORMATION: Transformation = {
  id: "price_transformation",
  value: 0.5,
};
