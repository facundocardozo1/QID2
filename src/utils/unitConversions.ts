export const unitToKg = ["lb", "oz"];
export const unitToLiters = ["fl oz", "gallon", "ml"];

export const convertToLiters = (
  value: number,
  fromUnit: "fl oz" | "gallon" | "ml"
): number => {
  const conversionFactors: Record<string, number> = {
    "fl oz": 0.0295735, // 1 fl oz (US) = 0.0295735 liters
    gallon: 3.78541, // 1 gallon (US) = 3.78541 liters
    ml: 0.001, // 1 ml = 0.001 liters
  };
  const factor = conversionFactors[fromUnit];
  return value * factor;
};

export const convertToKg = (value: number, fromUnit: "lb" | "oz"): number => {
  const conversionFactors: Record<string, number> = {
    lb: 0.453592, // 1 lb (pound) = 0.453592 kg
    oz: 0.0283495, // 1 oz (ounce) = 0.0283495 kg
  };
  const factor = conversionFactors[fromUnit];
  return value * factor;
};

export const convertUnit = (value: number, unit: string): number => {
  if (unitToLiters.includes(unit)) {
    return convertToLiters(value, unit as "fl oz" | "gallon" | "ml");
  }
  if (unitToKg.includes(unit)) {
    return convertToKg(value, unit as "lb" | "oz");
  }
  return value;
};

export const convertUsdToEur = (value: number): number => {
  // 1 USD = 1.15 EUR
  return value * 1.15;
};
