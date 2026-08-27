import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const goToCarSimulation = () => {
  navigate("/car");
};

const goToStudyAbroad = () => {
  navigate("/study-abroad");
};

const goToCareerChange = () => {
  navigate("/career-change");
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
        <section className="decision-hub">

  <div className="home-section-label">
    EXPLORE YOUR DECISIONS
  </div>

  <h2>
    What are you planning
    <br />
    for your future?
  </h2>

  <p className="decision-hub-subtitle">
    Choose a decision and let FutureWise simulate its
    financial impact on your future.
  </p>

  <div className="decision-cards">

    {/* CAR */}
    <div className="decision-card">
      <div className="decision-icon">🚗</div>

      <div className="decision-card-content">
        <span className="decision-status">
          AVAILABLE
        </span>

        <h3>Car Purchase</h3>

        <p>
          Understand EMI, expenses, savings and
          long-term affordability.
        </p>

        <button onClick={goToCarSimulation}>
          Explore Car Decision →
        </button>
      </div>
    </div>


    {/* STUDY ABROAD */}
    <div className="decision-card">
      <div className="decision-icon">🎓</div>

      <div className="decision-card-content">
        <span className="decision-status">
          AVAILABLE
        </span>

        <h3>Study Abroad</h3>

        <p>
          Evaluate education costs, loans, salary,
          ROI and your financial future.
        </p>

        <button onClick={goToStudyAbroad}>
          Explore Study Abroad →
        </button>
      </div>
    </div>


    {/* CAREER CHANGE */}
    <div className="decision-card">
      <div className="decision-icon">💼</div>

      <div className="decision-card-content">
        <span className="decision-status">
          AVAILABLE
        </span>

        <h3>Career Change</h3>

        <p>
          Compare career transition costs, income
          changes and long-term financial impact.
        </p>

        <button onClick={goToCareerChange}>
          Explore Career Change →
        </button>
      </div>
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