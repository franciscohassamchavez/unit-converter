const mxnPerUnit = {
  mxn: 1,
  usd: 19.88,
};

function convertCurrency(quantity, originUnit, targetUnit) {
  const factor = mxnPerUnit[originUnit];
  const mxn = quantity * factor;

  const factorResult = mxnPerUnit[targetUnit];
  const result = mxn / factorResult;
  return result;
}

export { convertCurrency };
