import { MercadonaCategoryProduct } from "../types/mercadona/category";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { KrogerProduct } from "../types/kroger/product";
import {
  MERCADONA_CATEGORY_MAP,
  UNIT_TRANSFORMATION,
  PRICE_TRANSFORMATION,
  NAME_TRANSFORMATION,
  KROGER_PRODUCTS_TRANSLATION,
} from "../constants";
import {
  unitToKg,
  unitToLiters,
  convertToLiters,
  convertToKg,
} from "./unitConversions";

const KROGER_IMAGE_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9,es;q=0.8",
  "Accept-Encoding": "gzip, deflate, br",
  "Cache-Control": "max-age=0",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Upgrade-Insecure-Requests": "1",
};

const calculateTrust = (
  transforms: SimplifiedProduct["transforms"],
  initialTrust: number = 1
): number => {
  return transforms.reduce(
    (acc, transform) => acc * transform.transformValue,
    initialTrust
  );
};

export const simplifyProduct = (
  product: MercadonaCategoryProduct,
  categoryId: string
): SimplifiedProduct => {
  const categoryNumber = parseInt(categoryId);
  const categoryString = MERCADONA_CATEGORY_MAP[categoryNumber];

  const transforms: SimplifiedProduct["transforms"] = [
    {
      transformId: PRICE_TRANSFORMATION.id,
      transformValue: PRICE_TRANSFORMATION.value,
    },
  ];

  const trust = calculateTrust(transforms);

  return {
    id: product.id,
    display_name: product.display_name,
    category: categoryString,
    unit_size: product.price_instructions.unit_size,
    unit_price: product.price_instructions.unit_price,
    size_format: product.price_instructions.size_format,
    share_url: product.thumbnail,
    fetch_date: new Date().toISOString(),
    source: `https://tienda.mercadona.es/api/categories/${categoryId}/`,
    trust,
    transforms,
  };
};

export const simplifyProducts = (
  products: MercadonaCategoryProduct[],
  categoryId: string
): SimplifiedProduct[] => {
  return products.map((product) => simplifyProduct(product, categoryId));
};

const extractSizeNumber = (size: string): number => {
  if (!size) return 0;

  if (size.includes("/")) {
    const parts = size.split("/");
    const afterSlash = parts[parts.length - 1].trim();
    const match = afterSlash.match(/^(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
  }

  const match = size.match(/^(\d+\.?\d*)/);
  return match ? parseFloat(match[1]) : 0;
};

const extractSizeUnit = (size: string): string => {
  if (!size) return "";

  let unit = "";

  if (size.includes("/")) {
    const parts = size.split("/");
    const afterSlash = parts[parts.length - 1].trim();
    const match = afterSlash.match(/^\d+\.?\d*\s+(.+)$/);
    unit = match ? match[1].trim() : "";
  } else {
    const match = size.match(/^\d+\.?\d*\s+(.+)$/);
    unit = match ? match[1].trim() : "";
  }

  if (unit === "fl. oz." || unit === "fl.oz.") {
    return "fl oz";
  }

  if (unit === "gal") {
    return "gallon";
  }

  return unit;
};

const convertKrogerImageToBase64 = async (url: string): Promise<string> => {
  if (!url || !url.includes("kroger.com")) {
    return url;
  }

  try {
    const response = await fetch(url, {
      headers: KROGER_IMAGE_HEADERS,
    });

    if (response.ok) {
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.onerror = () => {
          console.log("Error converting blob to base64, using original URL");
          resolve(url);
        };
        reader.readAsDataURL(blob);
      });
    } else {
      console.log("Response not OK:", response.status, "using original URL");
      return url;
    }
  } catch (error) {
    console.log("Error loading Kroger image:", error, "using original URL");
    return url;
  }
};

export const simplifyKrogerProduct = async (
  product: KrogerProduct,
  searchTerm: string
): Promise<SimplifiedProduct> => {
  const firstItem = product.items?.[0];
  const firstImage = product.images?.[0];
  const firstImageSize = firstImage?.sizes?.[0];

  const sizeString = firstItem?.size || "";
  let unitSize = extractSizeNumber(sizeString);
  let sizeFormat = extractSizeUnit(sizeString);
  const unitPrice = firstItem?.price?.regular?.toString() || "0";
  const originalShareUrl = firstImageSize?.url || "";

  const shareUrl = await convertKrogerImageToBase64(originalShareUrl);

  const transforms: SimplifiedProduct["transforms"] = [];

  if (unitToLiters.includes(sizeFormat)) {
    unitSize = convertToLiters(
      unitSize,
      sizeFormat as "fl oz" | "gallon" | "ml"
    );
    sizeFormat = "l";
    transforms.push({
      transformId: UNIT_TRANSFORMATION.id,
      transformValue: UNIT_TRANSFORMATION.value,
    });
  } else if (unitToKg.includes(sizeFormat)) {
    unitSize = convertToKg(unitSize, sizeFormat as "lb" | "oz");
    sizeFormat = "kg";
    transforms.push({
      transformId: UNIT_TRANSFORMATION.id,
      transformValue: UNIT_TRANSFORMATION.value,
    });
  }

  const translatedName = KROGER_PRODUCTS_TRANSLATION[product.productId];
  if (translatedName) {
    transforms.push({
      transformId: NAME_TRANSFORMATION.id,
      transformValue: NAME_TRANSFORMATION.value,
    });
  }

  const trust = calculateTrust(transforms);

  const displayName =
    translatedName || product.description || product.receiptDescription || "";

  return {
    id: product.productId,
    display_name: displayName,
    category: searchTerm,
    unit_size: unitSize,
    unit_price: unitPrice,
    size_format: sizeFormat,
    share_url: shareUrl,
    fetch_date: new Date().toISOString(),
    source: `https://api.kroger.com/v1/products?filter.term=${searchTerm}&filter.locationId=01400376`,
    trust,
    transforms,
  };
};

export const simplifyKrogerProducts = async (
  products: KrogerProduct[],
  searchTerm: string
): Promise<SimplifiedProduct[]> => {
  return Promise.all(
    products.map((product) => simplifyKrogerProduct(product, searchTerm))
  );
};
