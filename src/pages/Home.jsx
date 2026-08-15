import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const goToCarSimulation = () => {
    navigate("/car");
  };

  return (
    <div className="home-page">

      {/* =========================
          NAVBAR
      ========================== */}
      <nav className="home-nav">

        <div className="home-logo">
          Future<span>Wise</span>
        </div>

        <button
          className="nav-start-button"
          onClick={goToCarSimulation}
        >
          Start Simulation
        </button>

      </nav>


      {/* =========================
          HERO
      ========================== */}
      <main>

        <section className="home-hero">

          <div className="home-badge">
            ✦ PERSONAL DECISION INTELLIGENCE
          </div>

          <h1>
            Don't guess your
            <br />
            <span>future.</span> Simulate it.
          </h1>

          <p>
            FutureWise helps you understand the financial
            impact of major decisions before you make them.
          </p>

          <button
            className="hero-start-button"
            onClick={goToCarSimulation}
          >
            Start Your Simulation
            <span>→</span>
          </button>

        </section>


        {/* =========================
            HOW IT WORKS
        ========================== */}
        <section className="home-explain">

          <div className="home-section-label">
            HOW IT WORKS
          </div>

          <h2>
            See the future before
            <br />
            making the decision.
          </h2>

          <div className="home-steps">

            <div className="home-step">

              <div className="step-number">
                01
              </div>

              <h3>
                Tell us about yourself
              </h3>

              <p>
                Enter simple information about your
                income, savings and monthly expenses.
              </p>

            </div>


            <div className="home-step">

              <div className="step-number">
                02
              </div>

              <h3>
                Choose your decision
              </h3>

              <p>
                Start with a financial decision such
                as buying a car.
              </p>

            </div>


            <div className="home-step">

              <div className="step-number">
                03
              </div>

              <h3>
                Explore your future
              </h3>

              <p>
                FutureWise simulates different possible
                financial outcomes for you.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            AVAILABLE SIMULATION
        ========================== */}
        <section className="home-feature">

          <div className="feature-text">

            <div className="home-section-label">
              AVAILABLE NOW
            </div>

            <h2>
              Planning to buy a car?
            </h2>

            <p>
              Find out how your EMI, running costs and
              future expenses could affect your savings
              over the next five years.
            </p>

            <button
              className="feature-button"
              onClick={goToCarSimulation}
            >
              Simulate Car Decision →
            </button>

          </div>


          <div className="feature-visual">

            <div className="visual-card">
              <span>
                MONTHLY EMI
              </span>

              <strong>
                ₹22,304
              </strong>
            </div>


            <div className="visual-card">
              <span>
                FINANCIAL RISK
              </span>

              <strong className="risk-good">
                Moderate
              </strong>
            </div>


            <div className="visual-card">
              <span>
                FUTURE OUTLOOK
              </span>

              <strong className="outlook">
                Simulated
              </strong>
            </div>

          </div>

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================== */}
      <footer className="home-footer">

        <div className="home-logo">
          Future<span>Wise</span>
        </div>

        <p>
          Don't guess your future. Simulate it.
        </p>

      </footer>

    </div>
  );
}