from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .models import (
    SimulationInput,
    SimulationOutput,
)

from .engine import simulate_car_decision


# ============================================================
# FASTAPI APPLICATION
# ============================================================

app = FastAPI(
    title="FutureWise AI",
    version="1.0.0",
    description="FutureWise Car Financial Decision Simulator",
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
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
        "message": "Don't guess your future. Simulate it.",
        "status": "Backend is running",
        "endpoint": "POST /simulate",
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FutureWise AI",
    }


# ============================================================
# CAR SIMULATION
# ============================================================

@app.post(
    "/simulate",
    response_model=SimulationOutput,
)
def simulate_car(
    data: SimulationInput,
):
    try:
        result = simulate_car_decision(data)

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Car simulation error: {str(error)}",
        )