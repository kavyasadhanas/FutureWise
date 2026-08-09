from math import pow

from .models import (
    SimulationInput,
    SimulationOutput,
    ScenarioResult,
    YearResult,
)


# ============================================================
# 1. EMI CALCULATOR
# ============================================================

def calculate_emi(
    principal: float,
    annual_interest_rate: float,
    years: int
) -> float:

    months = years * 12

    if months <= 0:
        raise ValueError("Loan tenure must be greater than zero.")

    if principal <= 0:
        raise ValueError("Loan amount must be greater than zero.")

    # Special case: zero interest
    if annual_interest_rate == 0:
        return principal / months

    monthly_rate = annual_interest_rate / 100 / 12

    emi = (
        principal
        * monthly_rate
        * (1 + monthly_rate) ** months
    ) / (
        (1 + monthly_rate) ** months - 1
    )

    return emi


# ============================================================
# 2. LOAN DETAILS
# ============================================================

def calculate_loan_details(
    principal: float,
    annual_interest_rate: float,
    years: int
):

    emi = calculate_emi(
        principal,
        annual_interest_rate,
        years
    )

    total_payment = emi * years * 12

    total_interest = total_payment - principal

    return {
        "emi": emi,
        "total_payment": total_payment,
        "total_interest": total_interest,
    }


# ============================================================
# 3. INFLATION CALCULATOR
# ============================================================

def apply_inflation(
    current_cost: float,
    inflation_rate: float,
    years: int
) -> float:

    return current_cost * (
        1 + inflation_rate / 100
    ) ** years


# ============================================================
# 4. FUEL COST CALCULATOR
# ============================================================

def calculate_annual_fuel_cost(
    annual_km: float,
    mileage: float,
    fuel_price: float
) -> float:

    if mileage <= 0:
        raise ValueError("Mileage must be greater than zero.")

    litres_used = annual_km / mileage

    annual_fuel_cost = litres_used * fuel_price

    return annual_fuel_cost


# ============================================================
# 5. PROJECT ONE SCENARIO
# ============================================================

def project_scenario(
    data: SimulationInput,
    scenario_name: str,
    description: str,
    income_growth: float,
    expense_multiplier: float,
    cost_multiplier: float,
) -> ScenarioResult:

    # --------------------------------------------------------
    # Loan
    # --------------------------------------------------------

    loan_amount = data.car_price

    loan_details = calculate_loan_details(
        principal=loan_amount,
        annual_interest_rate=data.interest_rate,
        years=data.loan_tenure_years,
    )

    emi = loan_details["emi"]

    total_repayment = loan_details["total_payment"]

    total_interest = loan_details["total_interest"]

    # --------------------------------------------------------
    # Starting savings
    # --------------------------------------------------------

    savings = data.savings

    yearly_projection = []

    five_year_total_cost = 0

    # --------------------------------------------------------
    # Five-year simulation
    # --------------------------------------------------------

    for year in range(1, 6):

        # ====================================================
        # INCOME
        # ====================================================

        income = data.income * (
            1 + income_growth / 100
        ) ** (year - 1)

        annual_income = income * 12

        # ====================================================
        # MONTHLY LIVING EXPENSE
        # ====================================================

        monthly_expense = (
            data.monthly_expense
            * (
                1
                + (
                    data.inflation_rate
                    * expense_multiplier
                    / 100
                )
            ) ** (year - 1)
        )

        annual_living_expense = (
            monthly_expense * 12
        )

        # ====================================================
        # FUEL
        # ====================================================

        fuel_price = (
            data.fuel_price_per_litre
            * (
                1
                + (
                    data.inflation_rate
                    * cost_multiplier
                    / 100
                )
            ) ** (year - 1)
        )

        annual_fuel = calculate_annual_fuel_cost(
            annual_km=data.annual_km,
            mileage=data.mileage_km_per_litre,
            fuel_price=fuel_price,
        )

        # ====================================================
        # INSURANCE
        # ====================================================

        annual_insurance = (
            data.annual_insurance
            * (
                1
                + (
                    data.inflation_rate
                    * cost_multiplier
                    / 100
                )
            ) ** (year - 1)
        )

        # ====================================================
        # MAINTENANCE
        # ====================================================

        annual_maintenance = (
            data.annual_maintenance
            * (
                1
                + (
                    data.inflation_rate
                    * cost_multiplier
                    / 100
                )
            ) ** (year - 1)
        )

        # ====================================================
        # EMI
        # ====================================================

        if year <= data.loan_tenure_years:

            annual_emi = emi * 12

        else:

            annual_emi = 0

        # ====================================================
        # TOTAL CAR COST
        # ====================================================

        annual_car_cost = (
            annual_emi
            + annual_fuel
            + annual_insurance
            + annual_maintenance
        )

        # ====================================================
        # YEARLY SAVINGS CHANGE
        # ====================================================

        annual_savings_change = (
            annual_income
            - annual_living_expense
            - annual_car_cost
        )

        savings += annual_savings_change

        # ====================================================
        # TOTAL FIVE-YEAR COST
        # ====================================================

        five_year_total_cost += annual_car_cost

        # ====================================================
        # SAVE YEAR RESULT
        # ====================================================

        yearly_projection.append(
            YearResult(
                year=year,

                monthly_expense=round(
                    monthly_expense,
                    2
                ),

                annual_fuel=round(
                    annual_fuel,
                    2
                ),

                annual_insurance=round(
                    annual_insurance,
                    2
                ),

                annual_maintenance=round(
                    annual_maintenance,
                    2
                ),

                annual_emi=round(
                    annual_emi,
                    2
                ),

                annual_car_cost=round(
                    annual_car_cost,
                    2
                ),

                annual_savings_change=round(
                    annual_savings_change,
                    2
                ),

                projected_savings=round(
                    savings,
                    2
                ),
            )
        )

    # ========================================================
    # AFFORDABILITY
    # ========================================================

    first_year_car_cost = (
        yearly_projection[0].annual_car_cost / 12
    )

    affordability_ratio = (
        (
            data.monthly_expense
            + first_year_car_cost
        )
        / data.income
    ) * 100

    # ========================================================
    # RISK SCORE
    # ========================================================

    savings_months = (
        data.savings
        / max(data.income, 1)
    )

    risk_score = (
        affordability_ratio * 1.15
        + max(
            0,
            30 - savings_months
        ) * 0.5
    )

    risk_score = min(
        100,
        max(
            0,
            risk_score
        )
    )

    # ========================================================
    # RETURN SCENARIO
    # ========================================================

    return ScenarioResult(

        name=scenario_name,

        description=description,

        emi=round(
            emi,
            2
        ),

        total_loan_repayment=round(
            total_repayment,
            2
        ),

        total_interest=round(
            total_interest,
            2
        ),

        five_year_total_cost=round(
            five_year_total_cost,
            2
        ),

        affordability_ratio=round(
            affordability_ratio,
            2
        ),

        risk_score=round(
            risk_score,
            2
        ),

        yearly_projection=yearly_projection,
    )


