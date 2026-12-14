#  Loan EMI Calculator

A clean, responsive React component for calculating Equated Monthly Instalments (EMI), total interest payable, and total repayment amount for small loans.

## Features

- **Instant EMI Calculation:** Computes monthly EMI, total interest, and total payment based on loan amount, annual interest rate, and tenure in months.
- **Input Validation:** Ensures loan amount and tenure are positive numbers, checks for valid interest rates (0%–100%), and displays clear inline error messages.
- **Zero-Interest Support:** Handles `0%` interest rate inputs cleanly without division-by-zero errors.
- **Reset Functionality:** Quickly clears all inputs, validation errors, and calculated results.
- **Responsive UI:** Built with Tailwind CSS for a clean layout across desktop and mobile screens.

## EMI Formula Used

```js
EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
```

Where:
- **P** = Principal loan amount (INR)
- **R** = Monthly interest rate (`Annual Rate / 12 / 100`)
- **N** = Loan tenure in months

*(Note: When `R = 0`, `EMI = P / N`)*

## Tech Stack

- **React** (Functional Components & `useState` Hook)
- **Tailwind CSS**
- **Vite**

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/durpatbalayar2/React_EMI_Calculator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
