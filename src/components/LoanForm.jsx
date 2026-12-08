
function LoanForm({ values, errors, onChange, onSubmit }) {
  return (
    <section className="form-card">
      <div className="card-heading">
        <h2>Loan Details</h2>
        <p>Enter your loan information below.</p>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="amount">Loan Amount (₹)</label>

          <input
            id="amount"
            type="number"
            name="amount"
            placeholder="e.g. 500000"
            min="1"
            step="any"
            value={values.amount}
            onChange={onChange}
            aria-invalid={!!errors.amount}
          />

          {errors.amount && (
            <span className="error">{errors.amount}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="interest">
            Annual Interest Rate (%)
          </label>

          <input
            id="interest"
            type="number"
            name="interest"
            placeholder="e.g. 10"
            min="0"
            max="100"
            step="any"
            value={values.interest}
            onChange={onChange}
            aria-invalid={!!errors.interest}
          />

          {errors.interest && (
            <span className="error">{errors.interest}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="tenure">Loan Tenure (Years)</label>

          <input
            id="tenure"
            type="number"
            name="tenure"
            placeholder="e.g. 5"
            min="1"
            max="50"
            step="1"
            value={values.tenure}
            onChange={onChange}
            aria-invalid={!!errors.tenure}
          />

          {errors.tenure && (
            <span className="error">{errors.tenure}</span>
          )}
        </div>

        <button type="submit" className="calculate-btn">
          Calculate EMI
          <span>→</span>
        </button>
      </form>

      <p className="form-note">
        Your calculations are based on a standard
        reducing balance loan.
      </p>
    </section>
  );
}

export default LoanForm;