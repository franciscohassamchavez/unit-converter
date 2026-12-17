# unit-converter

## This is a program that allows users to convert units in the following categories (it mixes metrics and imperial units):

- Length (m, km, cm, mi, ft, in)
- Weight (kg, g, lb, oz)
- Temperature (°C, °F, K)
- Currency (USD <-> MXN) at a fixed rate of 1 USD = 19.88 MXN

## The user will be shown a main menu that will allow them to choose between the different categories

UNIT CONVERTER
CATEGORIES AVAILABLE:

1 -> Length (m, km, cm, mi, ft, in)
2 -> Weight (kg, g, lb, oz)
3 -> Temperature (°C, °F, K)
4 -> Currency (USD <-> MXN) at a fixed rate of 1 USD = 19.88 MXN
5 -> Exit

Enter the number of the category:

## If the user enters an invalid option they will be prompted with the following error message

"Error, invalid category"

## Then they will be shown the menu again. Once they enter a valid option, they will be shown a menu with the category they selected, an example of a valid input and be promted to enter the input, if the user enters an invalid input they will be shown the corresponding error message and be prompted to enter the input again

UNIT CONVERTER
CATEGORY SELECTED: LENGTH
VALID INPUT (amount unit):1000 m, 100 km, 10 ft

ENTER YOUT INPUT:

## Errors and messages displayed

- Not a well strucutred input: 1000m/1000 m abc -> "Error, invalid input format"
- Not a number in the amount: abc m -> "Error, not a valid amount"
- Not a valid unit: 1000 abc/(number)/(symbol)/etc -> "Error, not a valid unit"

## Once the user enters a valid input, and depending on the category they are in, they will be shown the category menu, so they can choose which category they want to convert their input to

CATEGORY CONVERTER
CATEGORY SELECTED: LENGTH
INPUT: (user's input)

SELECT THE UNIT:
1 - m
2 - km
3 - cm
4 - mi
5 - ft
6 - in
