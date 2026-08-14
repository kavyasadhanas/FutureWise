from typing import Dict, List

from pydantic import BaseModel, Field


# ============================================================
# INPUT MODEL
# ============================================================

class SimulationInput(BaseModel):
    """
    Information entered by the user for the car-buying decision.
    """

    income: float = Field(
        gt=0,
        description="Monthly income in INR"
    )

    savings: float = Field(
        ge=0,
        description="Current savings in INR"
    )

    monthly_expense: float = Field(
        ge=0,
        description="Current monthly expenses in INR"
    )

    car_price: float = Field(
        gt=0,
        description="Car price in INR"
    )

    loan_tenure_years: int = Field(
        gt=0,
        le=10,
        description="Loan tenure in years"
    )

    interest_rate: float = Field(
        default=9.0,
        ge=0,
        le=50,
        description="Annual loan interest rate"
    )

    inflation_rate: float = Field(
        default=6.0,
        ge=0,
        le=30,
        description="Annual inflation rate"
    )

    annual_km: float = Field(
        default=12000,
        gt=0,
        description="Expected kilometres driven per year"
    )

    fuel_price_per_litre: float = Field(
        default=100,
        gt=0,
        description="Fuel price per litre in INR"
    )

    mileage_km_per_litre: float = Field(
        default=15,
        gt=0,
        description="Vehicle mileage"
    )

    annual_insurance: float = Field(
        default=30000,
        ge=0,
        description="Annual insurance cost"
    )

    annual_maintenance: float = Field(
        default=25000,
        ge=0,
        description="Annual maintenance cost"
    )


# ============================================================
# YEARLY RESULT
# ============================================================

class YearResult(BaseModel):
    year: int

    monthly_expense: float

    annual_fuel: float

    annual_insurance: float

    annual_maintenance: float

    annual_emi: float

    annual_car_cost: float

    annual_savings_change: float

    projected_savings: float


# ============================================================
# SCENARIO RESULT
# ============================================================

class ScenarioResult(BaseModel):
    name: str

    description: str

    emi: float

    total_loan_repayment: float

    total_interest: float

    five_year_total_cost: float

    affordability_ratio: float

    risk_score: float

    yearly_projection: List[YearResult]


# ============================================================
# FINAL API RESPONSE
# ============================================================

class SimulationOutput(BaseModel):
    recommendation: str

    recommendation_reason: str

    scenarios: Dict[str, ScenarioResult]

    assumptions: Dict[str, float]
    