# ============================================================
# 6. MAIN SIMULATION FUNCTION
# ============================================================

def simulate_car_decision(
    data: SimulationInput
) -> SimulationOutput:

    # ========================================================
    # BEST CASE
    # ========================================================

    best_case = project_scenario(

        data=data,

        scenario_name="Best Case",

        description=(
            "Higher income growth with "
            "relatively controlled cost growth."
        ),

        income_growth=8,

        expense_multiplier=0.8,

        cost_multiplier=0.8,
    )

    # ========================================================
    # REALISTIC CASE
    # ========================================================

    realistic_case = project_scenario(

        data=data,

        scenario_name="Realistic Case",

        description=(
            "Moderate income growth using "
            "the baseline inflation assumption."
        ),

        income_growth=5,

        expense_multiplier=1.0,

        cost_multiplier=1.0,
    )

    # ========================================================
    # WORST CASE
    # ========================================================

    worst_case = project_scenario(

        data=data,

        scenario_name="Worst Case",

        description=(
            "Lower income growth with "
            "higher cost pressure."
        ),

        income_growth=2,

        expense_multiplier=1.2,

        cost_multiplier=1.2,
    )

    # ========================================================
    # STORE SCENARIOS
    # ========================================================

    scenarios = {

        "best_case": best_case,

        "realistic_case": realistic_case,

        "worst_case": worst_case,
    }

    # ========================================================
    # RECOMMENDATION
    # ========================================================

    risk = realistic_case.risk_score

    if risk >= 70:

        recommendation = (
            "Buying the car appears "
            "financially high-risk "
            "under the realistic scenario."
        )

    elif risk >= 50:

        recommendation = (
            "Buying the car appears "
            "financially moderate-risk. "
            "Review the loan and savings buffer."
        )

    else:

        recommendation = (
            "Buying the car appears "
            "financially manageable "
            "under the realistic scenario."
        )

    # ========================================================
    # EXPLANATION
    # ========================================================

    recommendation_reason = (

        f"The realistic scenario estimates "
        f"an EMI of ₹{realistic_case.emi:,.0f}, "

        f"a first-year affordability ratio "
        f"of {realistic_case.affordability_ratio:.1f}%, "

        f"and a risk score of "
        f"{realistic_case.risk_score:.1f}/100."

    )

    # ========================================================
    # RETURN FINAL RESULT
    # ========================================================

    return SimulationOutput(

        recommendation=recommendation,

        recommendation_reason=(
            recommendation_reason
        ),

        scenarios=scenarios,

        assumptions={

            "interest_rate_percent":
                data.interest_rate,

            "inflation_rate_percent":
                data.inflation_rate,

            "annual_km":
                data.annual_km,

            "fuel_price_per_litre":
                data.fuel_price_per_litre,

            "mileage_km_per_litre":
                data.mileage_km_per_litre,

        },
    )