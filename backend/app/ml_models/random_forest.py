from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score
import numpy as np
import pandas as pd
from typing import Dict, Any

class RandomForestModel:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.r2 = 0.0

    def fit(self, X: np.ndarray, y: np.ndarray) -> float:
        """
        Train RandomForest model on X and y. Splits chronologically for internal validation.
        """
        split = int(len(X) * 0.8)
        X_train, X_val = X[:split], X[split:]
        y_train, y_val = y[:split], y[split:]

        self.model.fit(X_train, y_train)
        preds = self.model.predict(X_val)
        self.r2 = r2_score(y_val, preds)
        
        # Fit on whole data
        self.model.fit(X, y)
        return self.r2

    def predict(self, X: np.ndarray) -> np.ndarray:
        """
        Predict next-day price using engineered and scaled features.
        """
        return self.model.predict(X)

    def get_feature_importances(self, feature_names: list) -> Dict[str, float]:
        """
        Returns feature importances mapped to their names.
        """
        importances = self.model.feature_importances_
        return {feature_names[i]: float(importances[i]) for i in range(len(feature_names))}
