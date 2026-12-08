
# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React and CSS.

## Features

- Enter loan amount, annual interest rate and tenure.
- Calculate monthly EMI using the reducing balance method.
- Display total interest and total repayment.
- Input validation with error messages.
- Handle zero-interest loans.
- Responsive design for desktop and mobile.

## Technologies Used

- React
- JavaScript
- CSS
- Vite

## EMI Formula

EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)

Where:
- P = Principal loan amount
- r = Monthly interest rate in decimal
- n = Total number of monthly payments

Monthly interest rate = Annual interest rate / 1200

For zero-interest loans:

EMI = Principal / Total number of months

## Installation

1. Clone the repository.
2. Navigate to the project folder.
3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in the terminal.

## Calculation Method

The calculator uses the standard reducing balance method.
Interest is calculated on the outstanding principal balance.

This project was created as a sample development assignment.