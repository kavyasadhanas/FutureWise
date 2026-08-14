from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware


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
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5176",
        "http://127.0.0.1:5176",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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