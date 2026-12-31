export type CalculationInput = {
  roofArea: number;
  rainfall: number;
  runoffCoefficient: number;
  systemLossFraction: number;
};

export function calculateRainwater(input: CalculationInput): number | null {
  const values = Object.values(input);
  if (
    values.some((value) => !Number.isFinite(value) || value < 0) ||
    input.roofArea <= 0 ||
    input.rainfall <= 0 ||
    input.runoffCoefficient <= 0 ||
    input.runoffCoefficient > 1 ||
    input.systemLossFraction >= 1
  ) {
    return null;
  }

  return input.roofArea * input.rainfall * input.runoffCoefficient * (1 - input.systemLossFraction);
}
