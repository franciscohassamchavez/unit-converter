const metersPerUnit = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mi: 1609.344,
  ft: 0.3048,
  in: 0.0254,
};

function convertLength(quantity, originUnit, targetUnit) {
  const factor = metersPerUnit[originUnit];
  const meters = quantity * factor;

  const factorResult = metersPerUnit[targetUnit];
  const result = meters / factorResult;
  return result;
}

export { convertLength };
