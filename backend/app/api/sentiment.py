from fastapi import APIRouter, HTTPException
import random
from typing import Dict, Any, List

router = APIRouter()

@router.get("/sentiment/{ticker}")
def get_stock_sentiment(ticker: str) -> Dict[str, Any]:
    """
    Simulates real-time LLM-driven sentiment scoring and news impact assessment.
    Returns composite sentiment index, source breakdown, and key recent headlines.
    """
    symbol = ticker.upper()
    
    # Generate semi-realistic seeds based on ticker names to keep them stable yet distinct
    seed = sum(ord(char) for char in symbol)
    random.seed(seed)
    
    sentiment_score = round(random.uniform(-0.4, 0.8), 2)
    buzz_score = random.randint(60, 98)
    
    # Positive/Negative/Neutral percentages based on sentiment_score
    pos = int(max(0, sentiment_score) * 100 + random.randint(10, 25))
    neg = int(max(0, -sentiment_score) * 100 + random.randint(5, 15))
    neut = max(0, 100 - pos - neg)
    
    headlines_pool = {
        "AAPL": [
            {"headline": "Apple Unveils Ultra-Fast Neural Engine for Next-Gen iPad Pro", "source": "Bloomberg", "impact": "HIGH", "score": 0.85},
            {"headline": "EU Regulators Probing App Store Payment Policies Under Digital Markets Act", "source": "Reuters", "impact": "MEDIUM", "score": -0.45},
            {"headline": "iPhone Shipments in China Recover Solidly with 12% Year-Over-Year Surge", "source": "Wall Street Journal", "impact": "HIGH", "score": 0.65},
            {"headline": "Apple Supply Chain Shifting Speedily to Vietnam and India Facilities", "source": "TechCrunch", "impact": "LOW", "score": 0.15}
        ],
        "TSLA": [
            {"headline": "Tesla Full Self-Driving Beta Approved for Trial Runs in Key Cities in China", "source": "Bloomberg", "impact": "HIGH", "score": 0.90},
            {"headline": "Concerns Mount Over Q2 Gigafactory Production Rates Amid Logistics Headwinds", "source": "Reuters", "impact": "HIGH", "score": -0.60},
            {"headline": "Elon Musk Confirms August Unveiling Date for Highly Anticipated Cybercab", "source": "Barrons", "impact": "HIGH", "score": 0.75},
            {"headline": "Tesla Prices Lowered on Model Y Inventory Units to Push Quarterly Volume", "source": "MarketWatch", "impact": "MEDIUM", "score": -0.20}
        ],
        "NVDA": [
            {"headline": "NVIDIA Blackwell B200 Superchips Ship to Core Hyperscale Data Centers", "source": "Bloomberg", "impact": "HIGH", "score": 0.95},
            {"headline": "Analysts Lift NVIDIA Price Targets Ahead of Blockbuster Data Center Pipeline", "source": "CNBC", "impact": "HIGH", "score": 0.80},
            {"headline": "Tech Startups Queue Up for DGX Cloud Allocations as Compute Demands Peak", "source": "VentureBeat", "impact": "MEDIUM", "score": 0.50},
            {"headline": "Regulators Examine GPU Allocation Policies in Open-Source AI Partnerships", "source": "Financial Times", "impact": "LOW", "score": -0.10}
        ],
        "MSFT": [
            {"headline": "Microsoft Cloud Azure Enjoys Massive Lift as Copilot Subscriptions Soar", "source": "Bloomberg", "impact": "HIGH", "score": 0.82},
            {"headline": "Microsoft and OpenAI Partner on Multi-Billion Dollar 'Stargate' Supercomputer Project", "source": "The Information", "impact": "HIGH", "score": 0.78},
            {"headline": "Security Audits Reinforced After Outgoing Mail Encryption Gateway Glitch Fixed", "source": "Wired", "impact": "MEDIUM", "score": -0.30},
            {"headline": "Microsoft Integrates Custom Cobalt CPU in Next-Gen Server Architectures", "source": "ZDNet", "impact": "LOW", "score": 0.25}
        ]
    }
    
    headlines = headlines_pool.get(symbol, [
        {"headline": f"{symbol} Appoints New Chief AI Architect to Spearhead Automated Core Strategy", "source": "Financial Times", "impact": "HIGH", "score": 0.60},
        {"headline": f"{symbol} Beats Q1 Top-Line Targets slightly, Guides Cautious Margin Stance", "source": "Reuters", "impact": "MEDIUM", "score": 0.10},
        {"headline": f"Supply Chain Indicators for {symbol} Show Inventory Accumulation Trends", "source": "MarketWatch", "impact": "LOW", "score": -0.15}
    ])
    
    # Re-shuffle random to prevent interference in other tasks
    random.seed(None)

    return {
        "ticker": symbol,
        "composite_score": sentiment_score, # -1.0 to 1.0
        "buzz_index": buzz_score,           # 0 to 100
        "sentiment_breakdown": {
            "positive": pos,
            "neutral": neut,
            "negative": neg
        },
        "headlines": headlines,
        "momentum": "UPWARD" if sentiment_score > 0.1 else ("DOWNWARD" if sentiment_score < -0.1 else "NEUTRAL")
    }
