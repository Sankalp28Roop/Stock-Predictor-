import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "Institutional Stock Predictor & Risk Terminal"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = "NEON_TECH_SECURE_ML_SECRET_KEY_2026"
    DATA_PERIOD: str = "2y"
    DRIFT_THRESHOLD: float = 0.15

settings = Settings()
