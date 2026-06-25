import pandas as pd
import numpy as np
from typing import Tuple, List

class FeaturePipeline:
    def __init__(self):
        self.feature_names = ["Close", "SMA_7", "SMA_21", "MACD", "RSI", "Volatility", "Lag_1", "Lag_2"]
        self.means = {}
        self.stds = {}

    def compute_rsi(self, series: pd.Series, window: int = 14) -> pd.Series:
        """
        Compute relative strength index (RSI).
        """
        delta = series.diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=window).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=window).mean()
        rs = gain / (loss + 1e-9)
        rsi = 100 - (100 / (1 + rs))
        return rsi.fillna(50)

    def compute_macd(self, series: pd.Series) -> pd.Series:
        """
        Compute MACD (12-day EMA - 26-day EMA).
        """
        ema_12 = series.ewm(span=12, adjust=False).mean()
        ema_26 = series.ewm(span=26, adjust=False).mean()
        return ema_12 - ema_26

    def fit_transform(self, df: pd.DataFrame) -> Tuple[pd.DataFrame, pd.Series]:
        """
        Engineer features and scale them using standard scaling (z-score).
        Returns transformed features dataframe and target series.
        """
        df = df.copy()
        
        # rolling features
        df["SMA_7"] = df["Close"].rolling(window=7).mean()
        df["SMA_21"] = df["Close"].rolling(window=21).mean()
        df["MACD"] = self.compute_macd(df["Close"])
        df["RSI"] = self.compute_rsi(df["Close"])
        df["Volatility"] = df["Close"].rolling(window=10).std()
        
        # lag features
        df["Lag_1"] = df["Close"].shift(1)
        df["Lag_2"] = df["Close"].shift(2)
        
        # Target: Tomorrow's close
        df["Target"] = df["Close"].shift(-1)
        
        # drop NaNs
        df_clean = df.dropna().copy()
        
        # fit scaling parameters on clean features
        for col in self.feature_names:
            self.means[col] = float(df_clean[col].mean())
            self.stds[col] = float(df_clean[col].std()) if df_clean[col].std() > 0 else 1.0
            
        # transform
        df_scaled = df_clean.copy()
        for col in self.feature_names:
            df_scaled[col] = (df_clean[col] - self.means[col]) / self.stds[col]
            
        return df_scaled[self.feature_names], df_clean["Target"]

    def transform_row(self, recent_closes: pd.Series) -> np.ndarray:
        """
        Transform a single row of recent values for prediction.
        recent_closes must contain at least 30 historical close values.
        """
        # Create a temp dataframe to calculate features
        temp_df = pd.DataFrame({"Close": recent_closes})
        
        temp_df["SMA_7"] = temp_df["Close"].rolling(window=7).mean()
        temp_df["SMA_21"] = temp_df["Close"].rolling(window=21).mean()
        temp_df["MACD"] = self.compute_macd(temp_df["Close"])
        temp_df["RSI"] = self.compute_rsi(temp_df["Close"])
        temp_df["Volatility"] = temp_df["Close"].rolling(window=10).std()
        temp_df["Lag_1"] = temp_df["Close"].shift(1)
        temp_df["Lag_2"] = temp_df["Close"].shift(2)
        
        # Extract last row
        last_row = temp_df.iloc[-1]
        
        # Scale
        scaled_row = []
        for col in self.feature_names:
            val = float(last_row[col])
            mean = self.means.get(col, 0.0)
            std = self.stds.get(col, 1.0)
            scaled_row.append((val - mean) / std)
            
        return np.array([scaled_row])
