import { useState } from "react";
import axios from "axios";
import "./App.css";


function App() {
  const [showForm, setShowForm] = useState(false);
  const [results, setResults] = useState(null);

  const handleSimulationComplete = (data) => {
    setResults(data);
    setShowForm(false);
  };

  const handleBack = () => {
    setResults(null);
    setShowForm(false);
  };

  return (
    <div className="app">

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="navbar">
        <div className="logo">
          Future<span>Wise</span>
        </div>

        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </div>

        <button
          className="nav-button"
          onClick={() => {
            setResults(null);
            setShowForm(true);
          }}
        >
          Start Simulation
        </button>
      </nav>


      {/* =====================================================
          RESULTS
      ====================================================== */}

      {results ? (

        <ResultsPage
          results={results}
          onBack={() => setResults(null)}
        />

      ) : !showForm ? (

        /* ===================================================
           HOME PAGE
        ==================================================== */

        <main>

          <section className="hero">

            <div className="hero-content">

              <div className="badge">
                ✦ Personal Decision Intelligence
              </div>

              <h1>
                Don't guess your future.
                <br />
                <span>Simulate it.</span>
              </h1>

              <p>
                FutureWise helps you understand the financial impact of
                important decisions by comparing multiple possible futures.
              </p>

              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                Simulate My Future <span>→</span>
              </button>

              <div className="trust">

                <div>
                  <strong>3</strong>
                  <small>Future scenarios</small>
                </div>

                <div>
                  <strong>5</strong>
                  <small>Year projection</small>
                </div>

                <div>
                  <strong>AI</strong>
                  <small>Personalized insight</small>
                </div>

              </div>

            </div>


            <div className="hero-card">

              <div className="card-header">
                <span>YOUR FUTURE</span>
                <span className="live">● LIVE SIMULATION</span>
              </div>

              <div className="future-title">

                <span>🚗</span>

                <div>
                  <h3>Buying a Car</h3>
                  <p>5-year financial outlook</p>
                </div>

              </div>

              <div className="scenario-preview">

                <div className="scenario best">
                  <span>BEST CASE</span>
                  <strong>₹12.4K</strong>
                  <small>monthly impact</small>
                </div>

                <div className="scenario realistic">
                  <span>REALISTIC</span>
                  <strong>₹15.8K</strong>
                  <small>monthly impact</small>
                </div>

                <div className="scenario worst">
                  <span>WORST CASE</span>
                  <strong>₹19.2K</strong>
                  <small>monthly impact</small>
                </div>

              </div>

              <div className="mini-chart">
                <div style={{ height: "35%" }}></div>
                <div style={{ height: "48%" }}></div>
                <div style={{ height: "42%" }}></div>
                <div style={{ height: "62%" }}></div>
                <div style={{ height: "55%" }}></div>
                <div style={{ height: "76%" }}></div>
                <div style={{ height: "70%" }}></div>
                <div style={{ height: "88%" }}></div>
              </div>

              <div className="ai-preview">

                <span>✦</span>

                <p>
                  <strong>FutureWise AI</strong>
                  <br />
                  Your realistic scenario looks manageable with your current
                  financial position.
                </p>

              </div>

            </div>

          </section>


          {/* =================================================
              HOW IT WORKS
          ================================================== */}

          <section className="how" id="how">

            <p className="section-label">
              HOW IT WORKS
            </p>

            <h2>
              See your decision from every angle.
            </h2>

            <div className="steps">

              <div>
                <span>01</span>

                <h3>
                  Tell us about you
                </h3>

                <p>
                  Enter your income, savings, expenses and the decision
                  you're considering.
                </p>
              </div>

              <div>
                <span>02</span>

                <h3>
                  Simulate the future
                </h3>

                <p>
                  Our financial engine calculates multiple possible outcomes
                  using real numbers.
                </p>
              </div>

              <div>
                <span>03</span>

                <h3>
                  Make a smarter choice
                </h3>

                <p>
                  Compare scenarios and get an AI-powered explanation
                  tailored to your priorities.
                </p>
              </div>

            </div>

          </section>

        </main>

      ) : (

        /* ===================================================
           FORM
        ==================================================== */

        <SimulationForm
          onBack={() => setShowForm(false)}
          onSuccess={handleSimulationComplete}
        />

      )}

    </div>
  );
}


