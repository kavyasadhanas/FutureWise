import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudyAbroad.css";

function StudyAbroad() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    country: "",
    tuition: "",
    livingCost: "",
    savings: "",
    loan: "",
    interestRate: "",
    loanTenure: "",
    expectedSalary: "",
    jobSearchMonths: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

   const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Study Abroad Data:", formData);

  navigate("/dashboard", {
    state: {
      decision: "Study Abroad",
      data: {
        score: 78,
        risk: "Moderate",
        recommendation:
          "Study abroad appears financially manageable",
        reason:
          "Your expected income and long-term financial outlook can support the investment under realistic assumptions.",
        best: {
          savings: "₹18.5L",
          roi: "142%",
          risk: "Low",
        },
        realistic: {
          savings: "₹12.2L",
          roi: "108%",
          risk: "Moderate",
        },
        stress: {
          savings: "₹4.8L",
          roi: "71%",
          risk: "High",
        },
      },
    },
  });
};

  return (
    <div className="study-page">
      <div className="study-container">
        <div className="study-header">
          <span className="study-icon">🎓</span>
          <h1>Study Abroad</h1>
          <p>
            Understand the financial impact of studying abroad before making
            your decision.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <section className="form-section">
            <h2>🌍 Education Details</h2>

            <div className="form-grid">
              <div className="input-group">
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  placeholder="e.g. Germany"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Tuition Fee</label>
                <input
                  type="number"
                  name="tuition"
                  placeholder="₹"
                  value={formData.tuition}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Annual Living Cost</label>
                <input
                  type="number"
                  name="livingCost"
                  placeholder="₹"
                  value={formData.livingCost}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Current Savings</label>
                <input
                  type="number"
                  name="savings"
                  placeholder="₹"
                  value={formData.savings}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>💰 Education Loan</h2>

            <div className="form-grid">
              <div className="input-group">
                <label>Loan Amount</label>
                <input
                  type="number"
                  name="loan"
                  placeholder="₹"
                  value={formData.loan}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  name="interestRate"
                  placeholder="e.g. 8.5"
                  value={formData.interestRate}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Loan Tenure (Years)</label>
                <input
                  type="number"
                  name="loanTenure"
                  placeholder="e.g. 7"
                  value={formData.loanTenure}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>💼 Career Outlook</h2>

            <div className="form-grid">
              <div className="input-group">
                <label>Expected Annual Salary</label>
                <input
                  type="number"
                  name="expectedSalary"
                  placeholder="₹"
                  value={formData.expectedSalary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Expected Job Search Period</label>
                <input
                  type="number"
                  name="jobSearchMonths"
                  placeholder="Months"
                  value={formData.jobSearchMonths}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          <button className="analyze-btn" type="submit">
            Analyze My Future →
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudyAbroad;