import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Home from "./pages/Home.jsx";
import StudyAbroad from "./pages/StudyAbroad.jsx";
import CareerChange from "./pages/CareerChange.jsx";
import "./App.css";
import DecisionDashboard from "./pages/DecisionDashboard.jsx";

const API_URL = "http://127.0.0.1:8000";


/* =========================================================
   HELPERS
========================================================= */

function formatMoney(value) {
  if (
    value === undefined ||
    value === null ||
    Number.isNaN(Number(value))
  ) {
    return "—";
  }

  return `₹${Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}


function formatPercent(value) {
  if (
    value === undefined ||
    value === null ||
    Number.isNaN(Number(value))
  ) {
    return "—";
  }

  return `${Number(value).toFixed(1)}%`;
}


/* =========================================================
   CAR SIMULATION
========================================================= */

function CarSimulation() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    income: 60000,
    savings: 30000,
    monthly_expense: 20000,
    car_price: 800000,
    loan_tenure_years: 5,
    interest_rate: 9,
    inflation_rate: 6,
    annual_km: 12000,
    fuel_price_per_litre: 100,
    mileage_km_per_litre: 15,
    annual_insurance: 30000,
    annual_maintenance: 25000,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value === "" ? "" : Number(value),
    }));
  };


  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const requestData = {
      income: Number(form.income),
      savings: Number(form.savings),
      monthly_expense: Number(form.monthly_expense),
      car_price: Number(form.car_price),
      loan_tenure_years: Number(form.loan_tenure_years),

      interest_rate: Number(form.interest_rate),
      inflation_rate: Number(form.inflation_rate),

      annual_km: Number(form.annual_km),
      fuel_price_per_litre: Number(
        form.fuel_price_per_litre
      ),
      mileage_km_per_litre: Number(
        form.mileage_km_per_litre
      ),

      annual_insurance: Number(
        form.annual_insurance
      ),
      annual_maintenance: Number(
        form.annual_maintenance
      ),
    };

    try {
      const response = await fetch(
        `${API_URL}/simulate`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(requestData),
        }
      );

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText
          ? JSON.parse(responseText)
          : {};
      } catch {
        data = {};
      }

      if (!response.ok) {
        const message =
          data?.detail ||
          data?.message ||
          `Backend returned ${response.status}`;

        throw new Error(message);
      }

      setResult(data);

      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });

    } catch (err) {
      console.error("Simulation error:", err);

      if (
        err.message.includes("Failed to fetch")
      ) {
        setError(
          "Cannot connect to FastAPI. Make sure the backend is running at http://127.0.0.1:8000"
        );
      } else {
        setError(
          `Simulation failed: ${err.message}`
        );
      }

    } finally {
      setLoading(false);
    }
  };


  const scenarios = result?.scenarios
    ? Object.entries(result.scenarios)
    : [];


  return (
    <div className="app">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <header className="navbar">

        <button
          className="logo"
          onClick={() => navigate("/")}
        >
          Future<span>Wise</span>
        </button>

        <div className="nav-subtitle">
          Personal Decision Intelligence
        </div>

      </header>


      {/* =================================================
          HERO
      ================================================= */}

      <section className="hero">

        <div className="hero-badge">
          ✦ FUTUREWISE CAR SIMULATOR
        </div>

        <h1>
          Let's understand your
          <span> financial future.</span>
        </h1>

        <p>
          Enter your financial details and FutureWise
          will simulate how buying a car could affect
          your finances over five years.
        </p>

      </section>


      {/* =================================================
          FORM
      ================================================= */}

      <main className="main-container">

        <form
          onSubmit={handleSubmit}
          className="simulation-card"
        >

          <div className="form-grid">

            {/* INCOME */}

            <div className="field">

              <label>
                Monthly Income
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="income"
                  min="1"
                  value={form.income}
                  onChange={handleChange}
                />

              </div>

            </div>


            {/* SAVINGS */}

            <div className="field">

              <label>
                Current Savings
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="savings"
                  min="0"
                  value={form.savings}
                  onChange={handleChange}
                />

              </div>

            </div>


            {/* EXPENSE */}

            <div className="field">

              <label>
                Monthly Expenses
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="monthly_expense"
                  min="0"
                  value={form.monthly_expense}
                  onChange={handleChange}
                />

              </div>

            </div>


            {/* CAR PRICE */}

            <div className="field">

              <label>
                Car Price
              </label>

              <div className="input-wrapper">

                <span>₹</span>

                <input
                  type="number"
                  name="car_price"
                  min="1"
                  value={form.car_price}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>


          {/* =================================================
              TENURE
          ================================================= */}

          <div className="section">

            <label className="section-title">
              Loan Tenure
            </label>

            <div className="tenure-options">

              {[3, 5, 7].map((years) => (

                <button
                  key={years}
                  type="button"
                  className={
                    form.loan_tenure_years === years
                      ? "tenure active"
                      : "tenure"
                  }
                  onClick={() =>
                    setForm((previous) => ({
                      ...previous,
                      loan_tenure_years: years,
                    }))
                  }
                >
                  {years} Years
                </button>

              ))}

            </div>

          </div>


          {/* =================================================
              ADVANCED
          ================================================= */}

          <details className="advanced">

            <summary>
              Advanced assumptions
            </summary>

            <div className="advanced-grid">

              <div className="field">

                <label>
                  Interest Rate (%)
                </label>

                <input
                  className="normal-input"
                  type="number"
                  step="0.1"
                  name="interest_rate"
                  value={form.interest_rate}
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Inflation Rate (%)
                </label>

                <input
                  className="normal-input"
                  type="number"
                  step="0.1"
                  name="inflation_rate"
                  value={form.inflation_rate}
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Annual Driving (km)
                </label>

                <input
                  className="normal-input"
                  type="number"
                  name="annual_km"
                  value={form.annual_km}
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Fuel Price / Litre
                </label>

                <input
                  className="normal-input"
                  type="number"
                  name="fuel_price_per_litre"
                  value={
                    form.fuel_price_per_litre
                  }
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Mileage (km/L)
                </label>

                <input
                  className="normal-input"
                  type="number"
                  step="0.1"
                  name="mileage_km_per_litre"
                  value={
                    form.mileage_km_per_litre
                  }
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Annual Insurance
                </label>

                <input
                  className="normal-input"
                  type="number"
                  name="annual_insurance"
                  value={
                    form.annual_insurance
                  }
                  onChange={handleChange}
                />

              </div>


              <div className="field">

                <label>
                  Annual Maintenance
                </label>

                <input
                  className="normal-input"
                  type="number"
                  name="annual_maintenance"
                  value={
                    form.annual_maintenance
                  }
                  onChange={handleChange}
                />

              </div>

            </div>

          </details>


          {/* =================================================
              SUBMIT
          ================================================= */}

          <button
            className="simulate-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Simulating Your Future..."
              : "Simulate My Future →"}
          </button>


          {/* ERROR */}

          {error && (

            <div className="error-box">

              <strong>
                Simulation error
              </strong>

              <p>
                {error}
              </p>

            </div>

          )}

        </form>


        {/* =================================================
            RESULTS
        ================================================= */}

        {result && (

          <section className="results-section">

            <div className="result-badge">
              ✦ FUTUREWISE AI RESULT
            </div>


            <h2>
              Your simulated
              <span> financial future.</span>
            </h2>


            <p className="result-description">
              FutureWise compared possible financial
              outcomes based on your assumptions.
            </p>


            {/* RECOMMENDATION */}

            <div className="recommendation-card">

              <div className="recommendation-label">
                ✦ RECOMMENDATION
              </div>

              <h3>
                {result.recommendation ||
                  "Your simulation is ready"}
              </h3>

              <p>
                {result.recommendation_reason ||
                  "Review the scenarios below to understand your possible financial outcomes."}
              </p>

            </div>


            {/* SCENARIOS */}

            {scenarios.length > 0 && (

              <>

                <div className="comparison-heading">

                  <h3>
                    Compare Your Futures
                  </h3>

                  <p>
                    See how your financial position
                    could change under different
                    assumptions.
                  </p>

                </div>


                <div className="scenario-grid">

                  {scenarios.map(
                    ([key, scenario]) => (

                      <div
                        className={`scenario-card ${key}`}
                        key={key}
                      >

                        <div className="scenario-label">
                          {scenario.name || key}
                        </div>

                        <h4>
                          {scenario.description}
                        </h4>


                        <div className="metric">

                          <span>
                            5-Year Total Cost
                          </span>

                          <strong>
                            {formatMoney(
                              scenario.five_year_total_cost
                            )}
                          </strong>

                        </div>


                        <div className="metric">

                          <span>
                            Monthly EMI
                          </span>

                          <strong>
                            {formatMoney(
                              scenario.emi
                            )}
                          </strong>

                        </div>


                        <div className="metric">

                          <span>
                            Loan Repayment
                          </span>

                          <strong>
                            {formatMoney(
                              scenario.total_loan_repayment
                            )}
                          </strong>

                        </div>


                        <div className="metric">

                          <span>
                            Total Interest
                          </span>

                          <strong>
                            {formatMoney(
                              scenario.total_interest
                            )}
                          </strong>

                        </div>


                        <div className="metric">

                          <span>
                            EMI / Income
                          </span>

                          <strong>
                            {formatPercent(
                              scenario.affordability_ratio
                            )}
                          </strong>

                        </div>


                        <div className="risk-row">

                          <div>

                            <span>
                              Financial Risk
                            </span>

                            <strong>
                              {Number(
                                scenario.risk_score || 0
                              ).toFixed(1)}
                              /100
                            </strong>

                          </div>


                          <div className="risk-bar">

                            <div
                              className="risk-fill"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.max(
                                    0,
                                    Number(
                                      scenario.risk_score ||
                                        0
                                    )
                                  )
                                )}%`,
                              }}
                            />

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </>

            )}


            {/* ASSUMPTIONS */}

            {result.assumptions && (

              <details className="assumptions">

                <summary>
                  View simulation assumptions
                </summary>

                <div className="assumption-grid">

                  {Object.entries(
                    result.assumptions
                  ).map(([key, value]) => (

                    <div
                      className="assumption"
                      key={key}
                    >

                      <span>
                        {key.replaceAll("_", " ")}
                      </span>

                      <strong>
                        {typeof value === "number"
                          ? Number(value).toLocaleString(
                              "en-IN"
                            )
                          : String(value)}
                      </strong>

                    </div>

                  ))}

                </div>

              </details>

            )}


            {/* RUN AGAIN */}

            <button
              className="again-button"
              onClick={() => {
                setResult(null);
                setError("");

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Run Another Simulation →
            </button>

          </section>

        )}

      </main>

    </div>
  );
}


/* =========================================================
   APP ROUTING
========================================================= */

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/car"
        element={<CarSimulation />}
      />

      <Route
        path="/study-abroad"
        element={<StudyAbroad />}
      />

      <Route
        path="/career-change"
        element={<CareerChange />}
  
      />
      <Route
        path="/dashboard"
        element={<DecisionDashboard />}
      />

      <Route
        path="*"
        element={<Home />}
      />
    </Routes>
  );
}

export default App;