/* ============================================================
   SIMULATION FORM
============================================================ */

function SimulationForm({ onBack, onSuccess }) {

  const [form, setForm] = useState({
    income: "",
    savings: "",
    expenses: "",
    carPrice: "",
    tenure: "5",
    priority: "save",
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (loading) {
      return;
    }


    const income = Number(form.income);
    const savings = Number(form.savings);
    const expenses = Number(form.expenses);
    const carPrice = Number(form.carPrice);
    const tenure = Number(form.tenure);


    /* ========================================================
       BASIC FRONTEND VALIDATION
    ======================================================== */

    if (
      !income ||
      income <= 0 ||
      savings < 0 ||
      expenses < 0 ||
      !carPrice ||
      carPrice <= 0
    ) {

      alert("Please enter valid financial details.");

      return;
    }


    setLoading(true);


    try {

      console.log("Sending data to backend...");


      const requestData = {

        income: income,

        savings: savings,

        monthly_expense: expenses,

        car_price: carPrice,

        loan_tenure_years: tenure,

        interest_rate: 9,

        inflation_rate: 6,

        annual_km: 12000,

        fuel_price_per_litre: 100,

        mileage_km_per_litre: 15,

        annual_insurance: 30000,

        annual_maintenance: 25000,

      };


      console.log(
        "Request:",
        requestData
      );


      /* ======================================================
         BACKEND REQUEST
      ======================================================= */

      const response = await axios.post(
        "http://127.0.0.1:8000/simulate",
        requestData,
        {
          headers: {
            "Content-Type": "application/json",
          },

          timeout: 15000,
        }
      );


      console.log(
        "Backend response:",
        response.data
      );


      /* ======================================================
         SEND RESULTS TO APP
      ======================================================= */

      onSuccess(response.data);


    } catch (error) {

      console.error(
        "Simulation failed:",
        error
      );


      /* ======================================================
         SERVER RESPONSE ERROR
      ======================================================= */

      if (error.response) {

        console.error(
          "Status:",
          error.response.status
        );

        console.error(
          "Backend response:",
          error.response.data
        );


        const detail =
          error.response.data?.detail ||
          "Backend returned an error.";


        alert(
          `Simulation failed (${error.response.status}): ${detail}`
        );

      }

      /* ======================================================
         REQUEST WAS SENT BUT NO RESPONSE
      ======================================================= */

      else if (error.request) {

        alert(
          "The frontend could not receive a response from the backend.\n\n" +
          "Make sure FastAPI is running at:\n" +
          "http://127.0.0.1:8000"
        );

      }

      /* ======================================================
         OTHER ERROR
      ======================================================= */

      else {

        alert(
          `Error: ${error.message}`
        );

      }

    } finally {

      setLoading(false);

    }

  };


  return (

    <main className="form-page">

      <button
        className="back-button"
        onClick={onBack}
        type="button"
      >
        ← Back
      </button>


      <div className="form-container">

        <div className="form-intro">

          <div className="badge">
            ✦ FUTUREWISE SIMULATOR
          </div>

          <h1>
            Let's understand your
            <span> financial future.</span>
          </h1>

          <p>
            Enter a few details and we'll simulate how buying a car
            could affect your finances over the next five years.
          </p>

        </div>


        <form
          onSubmit={handleSubmit}
          className="finance-form"
        >

          <div className="input-grid">


            {/* ==================================================
                INCOME
            =================================================== */}

            <div className="input-group">

              <label>
                Monthly Income
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="income"
                  placeholder="60,000"
                  value={form.income}
                  onChange={handleChange}
                  min="1"
                  required
                />

              </div>

            </div>


            {/* ==================================================
                SAVINGS
            =================================================== */}

            <div className="input-group">

              <label>
                Current Savings
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="savings"
                  placeholder="2,00,000"
                  value={form.savings}
                  onChange={handleChange}
                  min="0"
                  required
                />

              </div>

            </div>


            {/* ==================================================
                EXPENSES
            =================================================== */}

            <div className="input-group">

              <label>
                Monthly Expenses
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="expenses"
                  placeholder="25,000"
                  value={form.expenses}
                  onChange={handleChange}
                  min="0"
                  required
                />

              </div>

            </div>


            {/* ==================================================
                CAR PRICE
            =================================================== */}

            <div className="input-group">

              <label>
                Car Price
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="carPrice"
                  placeholder="8,00,000"
                  value={form.carPrice}
                  onChange={handleChange}
                  min="1"
                  required
                />

              </div>

            </div>

          </div>


          {/* ====================================================
              LOAN TENURE
          ===================================================== */}

          <div className="input-group">

            <label>
              Loan Tenure
            </label>

            <div className="tenure-options">

              {["3", "5", "7"].map((year) => (

                <button
                  type="button"
                  key={year}
                  className={
                    form.tenure === year
                      ? "selected"
                      : ""
                  }
                  onClick={() =>
                    setForm({
                      ...form,
                      tenure: year,
                    })
                  }
                >
                  {year} Years
                </button>

              ))}

            </div>

          </div>


          {/* ====================================================
              PRIORITY
          ===================================================== */}

          <div className="priority">

            <label>
              What matters most to you?
            </label>

            <div className="priority-options">

              <label>

                <input
                  type="radio"
                  name="priority"
                  value="save"
                  checked={form.priority === "save"}
                  onChange={handleChange}
                />

                <span>
                  💰 Save more money
                </span>

              </label>


              <label>

                <input
                  type="radio"
                  name="priority"
                  value="car"
                  checked={form.priority === "car"}
                  onChange={handleChange}
                />

                <span>
                  🚗 Own the car sooner
                </span>

              </label>


              <label>

                <input
                  type="radio"
                  name="priority"
                  value="balance"
                  checked={form.priority === "balance"}
                  onChange={handleChange}
                />

                <span>
                  ⚖️ Balance both
                </span>

              </label>

            </div>

          </div>


          {/* ====================================================
              SUBMIT
          ===================================================== */}

          <button
            type="submit"
            className="simulate-button"
            disabled={loading}
          >

            {loading
              ? "Simulating Your Future..."
              : "Simulate My Future →"
            }

          </button>

        </form>

      </div>

    </main>

  );
}


/* ============================================================
   RESULTS PAGE
============================================================ */

function ResultsPage({ results, onBack }) {

  const scenarios = results?.scenarios || {};

  const scenarioList = [
    {
      key: "best_case",
      title: "Best Case",
      className: "best",
    },
    {
      key: "realistic_case",
      title: "Realistic Case",
      className: "realistic",
    },
    {
      key: "worst_case",
      title: "Worst Case",
      className: "worst",
    },
  ];


  const formatMoney = (value) => {

    if (
      value === undefined ||
      value === null ||
      Number.isNaN(Number(value))
    ) {
      return "₹0";
    }

    return `₹${Number(value).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;

  };


  return (

    <main className="form-page">

      <div className="form-container">

        <button
          className="back-button"
          onClick={onBack}
        >
          ← New Simulation
        </button>


        {/* ==================================================
            RECOMMENDATION
        =================================================== */}

        <div className="form-intro">

          <div className="badge">
            ✦ FUTUREWISE AI RESULT
          </div>

          <h1>
            Your simulated
            <span> financial future.</span>
          </h1>

          <p>
            Based on the information you provided, FutureWise
            compared multiple possible outcomes.
          </p>

        </div>


        {/* ==================================================
            RECOMMENDATION CARD
        =================================================== */}

        <div
          style={{
            padding: "28px",
            marginBottom: "30px",
            borderRadius: "18px",
            background: "#eaf5ef",
            border: "1px solid #cce5d6",
          }}
        >

          <h2>
            ✦ Recommendation
          </h2>

          <h3>
            {results.recommendation}
          </h3>

          <p>
            {results.recommendation_reason}
          </p>

        </div>


        {/* ==================================================
            SCENARIOS
        =================================================== */}

        <div>

          <h2 style={{ marginBottom: "20px" }}>
            Compare Your Futures
          </h2>


          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >

            {scenarioList.map((item) => {

              const scenario =
                scenarios[item.key];


              if (!scenario) {
                return null;
              }


              return (

                <div
                  key={item.key}
                  className={`scenario ${item.className}`}
                  style={{
                    padding: "24px",
                    borderRadius: "18px",
                    background: "#ffffff",
                    border: "1px solid #dfe7e2",
                  }}
                >

                  <span>
                    {item.title.toUpperCase()}
                  </span>

                  <h3>
                    {formatMoney(
                      scenario.emi
                    )}
                  </h3>

                  <p>
                    Monthly EMI
                  </p>


                  <hr />


                  <p>
                    <strong>
                      Total repayment:
                    </strong>
                    <br />
                    {formatMoney(
                      scenario.total_loan_repayment
                    )}
                  </p>


                  <p>
                    <strong>
                      Total interest:
                    </strong>
                    <br />
                    {formatMoney(
                      scenario.total_interest
                    )}
                  </p>


                  <p>
                    <strong>
                      5-year cost:
                    </strong>
                    <br />
                    {formatMoney(
                      scenario.five_year_total_cost
                    )}
                  </p>


                  <p>
                    <strong>
                      Risk score:
                    </strong>
                    <br />
                    {Number(
                      scenario.risk_score || 0
                    ).toFixed(1)}
                    / 100
                  </p>


                  <p>
                    <strong>
                      Affordability:
                    </strong>
                    <br />
                    {Number(
                      scenario.affordability_ratio || 0
                    ).toFixed(1)}
                    %
                  </p>

                </div>

              );

            })}

          </div>

        </div>


        {/* ==================================================
            YEARLY PROJECTION
        =================================================== */}

        {scenarios.realistic_case?.yearly_projection && (

          <div
            style={{
              marginTop: "40px",
            }}
          >

            <h2>
              5-Year Realistic Projection
            </h2>


            <div
              style={{
                overflowX: "auto",
                marginTop: "20px",
              }}
            >

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  background: "#ffffff",
                }}
              >

                <thead>

                  <tr>

                    <th
                      style={{
                        padding: "14px",
                        textAlign: "left",
                      }}
                    >
                      Year
                    </th>

                    <th
                      style={{
                        padding: "14px",
                        textAlign: "left",
                      }}
                    >
                      Monthly Expense
                    </th>

                    <th
                      style={{
                        padding: "14px",
                        textAlign: "left",
                      }}
                    >
                      Fuel
                    </th>

                    <th
                      style={{
                        padding: "14px",
                        textAlign: "left",
                      }}
                    >
                      EMI
                    </th>

                    <th
                      style={{
                        padding: "14px",
                        textAlign: "left",
                      }}
                    >
                      Projected Savings
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {scenarios.realistic_case.yearly_projection.map(
                    (year) => (

                      <tr key={year.year}>

                        <td
                          style={{
                            padding: "14px",
                          }}
                        >
                          Year {year.year}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                          }}
                        >
                          {formatMoney(
                            year.monthly_expense
                          )}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                          }}
                        >
                          {formatMoney(
                            year.annual_fuel
                          )}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                          }}
                        >
                          {formatMoney(
                            year.annual_emi
                          )}
                        </td>

                        <td
                          style={{
                            padding: "14px",
                          }}
                        >
                          {formatMoney(
                            year.projected_savings
                          )}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}


        {/* ==================================================
            ASSUMPTIONS
        =================================================== */}

        {results.assumptions && (

          <div
            style={{
              marginTop: "40px",
            }}
          >

            <h2>
              Simulation Assumptions
            </h2>

            <p>
              Interest rate:{" "}
              {results.assumptions.interest_rate ?? 9}%
            </p>

            <p>
              Inflation rate:{" "}
              {results.assumptions.inflation_rate ?? 6}%
            </p>

            <p>
              Annual distance:{" "}
              {results.assumptions.annual_km ?? 12000} km
            </p>

          </div>

        )}


        {/* ==================================================
            NEW SIMULATION
        =================================================== */}

        <button
          className="simulate-button"
          style={{
            marginTop: "35px",
          }}
          onClick={() => {
            onBack();
          }}
        >
          Run Another Simulation →
        </button>

      </div>

    </main>

  );
}


export default App;