from app.engine import (
    calculate_emi,
    calculate_loan_details,
    simulate_car_decision,
)
from app.models import SimulationInput


def create_test_input():
    return SimulationInput(
        income=60000,
        savings=500000,
        monthly_expense=25000,
        car_price=1000000,
        loan_tenure_years=5,
        interest_rate=9,
        inflation_rate=6,
        annual_km=12000,
        fuel_price_per_litre=100,
        mileage_km_per_litre=15,
        annual_insurance=30000,
        annual_maintenance=25000,
    )


def test_zero_interest_emi():
    emi = calculate_emi(
        principal=120000,
        annual_interest_rate=0,
        years=1,
    )

    assert emi == 10000


def test_emi_is_positive():
    emi = calculate_emi(
        principal=1000000,
        annual_interest_rate=9,
        years=5,
    )

    assert emi > 0


def test_loan_details():
    result = calculate_loan_details(
        principal=1000000,
        annual_interest_rate=9,
        years=5,
    )

    assert result["emi"] > 0
    assert result["total_payment"] > 1000000
    assert result["total_interest"] > 0


def test_zero_interest_loan():
    result = calculate_loan_details(
        principal=120000,
        annual_interest_rate=0,
        years=1,
    )

    assert result["emi"] == 10000
    assert result["total_payment"] == 120000
    assert result["total_interest"] == 0


def test_simulation_returns_three_scenarios():
    data = create_test_input()

    result = simulate_car_decision(data)

    assert "best_case" in result.scenarios
    assert "realistic_case" in result.scenarios
    assert "worst_case" in result.scenarios


def test_simulation_has_five_year_projection():
    data = create_test_input()

    result = simulate_car_decision(data)

    realistic = result.scenarios["realistic_case"]

    assert len(realistic.yearly_projection) == 5


def test_simulation_has_risk_score():
    data = create_test_input()

    result = simulate_car_decision(data)

    realistic = result.scenarios["realistic_case"]

    assert 0 <= realistic.risk_score <= 100


def test_simulation_has_recommendation():
    data = create_test_input()

    result = simulate_car_decision(data)

    assert result.recommendation
    assert result.recommendation_reason