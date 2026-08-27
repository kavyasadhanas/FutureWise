import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./DecisionDashboard.css";

export default function DecisionDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
    const [whatIfValue, setWhatIfValue] = useState(50);

  const projectionData = [
    { year: "Year 1", savings: 4 },
    { year: "Year 2", savings: 7 },
    { year: "Year 3", savings: 10 },
    { year: "Year 4", savings: 14 },
    { year: "Year 5", savings: 18 },
  ];
  const decision =
    location.state?.decision || "Study Abroad";

  const data =
    location.state?.data || {
      score: 78,
      risk: "Moderate",
      recommendation: "Looks financially manageable",
      reason:
        "Your projected income can support the investment, but maintaining an emergency fund is important.",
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
    };

  return (
    <div className="dashboard-page">

      {/* NAVBAR */}
      <header className="dashboard-nav">
        <button
          className="dashboard-logo"
          onClick={() => navigate("/")}
        >
          Future<span>Wise</span>
        </button>

        <button
          className="dashboard-home"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>
      </header>


      {/* HEADER */}
      <main className="dashboard-container">

        <div className="dashboard-header">
          <div className="dashboard-badge">
            ✦ FUTUREWISE DECISION INTELLIGENCE
          </div>

          <h1>
            Your <span>{decision}</span> outlook
          </h1>

          <p>
            Here's how this decision could affect your
            financial future under different scenarios.
          </p>
        </div>


        {/* SCORE */}
        <section className="score-card">

          <div className="score-info">
            <span className="score-label">
              FINANCIAL HEALTH SCORE
            </span>

            <div className="score-number">
              {data.score}
              <small>/100</small>
            </div>

            <span className="score-risk">
              🟡 {data.risk} Risk
            </span>
          </div>

          <div className="score-message">
            <span>YOUR OUTLOOK</span>

            <h2>
              {data.recommendation}
            </h2>

            <p>
              {data.reason}
            </p>
          </div>

        </section>


        {/* SCENARIOS */}
        <section className="dashboard-section">

          <div className="section-heading">
            <span>01</span>

            <div>
              <h2>Compare Your Futures</h2>

              <p>
                See how your decision performs under
                different financial conditions.
              </p>
            </div>
          </div>


          <div className="scenario-dashboard-grid">

            {/* BEST */}
            <div className="dashboard-scenario best">

              <div className="scenario-top">
                <span>OPTIMISTIC</span>
                <strong>🟢</strong>
              </div>

              <h3>Best Case</h3>

              <div className="dashboard-metric">
                <span>5-Year Savings</span>
                <strong>{data.best.savings}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Projected ROI</span>
                <strong>{data.best.roi}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Risk</span>
                <strong>{data.best.risk}</strong>
              </div>

            </div>


            {/* REALISTIC */}
            <div className="dashboard-scenario realistic">

              <div className="scenario-top">
                <span>REALISTIC</span>
                <strong>🟡</strong>
              </div>

              <h3>Expected Case</h3>

              <div className="dashboard-metric">
                <span>5-Year Savings</span>
                <strong>{data.realistic.savings}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Projected ROI</span>
                <strong>{data.realistic.roi}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Risk</span>
                <strong>{data.realistic.risk}</strong>
              </div>

            </div>


            {/* STRESS */}
            <div className="dashboard-scenario stress">

              <div className="scenario-top">
                <span>STRESS</span>
                <strong>🔴</strong>
              </div>

              <h3>Worst Case</h3>

              <div className="dashboard-metric">
                <span>5-Year Savings</span>
                <strong>{data.stress.savings}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Projected ROI</span>
                <strong>{data.stress.roi}</strong>
              </div>

              <div className="dashboard-metric">
                <span>Risk</span>
                <strong>{data.stress.risk}</strong>
              </div>

            </div>

          </div>

        </section>


        {/* CHART PLACEHOLDER */}
        <section className="dashboard-section">

          <div className="section-heading">
            <span>02</span>

            <div>
              <h2>5-Year Financial Projection</h2>

              <p>
                Track how your financial position could
                change over the next five years.
              </p>
            </div>
          </div>

           <div className="real-chart">
  <ResponsiveContainer width="100%" height={320}>
    <LineChart data={projectionData}>
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="year" />

      <YAxis
        tickFormatter={(value) => `₹${value}L`}
      />

      <Tooltip
        formatter={(value) => [`₹${value}L`, "Savings"]}
      />

      <Line
        type="monotone"
        dataKey="savings"
        stroke="#3d82f6"
        strokeWidth={3}
        dot={{ r: 5 }}
      />
    </LineChart>
  </ResponsiveContainer>
</div>  

        </section>


        {/* RISKS + BENEFITS */}
        <section className="insight-grid">

          <div className="insight-card risk-card">

            <span className="insight-icon">⚠️</span>

            <h3>Key Risks</h3>

            <ul>
              <li>Income may take time to stabilize.</li>
              <li>Unexpected expenses can reduce savings.</li>
              <li>Loan repayment may increase financial pressure.</li>
            </ul>

          </div>


          <div className="insight-card benefit-card">

            <span className="insight-icon">✅</span>

            <h3>Key Benefits</h3>

            <ul>
              <li>Potential for higher long-term income.</li>
              <li>Opportunity for career growth.</li>
              <li>Long-term financial upside.</li>
            </ul>

          </div>

        </section>


        {/* WHY */}
        <section className="why-card">

          <div className="why-icon">
            💡
          </div>

          <div>
            <span>WHY THIS RECOMMENDATION?</span>

            <h2>
              Understand the reasoning behind your decision.
            </h2>

            <p>
              FutureWise considers your current financial
              position, future income, expenses, risks and
              possible changes in your circumstances before
              producing a recommendation.
            </p>
          </div>

        </section>


        {/* WHAT IF */}
        <section className="whatif-card">

          <div>
            <span>WHAT-IF ANALYSIS</span>

            <h2>
              What happens if things change?
            </h2>

            <p>
              Adjust your assumptions and explore how
              your financial future could change.
            </p>
          </div>

          <button
            onClick={() => navigate(
              decision === "Career Change"
                ? "/career-change"
                : "/study-abroad"
            )}
          >
            Explore What-If →
          </button>

        </section>


        {/* ACTIONS */}
        <div className="dashboard-actions">

          <button
            className="secondary-dashboard-button"
            onClick={() => navigate("/")}
          >
            ← Choose Another Decision
          </button>

          <button
            className="primary-dashboard-button"
            onClick={() =>
              navigate(
                decision === "Career Change"
                  ? "/career-change"
                  : "/study-abroad"
              )
            }
          >
            Run Another Simulation →
          </button>

        </div>

      </main>
    </div>
  );
}