const baseMeterUnits = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mi: 1609.344,
  ft: 0.3048,
  in: 0.0254,
};

function lengthConversion(quantity, originUnit, destinyUnit) {
  const factor = baseMeterUnits[originUnit];
  const meters = quantity * factor;

  const factorResult = baseMeterUnits[destinyUnit];
  const result = meters / factorResult;
  return result;
}

export { lengthConversion };
