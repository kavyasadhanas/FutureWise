import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CareerChange.css";

function CareerChange() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentSalary: "",
    currentExpenses: "",
    currentSavings: "",
    trainingCost: "",
    incomeGap: "",
    expectedSalary: "",
    salaryGrowth: "",
    transitionMonths: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Career Change Data:", formData);

    navigate("/dashboard", {
      state: {
        decision: "Career Change",

        data: {
          score: 74,
          risk: "Moderate",

          recommendation:
            "Career change has good long-term potential",

          reason:
            "The transition may create short-term financial pressure, but the projected income growth can improve your long-term financial outlook.",

          best: {
            savings: "₹21.4L",
            roi: "156%",
            risk: "Low",
          },

          realistic: {
            savings: "₹14.1L",
            roi: "119%",
            risk: "Moderate",
          },

          stress: {
            savings: "₹5.2L",
            roi: "73%",
            risk: "High",
          },
        },
      },
    });
  };

  return (
    <div className="career-page">
      <div className="career-container">

        {/* =========================
            HEADER
        ========================== */}

        <div className="career-header">

          <span className="career-icon">
            💼
          </span>

          <h1>
            Career Change
          </h1>

          <p>
            Understand the financial impact of changing
            your career before taking the leap.
          </p>

        </div>


        {/* =========================
            FORM
        ========================== */}

        <form onSubmit={handleSubmit}>

          {/* CURRENT FINANCIAL SITUATION */}

          <section className="career-section">

            <h2>
              💰 Current Financial Situation
            </h2>

            <div className="career-grid">

              <div className="career-input-group">

                <label>
                  Current Annual Salary
                </label>

                <input
                  type="number"
                  name="currentSalary"
                  min="0"
                  placeholder="₹"
                  value={formData.currentSalary}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="career-input-group">

                <label>
                  Monthly Expenses
                </label>

                <input
                  type="number"
                  name="currentExpenses"
                  min="0"
                  placeholder="₹"
                  value={formData.currentExpenses}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="career-input-group">

                <label>
                  Current Savings
                </label>

                <input
                  type="number"
                  name="currentSavings"
                  min="0"
                  placeholder="₹"
                  value={formData.currentSavings}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

          </section>


          {/* =========================
              CAREER TRANSITION
          ========================== */}

          <section className="career-section">

            <h2>
              🔄 Career Transition
            </h2>

            <div className="career-grid">

              <div className="career-input-group">

                <label>
                  Training / Upskilling Cost
                </label>

                <input
                  type="number"
                  name="trainingCost"
                  min="0"
                  placeholder="₹"
                  value={formData.trainingCost}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="career-input-group">

                <label>
                  Expected Income Gap
                </label>

                <input
                  type="number"
                  name="incomeGap"
                  min="0"
                  placeholder="Months"
                  value={formData.incomeGap}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="career-input-group">

                <label>
                  Transition Period
                </label>

                <input
                  type="number"
                  name="transitionMonths"
                  min="0"
                  placeholder="Months"
                  value={formData.transitionMonths}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

          </section>


          {/* =========================
              FUTURE CAREER
          ========================== */}

          <section className="career-section">

            <h2>
              🚀 Future Career
            </h2>

            <div className="career-grid">

              <div className="career-input-group">

                <label>
                  Expected New Annual Salary
                </label>

                <input
                  type="number"
                  name="expectedSalary"
                  min="0"
                  placeholder="₹"
                  value={formData.expectedSalary}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="career-input-group">

                <label>
                  Expected Salary Growth (%)
                </label>

                <input
                  type="number"
                  name="salaryGrowth"
                  min="0"
                  step="0.1"
                  placeholder="e.g. 8"
                  value={formData.salaryGrowth}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

          </section>


          {/* =========================
              SUBMIT
          ========================== */}

          <button
            className="career-analyze-btn"
            type="submit"
          >
            Analyze My Career Future →
          </button>

        </form>

      </div>
    </div>
  );
}

export default CareerChange;