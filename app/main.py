from fastapi import FastAPI, HTTPException

from .models import (
    SimulationInput,
    SimulationOutput,
)

from .engine import simulate_car_decision


# ============================================================
# CREATE FASTAPI APPLICATION
# ============================================================

app = FastAPI(

    title="FutureWise AI",

    description=(
        "Personal Decision Intelligence "
        "Platform - Car Buying Simulator"
    ),

    version="1.0.0",
)


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {

        "project": "FutureWise AI",

        "message": (
            "Don't guess your future. "
            "Simulate it."
        ),

        "status": "Backend is running",

        "endpoint": "POST /simulate",
    }


# ============================================================
# SIMULATION API
# ============================================================

@app.post(
    "/simulate",
    response_model=SimulationOutput
)
def simulate(
    data: SimulationInput
):

    try:

        result = simulate_car_decision(
            data
        )

        return result

    except ValueError as error:

        raise HTTPException(

            status_code=400,

            detail=str(error)

        )