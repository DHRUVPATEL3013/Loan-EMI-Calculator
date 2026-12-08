
function LoanResults({ result }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  if (!result) {
    return (
      <section className="result-card empty-result">
        <div className="result-icon">₹</div>
        <h2>Your EMI results will appear here</h2>
        <p>
          Enter your loan details and click
          Calculate EMI to see your repayment summary.
        </p>
      </section>
    );
  }

  const principalPercentage =
    (result.principal / result.totalPayment) * 100;

  const interestPercentage =
    (result.totalInterest / result.totalPayment) * 100;

  return (
    <section className="result-card">
      <div className="card-heading">
        <span className="result-label">YOUR MONTHLY PAYMENT</span>

        <div className="emi-amount">
          {formatCurrency(result.emi)}
        </div>

        <p>Estimated monthly EMI</p>
      </div>

      <div className="result-divider"></div>

      <div className="summary">
        <div className="summary-row">
          <span>Principal Amount</span>
          <strong>{formatCurrency(result.principal)}</strong>
        </div>

        <div className="summary-row">
          <span>Total Interest</span>
          <strong>{formatCurrency(result.totalInterest)}</strong>
        </div>

        <div className="summary-row total-row">
          <span>Total Repayment</span>
          <strong>{formatCurrency(result.totalPayment)}</strong>
        </div>

        <div className="summary-row">
          <span>Number of Payments</span>
          <strong>{result.months} months</strong>
        </div>
      </div>

      <div className="breakdown">
        <h3>Repayment Breakdown</h3>

        <div className="progress-bar">
          <div
            className="principal-bar"
            style={{ width: `${principalPercentage}%` }}
          ></div>

          <div
            className="interest-bar"
            style={{ width: `${interestPercentage}%` }}
          ></div>
        </div>

        <div className="legend">
          <div>
            <span className="legend-dot principal-dot"></span>
            <span>Principal</span>
            <strong>{principalPercentage.toFixed(1)}%</strong>
          </div>

          <div>
            <span className="legend-dot interest-dot"></span>
            <span>Interest</span>
            <strong>{interestPercentage.toFixed(1)}%</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LoanResults;