export const unitToKg = ["lb", "oz"];
export const unitToLiters = ["fl oz", "gallon", "ml"];

export const convertToLiters = (
  value: number,
  fromUnit: "fl oz" | "gallon" | "ml"
): number => {
  const conversionFactors: Record<string, number> = {
    "fl oz": 0.0295735,
    gallon: 3.78541,
    ml: 0.001,
  };
  const factor = conversionFactors[fromUnit];
  return value * factor;
};

export const convertToKg = (value: number, fromUnit: "lb" | "oz"): number => {
  const conversionFactors: Record<string, number> = {
    lb: 0.453592,
    oz: 0.0283495,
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
  return value * 1.15;
};
