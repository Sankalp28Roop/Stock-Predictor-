from fastapi import FastAPI, HTTPException, Path
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from ml_engine import StockPredictor
import uvicorn
from typing import Dict, Any

app = FastAPI(
    title="Stock Market Predictor API",
    description="A FastAPI backend powered by scikit-learn to forecast future stock price movements.",
    version="1.0.0"
)

# CORS configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for seamless development. Can be restricted to specific localhost ports later.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    ticker: str = Field(..., example="AAPL", min_length=1, max_length=10)
    days: int = Field(default=5, ge=1, le=30, description="Number of days to forecast")

@app.get("/")
def read_root() -> Dict[str, str]:
    return {"message": "Welcome to the Stock Market Predictor API. Use POST /api/predict or GET /api/stock/{ticker}"}

@app.get("/api/stock/{ticker}")
def get_historical_stock(ticker: str = Path(..., min_length=1, max_length=10)) -> Dict[str, Any]:
    """
    Endpoint to retrieve historical stock data for the last 60 trading days.
    """
    try:
        predictor = StockPredictor(ticker=ticker)
        raw_df = predictor.fetch_data(period="1y")
        
        # Engineer features to ensure data is consistent
        df_feat = predictor.engineer_features(raw_df)
        
        recent_df = df_feat.iloc[-60:].copy()
        historical_data = []
        for idx, row in recent_df.iterrows():
            historical_data.append({
                "date": idx.strftime("%Y-%m-%d"),
                "actual_price": round(float(row["Close"]), 2),
                "sma_7": round(float(row["SMA_7"]), 2) if not pd.isna(row["SMA_7"]) else None,
                "sma_21": round(float(row["SMA_21"]), 2) if not pd.isna(row["SMA_21"]) else None
            })
            
        current_price = round(float(raw_df["Close"].iloc[-1]), 2)
        prev_price = round(float(raw_df["Close"].iloc[-2]), 2)
        price_change = round(current_price - prev_price, 2)
        price_change_pct = round((price_change / prev_price) * 100, 2)

        import pandas as pd # in case not imported in main context
        
        return {
            "ticker": ticker.upper(),
            "current_price": current_price,
            "price_change": price_change,
            "price_change_pct": price_change_pct,
            "historical": historical_data
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/predict")
def predict_stock(request: PredictRequest) -> Dict[str, Any]:
    """
    Endpoint that accepts a JSON payload {"ticker": "AAPL", "days": 5}
    Runs the StockPredictor training and forecasting pipeline, returning results.
    """
    try:
        predictor = StockPredictor(ticker=request.ticker)
        result = predictor.run_pipeline()
        return result
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
