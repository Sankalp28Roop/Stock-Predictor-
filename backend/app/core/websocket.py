import asyncio
import json
import random
import time
import numpy as np
from fastapi import WebSocket
from typing import Dict, Set

class ConnectionManager:
    """
    Expert high-performance connection manager tracking active client streams
    and robustly pruning offline or disconnected connections.
    """
    def __init__(self):
        self.active_connections: Set[WebSocket] = set()

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.add(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.discard(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: str):
        for connection in list(self.active_connections):
            try:
                await connection.send_text(message)
            except Exception:
                self.disconnect(connection)

global_ws_manager = ConnectionManager()

async def stream_market_data(ticker: str):
    """
    Asynchronous generator acting as a high-frequency mock live stock data feed.
    Streams price ticks, bid/ask walls, and rolling volume counts multiple times
    per second. Integrates a rolling 14-period NumPy slice calculation for RSI & SMA.
    """
    symbol = ticker.upper()
    prices = {"AAPL": 178.50, "TSLA": 179.20, "NVDA": 485.00, "MSFT": 402.50}
    current_price = prices.get(symbol, 150.0)
    rolling_volume = random.randint(1200000, 3500000)
    
    # Maintain rolling history of the last 30 intervals to run indicators math instantly
    price_history = []
    
    # Pre-seed history to prevent initial indicator blanks
    np.random.seed(sum(ord(c) for c in symbol))
    for _ in range(30):
        change_pct = np.random.normal(0.0001, 0.002)
        current_price = round(current_price * (1.0 + change_pct), 2)
        price_history.append(current_price)
        
    np.random.seed(None) # reset random state
    
    while True:
        # Micro-second pricing tick rate (update every 150-250ms)
        await asyncio.sleep(random.uniform(0.15, 0.25))
        
        prev_price = current_price
        change_pct = random.normalvariate(0.00002, 0.001)
        current_price = round(current_price * (1.0 + change_pct), 2)
        
        price_history.append(current_price)
        if len(price_history) > 50:
            price_history.pop(0)
            
        # NumPy rolling vector indicators
        prices_arr = np.array(price_history)
        
        # SMA-14 Calculation
        sma_14 = float(np.mean(prices_arr[-14:]))
        
        # RSI-14 Calculation
        if len(prices_arr) >= 15:
            deltas = np.diff(prices_arr[-15:])
            gains = np.where(deltas > 0, deltas, 0.0)
            losses = np.where(deltas < 0, -deltas, 0.0)
            
            avg_gain = np.mean(gains[-14:])
            avg_loss = np.mean(losses[-14:])
            
            if avg_loss == 0:
                rsi_14 = 100.0 if avg_gain > 0 else 50.0
            else:
                rs = avg_gain / avg_loss
                rsi_14 = float(100.0 - (100.0 / (1.0 + rs)))
        else:
            rsi_14 = 50.0
            
        # Bid/Ask spread & dynamic depth volume walls
        spread = round(current_price * 0.0004, 2)
        best_bid = round(current_price - spread / 2, 2)
        best_ask = round(current_price + spread / 2, 2)
        
        # Construct 5 levels of Bid/Ask Order Book depth
        bids = []
        asks = []
        bid_accum = 0
        ask_accum = 0
        
        for i in range(5):
            # Asks (Sells above market, sorted ascending)
            ask_p = round(best_ask + i * (current_price * 0.00025), 2)
            ask_s = int(random.randint(20, 500))
            ask_accum += ask_s
            asks.append({"price": ask_p, "size": ask_s, "total": ask_accum})
            
            # Bids (Buys below market, sorted descending)
            bid_p = round(best_bid - i * (current_price * 0.00025), 2)
            bid_s = int(random.randint(20, 500))
            bid_accum += bid_s
            bids.append({"price": bid_p, "size": bid_s, "total": bid_accum})
            
        trade_size = random.randint(5, 80)
        rolling_volume += trade_size
        price_change = round(current_price - prev_price, 2)
        price_change_pct = round((price_change / prev_price) * 100, 3)
        
        payload = {
            "ticker": symbol,
            "price": current_price,
            "price_change": price_change,
            "price_change_pct": price_change_pct,
            "timestamp": time.strftime("%H:%M:%S"),
            "bid": best_bid,
            "ask": best_ask,
            "bid_size": bids[0]["size"],
            "ask_size": asks[0]["size"],
            "volume": rolling_volume,
            "bids": bids,
            "asks": asks,
            "sma_14": round(sma_14, 2),
            "rsi_14": round(rsi_14, 2)
        }
        
        yield payload
