from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import pandas as pd
import numpy as np
from typing import Dict, Any, List

router = APIRouter()

class ScreenerRequest(BaseModel):
    query: str

class NaturalLanguageScreener:
    """
    Decodes conversational strings into clean Pandas query criteria
    executing filters against a multi-asset quantitative dataset.
    """
    def __init__(self):
        # Initialize aggregate mock quant database
        data = {
            "ticker": ["AAPL", "TSLA", "NVDA", "MSFT", "AMZN", "GOOGL", "META", "AMD", "INTC", "BRK.B", "JPM", "V"],
            "name": ["Apple Inc.", "Tesla Inc.", "NVIDIA Corp.", "Microsoft Corp.", "Amazon.com Inc.", "Alphabet Inc.", "Meta Platforms", "Advanced Micro Devices", "Intel Corp.", "Berkshire Hathaway", "JPMorgan Chase", "Visa Inc."],
            "price": [178.50, 179.20, 485.00, 402.50, 175.40, 152.30, 495.20, 168.40, 34.20, 405.60, 192.30, 275.40],
            "durability_score": [82, 54, 88, 92, 78, 85, 80, 62, 45, 94, 86, 90],
            "valuation_score": [36, 18, 22, 44, 48, 55, 38, 30, 75, 68, 62, 50],
            "momentum_score": [54, 48, 88, 70, 72, 60, 82, 50, 32, 58, 66, 60],
            "pe_ratio": [28.5, 62.4, 68.9, 34.2, 41.5, 25.4, 24.8, 58.2, 14.5, 12.8, 11.4, 32.1],
            "div_yield_pct": [0.55, 0.00, 0.02, 0.72, 0.00, 0.00, 0.00, 0.00, 1.45, 0.00, 2.45, 0.75]
        }
        self.df = pd.DataFrame(data)

    def parse_query_to_pandas(self, user_query: str) -> List[Dict[str, Any]]:
        """
        Parses text queries by applying rule-mapping checks to formulate
        a df.query() string.
        """
        q_lower = user_query.lower()
        filters = []

        # 1. Durability rules
        if "high durability" in q_lower or "durable" in q_lower or "quality" in q_lower:
            filters.append("durability_score >= 80")
        elif "stable" in q_lower:
            filters.append("durability_score >= 70")
            
        # 2. Valuation rules
        if "undervalued" in q_lower or "cheap" in q_lower or "buy zone" in q_lower:
            filters.append("valuation_score >= 60")
        elif "fair value" in q_lower:
            filters.append("valuation_score >= 45 & valuation_score <= 65")
            
        # 3. Momentum rules
        if "high momentum" in q_lower or "momentum" in q_lower or "bullish" in q_lower:
            filters.append("momentum_score >= 70")
        elif "reversing" in q_lower:
            filters.append("momentum_score >= 40 & momentum_score <= 60")
            
        # 4. Sector/Multiples rules
        if "low pe" in q_lower or "value stocks" in q_lower:
            filters.append("pe_ratio <= 18.0")
        if "dividend" in q_lower:
            filters.append("div_yield_pct > 0.0")

        # Compile query string
        if not filters:
            # Fallback general default filter to show active list
            query_str = "durability_score >= 50"
        else:
            query_str = " & ".join(filters)

        try:
            filtered_df = self.df.query(query_str).copy()
            # Sort by highest combination score to present most relevant matches
            filtered_df["combo_score"] = filtered_df["durability_score"] + filtered_df["valuation_score"] + filtered_df["momentum_score"]
            filtered_df = filtered_df.sort_values(by="combo_score", ascending=False)
            
            # Format and return JSON records
            records = filtered_df.drop(columns=["combo_score"]).to_dict(orient="records")
            return records
        except Exception:
            # Fallback direct manual subset
            return self.df.to_dict(orient="records")

@router.post("/query")
def run_natural_language_screener(request: ScreenerRequest) -> Dict[str, Any]:
    """
    Executes conversational prompts against the Pandas quant database.
    """
    try:
        screener = NaturalLanguageScreener()
        records = screener.parse_query_to_pandas(request.query)
        return {
            "query": request.query,
            "results_count": len(records),
            "results": records
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
