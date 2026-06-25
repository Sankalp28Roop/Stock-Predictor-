from typing import List, Dict, Any

class AgentWarRoom:
    """
    Coordinates and simulates multi-agent consensus debates between
    specialized quant agents: Technical Agent, Sentiment Agent, and Risk Agent.
    """
    def __init__(self, ticker: str):
        self.ticker = ticker.upper()

    def run_debate_loop(self) -> Dict[str, Any]:
        """
        Executes a consensus loop debate step and returns raw debate transcripts
        and a unified numerical consensus score.
        """
        symbol = self.ticker
        
        # Build turns based on ticker profile
        if symbol == "NVDA":
            turns = [
                {
                    "agent": "Technical Agent",
                    "avatar": "📈",
                    "argument": "NVIDIA shows extremely strong technical momentum. The close is trading above the 10-day EMA, and the Bollinger Bands show a strong upward breakout trend. MACD is positive at 4.25, indicating continuing buying velocity."
                },
                {
                    "agent": "Sentiment Agent",
                    "avatar": "💬",
                    "argument": "LLM sentiment parsing on SEC filings and recent tech transcripts logs a composite score of +0.85. Media buzz index is at 94/100, which highlights massive market focus. Institutional options flows are overwhelmingly bullish."
                },
                {
                    "agent": "Risk Agent",
                    "avatar": "🛡️",
                    "argument": "Covariance with SPY indicates a high Portfolio Beta of 1.45. While momentum is exceptional, overall megacap sector concentration risks are high. I recommend a capped allocation weight of 4.5% with dynamic stop-losses."
                }
            ]
            consensus = 8.8
            badge = "STRONG BUY"
        elif symbol == "TSLA":
            turns = [
                {
                    "agent": "Technical Agent",
                    "avatar": "📈",
                    "argument": "Tesla's chart is consolidation-bound. Prices are trading tightly between the Bollinger Bands with a flat MACD at +0.10. Relative strength is neutral at 48."
                },
                {
                    "agent": "Sentiment Agent",
                    "avatar": "💬",
                    "argument": "Social media momentum shows temporary plateauing, but news mentions surrounding autonomous driving remain highly volatile. Combined LLM sentiment index is +0.12."
                },
                {
                    "agent": "Risk Agent",
                    "avatar": "🛡️",
                    "argument": "Daily volatility is extremely high at 3.8%. High risk profile suggests keeping positions small and setting a protective stop-limit at $168."
                }
            ]
            consensus = 1.2
            badge = "HOLD / NEUTRAL"
        else: # AAPL / default
            turns = [
                {
                    "agent": "Technical Agent",
                    "avatar": "📈",
                    "argument": "Apple shows solid baseline consolidation. The price is hovering right on the 10-day EMA, with a healthy RSI at 54. MACD is slightly positive, indicating steady accumulative momentum."
                },
                {
                    "agent": "Sentiment Agent",
                    "avatar": "💬",
                    "argument": "EU antitrust probes are a minor friction, but custom neural-engine hardware innovation scores very high. Composite LLM score is +0.35 with stable upward momentum."
                },
                {
                    "agent": "Risk Agent",
                    "avatar": "🛡️",
                    "argument": "AAPL covariance holds a stable Beta of 1.05 and a historical drawdown limit of -9.4%. It serves as an excellent low-beta cornerstone asset. Weight at 6.0% is optimal."
                }
            ]
            consensus = 4.5
            badge = "ACCUMULATE"

        return {
            "ticker": symbol,
            "debate": turns,
            "consensus_score": consensus,
            "consensus_badge": badge
        }
