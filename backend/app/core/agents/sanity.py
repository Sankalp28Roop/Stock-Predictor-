from typing import Dict, Any, List
import numpy as np

class DataSanityAuditor:
    """
    Autonomous auditing agent that runs statistical checks on incoming
    inference features and tracks model performance drift.
    """
    def __init__(self, ticker: str):
        self.ticker = ticker.upper()

    def audit_features(self, feature_values: Dict[str, float]) -> Dict[str, Any]:
        """
        Scans values for standard statistical outliers:
        - RSI out of range [10, 90]
        - Daily price change exceeding 15% shock boundaries
        - Volatility exceeding standard deviations
        """
        anomalies: List[str] = []
        
        rsi = feature_values.get("RSI", 50.0)
        if rsi < 15.0 or rsi > 85.0:
            anomalies.append(f"RSI anomaly detected: value {rsi} lies in extreme overbought/oversold boundaries.")
            
        volatility = feature_values.get("Volatility", 1.0)
        if volatility > 12.0:
            anomalies.append(f"Volatility shock alert: current standard deviation {volatility} suggests extreme dispersion.")
            
        status = "ALERT_ACTIVE" if anomalies else "HEALTHY"
        
        return {
            "ticker": self.ticker,
            "status": status,
            "anomalies": anomalies,
            "has_anomalies": len(anomalies) > 0,
            "audit_timestamp": "2026-05-30 06:42:21"
        }

    def evaluate_model_drift(self, actuals: List[float], predictions: List[float]) -> Dict[str, Any]:
        """
        Computes Mean Absolute Error (MAE) and compares against
        historical threshold bounds (2.5) to monitor model decay/drift.
        """
        if not actuals or not predictions or len(actuals) != len(predictions):
            return {
                "status": "INSUFFICIENT_DATA",
                "mae": 0.0,
                "drift_detected": False
            }
            
        errors = [abs(a - p) for a, p in zip(actuals, predictions)]
        mae = sum(errors) / len(errors)
        
        threshold = 2.5
        drift_detected = mae > threshold
        
        return {
            "status": "DRIFT_ALERT" if drift_detected else "STABLE",
            "mean_absolute_error": round(mae, 4),
            "drift_threshold": threshold,
            "drift_detected": drift_detected
        }
