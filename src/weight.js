const baseGramUnits = {
  g: 1,
  kg: 1000,
  lb: 453.59237,
  oz: 28.349523125,
};

function weightConversion(quantity, originUnit, destinyUnit) {
  // first convert to grams
  const factor = baseGramUnits[originUnit];
  const grams = quantity * factor;

  // then convert grams to the destiny unit
  const factorResult = baseGramUnits[destinyUnit];
  const result = grams / factorResult;
  return result;
}

export { weightConversion };
