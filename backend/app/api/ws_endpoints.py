import json
import logging
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from core.websocket import global_ws_manager, stream_market_data

router = APIRouter()
logger = logging.getLogger("quant_ws")

@router.websocket("/live/{ticker}")
async def websocket_live_market_endpoint(websocket: WebSocket, ticker: str):
    """
    High-Frequency Trading WebSocket API endpoint at /api/ws/live/{ticker}.
    Subscribes the client, loops price walks, calculates live math, and streams down JSON.
    """
    await global_ws_manager.connect(websocket)
    try:
        async for data in stream_market_data(ticker):
            # Pipe data payload directly as structured JSON string
            await websocket.send_text(json.dumps(data))
    except WebSocketDisconnect:
        pass
    except Exception as e:
        logger.error(f"Websocket telemetry stream interrupted for {ticker}: {e}", exc_info=True)
    finally:
        global_ws_manager.disconnect(websocket)
