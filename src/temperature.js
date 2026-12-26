const temperatures = {
  fc: (f) => (f - 32) / 1.8,
  cf: (c) => c * 1.8 + 32,
  cc: (c) => c,
  kc: (k) => k - 273.15,
  ck: (c) => c + 273.15,
};

function convertTemperature(quantity, originUnit, targetUnit) {
  // Create the string to search for the conversion function to celsius
  const conversionTermCelcius = originUnit + 'c';
  const celcius = temperatures[conversionTermCelcius](quantity);

  // Create the string to search for the conversion function to desired unit
  const conversionTermResult = 'c' + targetUnit;
  const result = temperatures[conversionTermResult](celcius);
  return result;
}

export { convertTemperature };
