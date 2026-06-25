import numpy as np
import pandas as pd
import yfinance as yf
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score
from typing import Dict, List, Any, Tuple
import datetime

class StockPredictor:
    def __init__(self, ticker: str):
        self.ticker = ticker.upper()
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.feature_cols = ["Close", "SMA_7", "SMA_21", "Daily_Return"]
        self.r2: float = 0.0
        self.feature_importances: Dict[str, float] = {}

    def fetch_data(self, period: str = "2y") -> pd.DataFrame:
        """
        Fetch historical stock data using yfinance.
        """
        try:
            stock = yf.Ticker(self.ticker)
            df = stock.history(period=period)
            if df.empty:
                raise ValueError(f"No historical data found for ticker: {self.ticker}")
            return df
        except Exception as e:
            raise RuntimeError(f"Error fetching data from yfinance: {str(e)}")

    def engineer_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Engineers feature columns: SMA_7, SMA_21, and Daily Returns.
        """
        df = df.copy()
        df["SMA_7"] = df["Close"].rolling(window=7).mean()
        df["SMA_21"] = df["Close"].rolling(window=21).mean()
        df["Daily_Return"] = df["Close"].pct_change()
        return df

    def train(self, df: pd.DataFrame) -> Tuple[float, Dict[str, float]]:
        """
        Prepare features, train a RandomForestRegressor, and calculate R2 score and feature importances.
        """
        df_feat = self.engineer_features(df)
        df_feat["Target"] = df_feat["Close"].shift(-1)
        
        # Drop rows with NaN due to rolling calculations and shift
        df_clean = df_feat.dropna().copy()
        
        if len(df_clean) < 30:
            raise ValueError("Insufficient historical data for training after feature engineering.")

        X = df_clean[self.feature_cols].values
        y = df_clean["Target"].values

        # Chronological train-test split (80% train, 20% test) to prevent look-ahead bias
        split_idx = int(len(X) * 0.8)
        X_train, X_test = X[:split_idx], X[split_idx:]
        y_train, y_test = y[:split_idx], y[split_idx:]

        # Fit model
        self.model.fit(X_train, y_train)

        # Evaluate model
        y_pred = self.model.predict(X_test)
        self.r2 = r2_score(y_test, y_pred)
        
        # R2 could be negative if predictions are bad; cap it at 0 to 1 for visual display, or pass raw
        # Let's pass the raw, but clamp for UI or display it gracefully.
        
        # Feature importances
        importances = self.model.feature_importances_
        self.feature_importances = {
            self.feature_cols[i]: float(importances[i]) for i in range(len(self.feature_cols))
        }

        # Re-train model on full dataset for future forecasting
        self.model.fit(X, y)

        return self.r2, self.feature_importances

    def predict_next_days(self, df: pd.DataFrame, days: int = 5) -> List[Dict[str, Any]]:
        """
        Predict stock close prices for the next `days` using recursive autoregressive forecasting.
        """
        df_feat = self.engineer_features(df)
        
        # Start predictions from the last available date in the dataset
        last_row = df_feat.iloc[-1]
        
        current_close_series = df_feat["Close"].copy()
        predictions = []
        
        # Get last index and timestamp
        last_date = df_feat.index[-1]
        
        for i in range(days):
            # Compute rolling features based on the updated series
            sma_7 = current_close_series.iloc[-7:].mean()
            sma_21 = current_close_series.iloc[-21:].mean()
            
            # Daily return: pct change from previous
            last_close = current_close_series.iloc[-1]
            prev_close = current_close_series.iloc[-2]
            daily_return = (last_close - prev_close) / prev_close
            
            # Features for prediction
            X_pred = np.array([[last_close, sma_7, sma_21, daily_return]])
            predicted_close = float(self.model.predict(X_pred)[0])
            
            # Find next valid trading day (skip weekends)
            next_date = last_date + datetime.timedelta(days=1)
            while next_date.weekday() >= 5: # Saturday = 5, Sunday = 6
                next_date += datetime.timedelta(days=1)
            
            # Append prediction to our series for next iterations
            current_close_series = pd.concat([
                current_close_series, 
                pd.Series([predicted_close], index=[next_date])
            ])
            
            predictions.append({
                "date": next_date.strftime("%Y-%m-%d"),
                "predicted_price": round(predicted_close, 2)
            })
            
            last_date = next_date

        return predictions

    def run_pipeline(self) -> Dict[str, Any]:
        """
        Runs the complete pipeline: fetch, engineer, train, and forecast next 5 days.
        """
        raw_df = self.fetch_data()
        r2, feat_imp = self.train(raw_df)
        forecasts = self.predict_next_days(raw_df, days=5)
        
        # Structure the historical data to send back to the frontend
        # Take the last 60 days to keep the chart clean and readable
        recent_df = raw_df.iloc[-60:].copy()
        historical_data = []
        for idx, row in recent_df.iterrows():
            historical_data.append({
                "date": idx.strftime("%Y-%m-%d"),
                "actual_price": round(float(row["Close"]), 2)
            })
            
        # Get current metrics
        current_price = round(float(raw_df["Close"].iloc[-1]), 2)
        prev_price = round(float(raw_df["Close"].iloc[-2]), 2)
        price_change = round(current_price - prev_price, 2)
        price_change_pct = round((price_change / prev_price) * 100, 2)
        
        return {
            "ticker": self.ticker,
            "current_price": current_price,
            "price_change": price_change,
            "price_change_pct": price_change_pct,
            "r2_score": round(max(0.0, r2), 4),  # Floor negative R2 for presentation
            "feature_importances": feat_imp,
            "historical": historical_data,
            "predictions": forecasts
        }
