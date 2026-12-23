const gramsPerUnit = {
  g: 1,
  kg: 1000,
  lb: 453.59237,
  oz: 28.349523125,
};

function convertWeight(quantity, originUnit, targetUnit) {
  // first convert to grams
  const factor = gramsPerUnit[originUnit];
  const grams = quantity * factor;

  // then convert grams to the target unit
  const factorResult = gramsPerUnit[targetUnit];
  const result = grams / factorResult;
  return result;
}

export { convertWeight };
