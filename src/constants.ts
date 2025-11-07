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
  value: 0.6,
};

export const NAME_TRANSFORMATION: Transformation = {
  id: "name_transformation",
  value: 0.2,
};

export const KROGER_PRODUCTS_TRANSLATION: Record<string, string> = {
  "0007210002600": "Azúcar de caña granulada pura Imperial",
  "0001111088318": "Azúcar de caña granulada pura Kroger®",
  "0066144000021": "Azúcar de caña pura Zulka® Morena®",
  "0084307600379":
    "Endulzante clásico Lakanto® de fruta del monje con alulosa - sustituto del azúcar blanca",
  "0066144000101": "Azúcar de caña pura totalmente natural Zulka® Morena®",
  "0004920004550": "Azúcar de caña granulada pura premium Domino",
  "0004920090487":
    "Azúcar morena clara de caña pura premium Domino (empaque con cierre)",
  "0001111011888": "Azúcar granulada Smart Way™",
  "0001111011889": "Azúcar granulada Smart Way™",
  "0001111087902": "Agua de manantial natural embotellada Kroger®",
  "0078616241117": "Agua alcalina destilada al vapor Smartwater®",
  "0001111042130": "Agua potable en galón Kroger®",
  "0001111010433": "Agua purificada embotellada Kroger® Reds Home Team",
  "0001111009855": "Agua purificada embotellada Kroger®",
  "0006827473529": "Agua purificada embotellada Pure Life",
  "0001111085808": "Agua purificada embotellada mini Kroger®",
  "0078616200281":
    "Agua destilada al vapor con electrolitos premium Smartwater®",
  "0001111015545": "Agua alcalina embotellada Kroger®",
  "0001111049213": "Agua purificada embotellada Kroger®",
  "0008224201495": "Bota Box Old Vine Zinfandel, 3 L",
  "0008500001667": "Barefoot Cellars Moscato vino blanco de California",
  "0085774400132": "Josh Cellars Chardonnay vino blanco de California",
  "0085516500507": "Meiomi Pinot Noir vino tinto de California",
  "0001834115105": "Barefoot Cellars Chardonnay vino blanco de California",
  "0008500001773": "La Marca Prosecco vino espumoso italiano",
  "0008500001443": "Barefoot Cellars Pinot Grigio vino blanco de California",
  "0081214702008": "Gerard Bertrand Côte des Roses vino rosado francés",
  "0008224201437": "Bota Box Dry Rosé, 3 L",
  "0073995897400":
    "Coppola Diamond Claret Cabernet Sauvignon vino tinto de California",
  "0007124967347":
    "Champú hidratante L'Oréal Paris Elvive Hyaluron Plump para cabello seco y deshidratado",
  "0008087819525":
    "Champú Pantene Daily Moisture Renewal, hidratación de 72 horas",
  "0007940051407": "Champú Dove Reparación Intensiva",
  "0003077206279":
    "Champú anticaspa Head & Shoulders Classic Clean para uso diario",
  "0000953113715": "Champú Paul Mitchell Tea Tree The Original Tingle",
  "0008225451409": "Champú Matrix Biolage Color Last",
  "0002240039365": "Champú hidratante TRESemmé Rich Moisture",
  "0060559210553": "Champú Nexxus Therappe Ultimate Moisture",
  "0008225451638": "Champú Redken All Soft",
  "0007940051400": "Champú Dove Damage Therapy Daily Moisture (828 ml)",
};
