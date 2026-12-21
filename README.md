# unit-converter

## CATEGORIES

This is a program that allows users to convert units in the following categories (it mixes metrics and imperial units):

- Length (m, km, cm, mi, ft, in)
- Weight (kg, g, lb, oz)
- Temperature (°C, °F, K)
- Currency (USD <-> MXN) at a fixed rate of 1 USD = 19.88 MXN

## MAIN MENU

The user will be shown a main menu that will allow them to choose between the different categories

UNIT CONVERTER
CATEGORIES AVAILABLE:

1 -> Length (m, km, cm, mi, ft, in)
2 -> Weight (kg, g, lb, oz)
3 -> Temperature (°C, °F, K)
4 -> Currency (USD <-> MXN) at a fixed rate of 1 USD = 19.88 MXN
5 -> Exit

Enter the number of the category:

## ERROR

If the user enters an invalid option they will be prompted with the following error message

"Error, invalid category"

## INPUT

Then they will be shown the menu again. Once they enter a valid option, they will be shown a menu with the category they selected, an example of a valid input and be prompted to enter the input, if the user enters an invalid input they will be shown the corresponding error message and be prompted to enter the input again. Decimal amounts are valid. For the temperature input, it will not be necessary to add °, just the unit in lowercase is valid.

UNIT CONVERTER
CATEGORY SELECTED: LENGTH
VALID INPUT (amount unit):1000 m, 100 km, 10 ft

ENTER YOUR INPUT:

## ERRORS AND MESSAGES DISPLAYED

- Not a well structured input: 1000m/1000 m abc -> "Error, invalid input format"
- Not a number in the amount: abc m -> "Error, not a valid amount"
- Negative numbers in amount outside the temperature category: -10 m, -20 usd -> "Error, not a valid amount"
- Temperatures below absolute zero, below the following themperatures (absolute 0 is valid): -273.15 c, 0 k, -459.67 f -> "Error, temperature below absolute 0"
- Not a valid unit: 1000 abc/(number)/(symbol)/etc -> "Error, not a valid unit"
- Uppercase letters on the units: 1000 M -> "Error, units must be in lowercase"

## CATEGORY MENU

Once the user enters a valid input, and depending on the category they are in, they will be shown the category menu, so they can choose which category they want to convert their input to

UNIT CONVERTER
CATEGORY SELECTED: LENGTH
INPUT: 1000 m

SELECT THE UNIT:
1 - m
2 - km
3 - cm
4 - mi
5 - ft
6 - in

## SAME UNIT

It won't be an error if the user chooses the same unit as the one in the input

## ERROR

If the user enters an invalid option they will be prompted with the following error message

"Error, invalid unit"

## RESULT

The user will select the unit, and be shown the result of the conversion

UNIT CONVERTER
CATEGORY SELECTED: LENGTH
INPUT: 1000 m
UNIT TO CONVERT TO: mi
RESULT: 0.621371 mi

## DECIMALS

The results will be calculated with up to 6 decimal numbers. Trailing zeros are removed

## CONTINUE OR FINISH EXECUTION

Then they will be redirected to the main menu, until the user presses exit there

## DONE WHEN

- All conversions have tests in Vitest, all the errors in the spec have their test.
- The README explains how to run the program
