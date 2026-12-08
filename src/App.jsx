
import { useState } from "react";
import LoanForm from "./components/LoanForm";
import LoanResults from "./components/LoanResults";
import "./App.css";

function App() {
  const [values, setValues] = useState({
    amount: "",
    interest: "",
    tenure: "",
  });

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors({});
    // setResult(null);
  };

  const calculateEMI = (e) => {
    e.preventDefault();

    const amount = Number(values.amount);
    const annualRate = Number(values.interest);
    const years = Number(values.tenure);

    const newErrors = {};

    if (!values.amount.trim() || !Number.isFinite(amount) || amount <= 0) {
      newErrors.amount = "Enter a valid loan amount.";
    }

    if (
      !values.interest.trim() ||
      !Number.isFinite(annualRate) ||
      annualRate < 0 ||
      annualRate > 100
    ) {
      newErrors.interest = "Enter an interest rate between 0 and 100%.";
    }

    if (
      !values.tenure.trim() ||
      !Number.isFinite(years) ||
      !Number.isInteger(years) ||
      years <= 0 ||
      years > 50
    ) {
      newErrors.tenure = "Enter a valid tenure between 1 and 50 years.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setResult(null);
      return;
    }

    const monthlyRate = annualRate / (12 * 100);
    const totalMonths = years * 12;

    let emi;

    if (monthlyRate === 0) {
      emi = amount / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);

      emi =
        (amount * monthlyRate * factor) /
        (factor - 1);
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - amount;

    setErrors({});

    setResult({
      principal: amount,
      emi,
      totalInterest,
      totalPayment,
      months: totalMonths,
    });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">₹</div>
          <span>EMI Calculator</span>
        </div>
        <span className="header-tag">Financial Planning Tool</span>
      </header>

      <main className="main-container">
        <section className="intro">
          <span className="eyebrow">LOAN PLANNING</span>
          <h1>Calculate your loan EMI</h1>
          <p>
            Plan your monthly payments and understand
            the total cost of your loan before you borrow.
          </p>
        </section>

        <div className="calculator-layout">
          <LoanForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={calculateEMI}
          />

          <LoanResults result={result} />
        </div>

        <footer className="footer">
          <p>
            Calculations are estimates based on the
            reducing balance method.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;