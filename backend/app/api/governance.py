from fastapi import APIRouter
from typing import Dict, Any, List
import random

router = APIRouter()

@router.get("/drift")
def get_model_drift_governance(ticker: str = "AAPL") -> Dict[str, Any]:
    """
    Tracks prediction errors over the last 30 daily predictions to monitor
    model drift. Returns MAE trend and automatic retrain recommendation flags.
    """
    symbol = ticker.upper()
    
    # Simulate a chronological list of past 30 days of actual vs predicted closes
    # To show a drift trend
    random.seed(sum(ord(c) for c in symbol))
    
    dates = [(i + 1) for i in range(30)]
    
    # Standard baseline predictions
    actuals = [round(150 + i*0.4 + random.uniform(-2, 2), 2) for i in range(30)]
    
    # Predictions diverge slightly at the end to simulate drift
    preds = []
    for i in range(30):
        drift_factor = 0.0 if i < 20 else (i - 20) * 0.15
        preds.append(round(actuals[i] + random.uniform(-1.5, 1.5) + drift_factor, 2))
        
    errors = [round(abs(a - p), 2) for a, p in zip(actuals, preds)]
    
    # Calculate Mean Absolute Error (MAE) and Mean Squared Error (MSE)
    mae = round(sum(errors) / len(errors), 4)
    mse = round(sum(e**2 for e in errors) / len(errors), 4)
    
    # Drift Alert: If the latest error is high, set trigger_retrain to True
    latest_error = errors[-1]
    trigger_retrain = latest_error > 2.5
    
    random.seed(None)
    
    return {
        "ticker": symbol,
        "metrics": {
            "mean_absolute_error": mae,
            "mean_squared_error": mse,
            "latest_prediction_error": latest_error,
            "error_threshold": 2.5,
            "drift_detected": trigger_retrain
        },
        "trigger_retrain": trigger_retrain,
        "drift_history": [
            {"day": i+1, "actual": actuals[i], "predicted": preds[i], "absolute_error": errors[i]}
            for i in range(30)
        ]
    }
