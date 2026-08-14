import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [results, setResults] = useState(null);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          Future<span>Wise</span>
        </div>

        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-button" onClick={() => setShowForm(true)}>
          Start Simulation
        </button>
      </nav>

      {!showForm ? (
        <main>
          <section className="hero">
            <div className="hero-content">
              <div className="badge">✦ Personal Decision Intelligence</div>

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

          <section className="how" id="how">
            <p className="section-label">HOW IT WORKS</p>
            <h2>See your decision from every angle.</h2>

            <div className="steps">
              <div>
                <span>01</span>
                <h3>Tell us about you</h3>
                <p>
                  Enter your income, savings, expenses and the decision you're
                  considering.
                </p>
              </div>

              <div>
                <span>02</span>
                <h3>Simulate the future</h3>
                <p>
                  Our financial engine calculates multiple possible outcomes
                  using real numbers.
                </p>
              </div>

              <div>
                <span>03</span>
                <h3>Make a smarter choice</h3>
                <p>
                  Compare scenarios and get an AI-powered explanation tailored
                  to your priorities.
                </p>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <SimulationForm onBack={() => setShowForm(false)} />
      )}
    </div>
  );
}

function SimulationForm({ onBack }) {
  const [form, setForm] = useState({
    income: "",
    savings: "",
    expenses: "",
    carPrice: "",
    tenure: "5",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/simulate",
      {
        income: Number(form.income),
        savings: Number(form.savings),
        monthly_expense: Number(form.expenses),
        car_price: Number(form.carPrice),
        loan_tenure_years: Number(form.tenure),
        interest_rate: 9,
        inflation_rate: 6,
        annual_km: 12000,
        fuel_price_per_litre: 100,
        mileage_km_per_litre: 15,
        annual_insurance: 30000,
        annual_maintenance: 25000,
      }
    );

    console.log("Backend response:", response.data);
  } catch (error) {
    console.error("Simulation failed:", error);
    alert("Unable to connect to the FutureWise backend.");
  }
};

  return (
    <main className="form-page">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <div className="form-container">
        <div className="form-intro">
          <div className="badge">✦ FUTUREWISE SIMULATOR</div>

          <h1>
            Let's understand your
            <span> financial future.</span>
          </h1>

          <p>
            Enter a few details and we'll simulate how buying a car could
            affect your finances over the next five years.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="finance-form">
          <div className="input-grid">
            <div className="input-group">
              <label>Monthly Income</label>
              <div className="input-wrapper">
                <span>₹</span>
                <input
                  type="number"
                  name="income"
                  placeholder="60,000"
                  value={form.income}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Current Savings</label>
              <div className="input-wrapper">
                <span>₹</span>
                <input
                  type="number"
                  name="savings"
                  placeholder="2,00,000"
                  value={form.savings}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Monthly Expenses</label>
              <div className="input-wrapper">
                <span>₹</span>
                <input
                  type="number"
                  name="expenses"
                  placeholder="25,000"
                  value={form.expenses}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Car Price</label>
              <div className="input-wrapper">
                <span>₹</span>
                <input
                  type="number"
                  name="carPrice"
                  placeholder="8,00,000"
                  value={form.carPrice}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label>Loan Tenure</label>

            <div className="tenure-options">
              {["3", "5", "7"].map((year) => (
                <button
                  type="button"
                  key={year}
                  className={form.tenure === year ? "selected" : ""}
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

          <div className="priority">
            <label>What matters most to you?</label>

            <div className="priority-options">
              <label>
                <input type="radio" name="priority" defaultChecked />
                <span>💰 Save more money</span>
              </label>

              <label>
                <input type="radio" name="priority" />
                <span>🚗 Own the car sooner</span>
              </label>

              <label>
                <input type="radio" name="priority" />
                <span>⚖️ Balance both</span>
              </label>
            </div>
          </div>

          <button type="submit" className="simulate-button">
            Simulate My Future →
          </button>
        </form>
      </div>
    </main>
  );
}

export default App;